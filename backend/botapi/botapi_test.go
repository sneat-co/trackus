// Copyright 2026 Sneat

package botapi_test

import (
	"context"
	"strings"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/ext-trackus/backend/convo4trackus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/botapi"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// autoContactResolver is a test-only stand-in for the real Contactus-backed
// resolver a host wires in production (via facade4trackus.ConfigureContactResolver).
// It deterministically maps a userID to a contact ID without needing any
// pre-seeded contact data, which keeps every test's DB setup limited to what
// Trackus itself owns (a space + trackus records).
type autoContactResolver struct{}

func (autoContactResolver) ContactIDByUser(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, userID string) (string, error) {
	if userID == "" {
		return "", nil
	}
	return "contact-" + userID, nil
}

func (autoContactResolver) HasContact(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, contactID string) (bool, error) {
	return strings.HasPrefix(contactID, "contact-"), nil
}

func (autoContactResolver) ContactBriefs(_ context.Context, _ dal.ReadSession, _ coretypes.SpaceID) (map[string]facade4trackus.ContactBrief, error) {
	return nil, nil
}

func init() {
	facade4trackus.ConfigureContactResolver(autoContactResolver{})
}

// seedSpace inserts the minimum valid dbo4spaceus.SpaceDbo a facade4trackus
// worker requires before it will touch a space: RunModuleSpaceWorkerWithUserCtx
// fetches and membership-checks the space record before opening a
// transaction, so every scenario below needs one on disk first, with userID
// in UserIDs. It intentionally seeds no Trackus data of its own, so the
// "space with no Trackus data" scenarios stay true to their name.
func seedSpace(t *testing.T, ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, userID string) {
	t.Helper()
	space := dbo4spaceus.NewSpaceEntry(spaceID)
	now := time.Now()
	space.Data.Type = coretypes.SpaceTypeFamily
	space.Data.Status = dbmodels.StatusActive
	space.Data.UserIDs = []string{userID}
	space.Data.CreatedAt = now
	space.Data.CreatedBy = userID
	space.Data.UpdatedAt = now
	space.Data.UpdatedBy = userID
	space.Data.Version = 1
	err := db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, space.Record)
	})
	if err != nil {
		t.Fatalf("failed to seed space %q: %v", spaceID, err)
	}
}

// TestPort_AddEntry covers recording a measurement, both against a standard
// tracker in a space with no prior Trackus data (the case that exercises
// on-first-use materialisation and contact resolution) and with a float
// value, to confirm float measurements round-trip rather than only being
// exercised via the int path.
func TestPort_AddEntry(t *testing.T) {
	tests := []struct {
		name         string
		spaceID      coretypes.SpaceID
		trackerID    string
		value        convo4trackus.Value
		wantSummable bool
		wantTotal    float64
	}{
		{
			name:         "standard int tracker in space with no Trackus data",
			spaceID:      "space1pushups",
			trackerID:    const4trackus.PushUpsTrackerID,
			value:        convo4trackus.IntValue(20),
			wantSummable: true,
			wantTotal:    20,
		},
		{
			name:         "float value round-trips",
			spaceID:      "space2weight",
			trackerID:    const4trackus.WeightTrackerID,
			value:        convo4trackus.FloatValue(80.5),
			wantSummable: false, // weight is an absolute tracker, not summable
			wantTotal:    0,
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			ctx, db := sneatcoretesting.SetupMemoryDB(t)
			const userID = "user1"
			seedSpace(t, ctx, db, tc.spaceID, userID)

			port := botapi.NewPort()
			result, err := port.AddEntry(ctx, userID, convo4trackus.AddEntryRequest{
				SpaceID:   string(tc.spaceID),
				TrackerID: tc.trackerID,
				Value:     tc.value,
			})
			if err != nil {
				t.Fatalf("AddEntry() error = %v", err)
			}
			if result.TrackerID != tc.trackerID {
				t.Errorf("TrackerID = %q, want %q", result.TrackerID, tc.trackerID)
			}
			if result.IsSummable != tc.wantSummable {
				t.Errorf("IsSummable = %v, want %v", result.IsSummable, tc.wantSummable)
			}
			if result.Total != tc.wantTotal {
				t.Errorf("Total = %v, want %v", result.Total, tc.wantTotal)
			}

			// Round-trip through GetTracker.
			tracker, err := port.GetTracker(ctx, userID, string(tc.spaceID), tc.trackerID)
			if err != nil {
				t.Fatalf("GetTracker() error = %v", err)
			}
			if len(tracker.Entries) != 1 {
				t.Fatalf("expected 1 entry, got %d: %+v", len(tracker.Entries), tracker.Entries)
			}
			if got := tracker.Entries[0].Value; got != tc.value {
				t.Errorf("round-tripped value = %+v, want %+v", got, tc.value)
			}
			if tracker.Entries[0].When == "" {
				t.Error("expected a non-empty formatted When")
			}

			// Verify storage directly: the value landed under the acting
			// user's own contact, not some other entity.
			trackerEntry := dal4trackus.NewTrackerEntry(tc.spaceID, tc.trackerID)
			if err := db.Get(ctx, trackerEntry.Record); err != nil {
				t.Fatalf("failed to read back tracker record: %v", err)
			}
			entityRef := "contact:contact-" + userID
			entries, ok := trackerEntry.Data.Entries[entityRef]
			if !ok {
				t.Fatalf("no entries for entity ref %q, got entities: %v", entityRef, trackerEntry.Data.Entries)
			}
			if len(entries) != 1 {
				t.Fatalf("expected 1 stored entry, got %d", len(entries))
			}
		})
	}
}

// TestPort_AddEntry_UnknownTracker_IsNotFound covers the "offer tracker
// creation instead of a raw error" signal: an unrecognised, non-standard
// tracker ID must produce an error IsTrackerNotFound reports true for.
func TestPort_AddEntry_UnknownTracker_IsNotFound(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space3unknown"
	const userID = "user1"
	seedSpace(t, ctx, db, spaceID, userID)

	port := botapi.NewPort()
	_, err := port.AddEntry(ctx, userID, convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: "not_a_real_tracker",
		Value:     convo4trackus.IntValue(1),
	})
	if err == nil {
		t.Fatal("expected an error for an unknown, non-standard tracker ID")
	}
	if !port.IsTrackerNotFound(err) {
		t.Errorf("IsTrackerNotFound(%v) = false, want true", err)
	}
}

// TestPort_CreateTracker_ThenAddEntry covers creating a non-standard tracker
// and immediately recording against the ID it generated.
func TestPort_CreateTracker_ThenAddEntry(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space4create"
	const userID = "user1"
	seedSpace(t, ctx, db, spaceID, userID)

	port := botapi.NewPort()
	created, err := port.CreateTracker(ctx, userID, convo4trackus.CreateTrackerRequest{
		SpaceID:    string(spaceID),
		Title:      "Running",
		Unit:       "km",
		ValueType:  convo4trackus.ValueTypeFloat,
		NumberKind: convo4trackus.NumberKindSummable,
	})
	if err != nil {
		t.Fatalf("CreateTracker() error = %v", err)
	}
	if created.TrackerID == "" {
		t.Fatal("expected a generated tracker ID")
	}
	if created.TrackerID[0] == const4trackus.StandardIdPrefix {
		t.Errorf("generated tracker ID %q collides with the standard-ID namespace", created.TrackerID)
	}
	if created.Title != "Running" {
		t.Errorf("Title = %q, want %q", created.Title, "Running")
	}
	if created.Unit != "km" {
		t.Errorf("Unit = %q, want %q", created.Unit, "km")
	}

	result, err := port.AddEntry(ctx, userID, convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: created.TrackerID,
		Value:     convo4trackus.FloatValue(10.5),
	})
	if err != nil {
		t.Fatalf("AddEntry() against created tracker error = %v", err)
	}
	if result.TrackerTitle != "Running" {
		t.Errorf("TrackerTitle = %q, want %q", result.TrackerTitle, "Running")
	}
	if result.Unit != "km" {
		t.Errorf("Unit = %q, want %q", result.Unit, "km")
	}
	if !result.IsSummable {
		t.Error("expected IsSummable = true (NumberKindSummable was requested)")
	}
	if result.Total != 10.5 {
		t.Errorf("Total = %v, want 10.5", result.Total)
	}
	if port.IsTrackerNotFound(err) {
		t.Error("IsTrackerNotFound should be false for a nil error")
	}
}
