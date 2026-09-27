// Copyright 2026 Sneat

package botapi_test

import (
	"context"
	"errors"
	"strings"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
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

// noContactUserID is a sentinel userID that deterministically has no
// Contactus contact in any space, for tests covering "caller has no
// contact" without needing a per-test resolver swap.
const noContactUserID = "user-with-no-contact"
const resolverErrorUserID = "user-error-resolving-contact"
const resolverFailOnSecondCallUserID = "user-fail-second-resolve"

var failSecondResolveCalls int

func (autoContactResolver) ContactIDByUser(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, userID string) (string, error) {
	if userID == resolverFailOnSecondCallUserID {
		failSecondResolveCalls++
		if failSecondResolveCalls > 1 {
			return "", errors.New("resolver error on second call")
		}
		return "contact-" + userID, nil
	}
	if userID == resolverErrorUserID {
		return "", errors.New("resolver error")
	}
	if userID == "" || userID == noContactUserID {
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

// seedSpaceUsers is seedSpace for more than one member, for scenarios
// covering a tracker shared by several contacts in the same space (e.g. a
// family).
func seedSpaceUsers(t *testing.T, ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, userIDs ...string) {
	t.Helper()
	space := dbo4spaceus.NewSpaceEntry(spaceID)
	now := time.Now()
	space.Data.Type = coretypes.SpaceTypeFamily
	space.Data.Status = dbmodels.StatusActive
	space.Data.UserIDs = userIDs
	space.Data.CreatedAt = now
	space.Data.CreatedBy = userIDs[0]
	space.Data.UpdatedAt = now
	space.Data.UpdatedBy = userIDs[0]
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
			if result.EntryID == "" {
				t.Fatal("EntryID is empty, want the generated stored ID")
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
			if _, ok := entries[result.EntryID]; !ok {
				t.Fatalf("returned EntryID %q is not the stored entry key: %v", result.EntryID, entries)
			}
		})
	}
}

func TestPort_AddEntry_RetryUsesCallerEntryID(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space2idempotent"
	const userID = "user1"
	const entryID = "CommittedMeBot:chat-123:message-456"
	seedSpace(t, ctx, db, spaceID, userID)

	port := botapi.NewPort()
	request := convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Value:     convo4trackus.IntValue(20),
		EntryID:   entryID,
	}
	first, err := port.AddEntry(ctx, userID, request)
	if err != nil {
		t.Fatalf("first AddEntry() error = %v", err)
	}
	second, err := port.AddEntry(ctx, userID, request)
	if err != nil {
		t.Fatalf("retried AddEntry() error = %v", err)
	}
	if first.EntryID != entryID || second.EntryID != entryID {
		t.Fatalf("returned EntryIDs = %q, %q; want %q", first.EntryID, second.EntryID, entryID)
	}
	if second.Total != 20 {
		t.Fatalf("retried AddEntry() Total = %v, want 20 (not double-counted)", second.Total)
	}

	tracker, err := port.GetTracker(ctx, userID, string(spaceID), const4trackus.PushUpsTrackerID)
	if err != nil {
		t.Fatalf("GetTracker() error = %v", err)
	}
	if len(tracker.Entries) != 1 {
		t.Fatalf("retried request produced %d entries, want 1: %+v", len(tracker.Entries), tracker.Entries)
	}

	stored := dal4trackus.NewTrackerEntry(spaceID, const4trackus.PushUpsTrackerID)
	if err := db.Get(ctx, stored.Record); err != nil {
		t.Fatalf("read stored tracker: %v", err)
	}
	entityRef := "contact:contact-" + userID
	entries := stored.Data.Entries[entityRef]
	if len(entries) != 1 {
		t.Fatalf("stored %d entries for %q, want 1", len(entries), entityRef)
	}
	if entry, ok := entries[entryID]; !ok {
		t.Fatalf("caller EntryID %q is not the stored key: %v", entryID, entries)
	} else if entry.TimeStamp.IsZero() {
		t.Fatal("stored idempotent entry has no timestamp")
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

	_, getErr := port.GetTracker(ctx, userID, string(spaceID), "not_a_real_tracker")
	if getErr == nil {
		t.Fatal("expected an error for GetTracker with unknown tracker ID")
	}
	if !port.IsTrackerNotFound(getErr) {
		t.Errorf("IsTrackerNotFound(getErr) = false, want true")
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

// TestPort_GetTracker_ScopedToCallerContact covers the fix for a tracker
// shared by more than one contact (e.g. a family push-ups tracker): each
// caller's view and running total must be their own, never the household's.
func TestPort_GetTracker_ScopedToCallerContact(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space5family"
	const user1 = "user1"
	const user2 = "user2"
	seedSpaceUsers(t, ctx, db, spaceID, user1, user2)

	port := botapi.NewPort()

	result1, err := port.AddEntry(ctx, user1, convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Value:     convo4trackus.IntValue(20),
	})
	if err != nil {
		t.Fatalf("AddEntry(user1) error = %v", err)
	}
	if result1.Total != 20 {
		t.Errorf("user1 Total = %v, want 20 (must not include user2, who hasn't recorded yet)", result1.Total)
	}

	result2, err := port.AddEntry(ctx, user2, convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Value:     convo4trackus.IntValue(15),
	})
	if err != nil {
		t.Fatalf("AddEntry(user2) error = %v", err)
	}
	if result2.Total != 15 {
		t.Errorf("user2 Total = %v, want 15 (must not include user1's 20)", result2.Total)
	}

	// user1's total must still read 20, unaffected by user2's entry.
	tracker1, err := port.GetTracker(ctx, user1, string(spaceID), const4trackus.PushUpsTrackerID)
	if err != nil {
		t.Fatalf("GetTracker(user1) error = %v", err)
	}
	if len(tracker1.Entries) != 1 {
		t.Fatalf("user1 expected 1 entry (their own), got %d: %+v", len(tracker1.Entries), tracker1.Entries)
	}
	if got := tracker1.Entries[0].Value; got != convo4trackus.IntValue(20) {
		t.Errorf("user1 entry value = %+v, want IntValue(20)", got)
	}

	tracker2, err := port.GetTracker(ctx, user2, string(spaceID), const4trackus.PushUpsTrackerID)
	if err != nil {
		t.Fatalf("GetTracker(user2) error = %v", err)
	}
	if len(tracker2.Entries) != 1 {
		t.Fatalf("user2 expected 1 entry (their own), got %d: %+v", len(tracker2.Entries), tracker2.Entries)
	}
	if got := tracker2.Entries[0].Value; got != convo4trackus.IntValue(15) {
		t.Errorf("user2 entry value = %+v, want IntValue(15)", got)
	}
}

// TestPort_GetTracker_NoContact_ReturnsOwnEmptyView covers a caller who has
// no Contactus contact in the space: GetTracker must return their own
// (empty) view rather than falling back to another contact's entries.
func TestPort_GetTracker_NoContact_ReturnsOwnEmptyView(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space6nocontact"
	const owner = "user1"
	seedSpaceUsers(t, ctx, db, spaceID, owner, noContactUserID)

	port := botapi.NewPort()
	if _, err := port.AddEntry(ctx, owner, convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Value:     convo4trackus.IntValue(20),
	}); err != nil {
		t.Fatalf("AddEntry(owner) error = %v", err)
	}

	tracker, err := port.GetTracker(ctx, noContactUserID, string(spaceID), const4trackus.PushUpsTrackerID)
	if err != nil {
		t.Fatalf("GetTracker(no-contact caller) error = %v", err)
	}
	if len(tracker.Entries) != 0 {
		t.Errorf("expected an empty view for a caller with no contact, got %d entries: %+v", len(tracker.Entries), tracker.Entries)
	}
}

func TestPort_CreateTracker_Errors(t *testing.T) {
	ctx := context.Background()
	port := botapi.NewPort()

	// Unsupported ValueType
	_, err := port.CreateTracker(ctx, "user1", convo4trackus.CreateTrackerRequest{
		SpaceID:   "s1",
		ValueType: "unsupported",
	})
	if err == nil {
		t.Fatal("expected error on unsupported ValueType")
	}

	// Facade error (empty SpaceID)
	_, err = port.CreateTracker(ctx, "user1", convo4trackus.CreateTrackerRequest{
		SpaceID:   "",
		ValueType: convo4trackus.ValueTypeInt,
	})
	if err == nil {
		t.Fatal("expected error on empty SpaceID")
	}
}

func TestPort_ResolverErrors(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space_resolve_err"
	seedSpaceUsers(t, ctx, db, spaceID, "user1", resolverErrorUserID, resolverFailOnSecondCallUserID)

	port := botapi.NewPort()

	// 1. AddEntry with invalid date
	_, err := port.AddEntry(ctx, "user1", convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Date:      "invalid-date",
	})
	if err == nil {
		t.Fatal("expected error on invalid date in AddEntry")
	}

	// 2. Add an entry first to create the standard tracker PushUps
	_, err = port.AddEntry(ctx, "user1", convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Value:     convo4trackus.IntValue(5),
	})
	if err != nil {
		t.Fatalf("unexpected error setting up tracker: %v", err)
	}

	// 3. GetTracker fails at ResolveCallerContactID because tracker exists but userID produces resolver error
	_, err = port.GetTracker(ctx, resolverErrorUserID, string(spaceID), const4trackus.PushUpsTrackerID)
	if err == nil {
		t.Fatal("expected error when ResolveCallerContactID fails in GetTracker")
	}

	// 4. AddEntry fails at ResolveCallerContactID after AddTrackerPoint succeeds
	failSecondResolveCalls = 0
	_, err = port.AddEntry(ctx, resolverFailOnSecondCallUserID, convo4trackus.AddEntryRequest{
		SpaceID:   string(spaceID),
		TrackerID: const4trackus.PushUpsTrackerID,
		Value:     convo4trackus.IntValue(10),
	})
	if err == nil {
		t.Fatal("expected error when ResolveCallerContactID fails on second call in AddEntry")
	}
}

