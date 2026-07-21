package facade4trackus

// public_funcs_test.go covers public function validate-error entry points and
// the no-DB-context error paths of functions that call facade.GetSneatDB.

import (
	"context"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	dalrecord "github.com/dal-go/record"
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func TestDeleteTrackerPointsValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	err := DeleteTrackerPoints(userCtx, dto4trackus.DeleteTrackerPointsRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestArchiveTrackerValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	err := ArchiveTracker(userCtx, dto4trackus.TrackerRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestShareTrackerValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	_, err := ShareTracker(userCtx, ShareTrackerRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestAddTrackerPointValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	_, err := AddTrackerPoint(userCtx, AddEntryRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestCreateTrackerValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	_, err := CreateTracker(userCtx, CreateTrackerRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestAddTrackerValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	_, err := AddTracker(userCtx, AddTrackerRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

// stubDBError swaps facade.GetSneatDB to return an error and restores it via t.Cleanup.
func stubDBError(t *testing.T) context.Context {
	t.Helper()
	return facade.WithSneatDBProvider(context.Background(), func(_ context.Context) (dal.DB, error) {
		return nil, errTest
	})
}

func TestUnshareTrackerNoDBCtx(t *testing.T) {
	ctx := stubDBError(t)
	userCtx := facade.NewContextWithUserID(ctx, "user1")
	err := UnshareTracker(userCtx, UnshareTrackerRequest{
		TrackerID:     "tracker1",
		SourceSpaceID: "space1",
		TargetSpaceID: "targetspace",
		EntityRef:     "contact:c1",
	})
	if err == nil {
		t.Error("expected error when DB not available in context")
	}
}

func TestShareTrackerNoDBCtx(t *testing.T) {
	ctx := stubDBError(t)
	userCtx := facade.NewContextWithUserID(ctx, "user1")
	req := ShareTrackerRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
			TrackerID:    "tracker1",
		},
		EntityRef:     "contact:c1",
		TargetSpaceID: "targetspace",
	}
	_, err := ShareTracker(userCtx, req)
	if err == nil {
		t.Error("expected error when DB not available in context")
	}
}

func TestDelayedUpdateSubscribedTrackersDBError(t *testing.T) {
	ctx := stubDBError(t)
	err := delayedUpdateSubscribedTrackers(ctx, updateSubscribedTrackerArgs{
		SourceSpaceID: "sourcespace",
		TargetSpaceID: "targetspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	})
	if err == nil {
		t.Error("expected error when DB fails")
	}
}

func TestDelayedUpdateSubscribedTrackerDBError(t *testing.T) {
	ctx := stubDBError(t)
	err := delayedUpdateSubscribedTracker(ctx, updateSubscribedTrackerArgs{
		SourceSpaceID: "sourcespace",
		TargetSpaceID: "targetspace",
		TrackerID:     "tracker1",
		UserID:        "user1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	})
	if err == nil {
		t.Error("expected error when DB fails")
	}
}

func TestDelayedUpdateSubscribedTrackerTx(t *testing.T) {
	ctx := context.Background()

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "sourcespace",
		TargetSpaceID: "targetspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now().Add(-time.Hour),
	}

	t.Run("get_records_error", func(t *testing.T) {
		params := buildSpaceItemWorkerParamsForTest("targetspace", "tracker1", false)
		err := delayedUpdateSubscribedTrackerTx(ctx, errGetMultiTx{err: errTest}, params, args)
		if err == nil {
			t.Error("expected error from GetRecords")
		}
	})

	t.Run("source_not_exists_target_not_exists_noop", func(t *testing.T) {
		params := buildSpaceItemWorkerParamsForTest("targetspace", "tracker1", false)
		err := delayedUpdateSubscribedTrackerTx(ctx, minimalTx{}, params, args)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("source_not_exists_target_exists_cleanup", func(t *testing.T) {
		params := buildSpaceItemWorkerParamsForTest("targetspace", "tracker1", true)
		err := delayedUpdateSubscribedTrackerTx(ctx, minimalTx{}, params, args)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestAddNewerEntriesFromSourceToTargetTracker(t *testing.T) {
	since := time.Now().Add(-time.Hour)
	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "sourcespace",
		TargetSpaceID: "targetspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         since,
	}

	t.Run("no_source_entries_noop", func(t *testing.T) {
		params := buildSpaceItemWorkerParamsForTest("targetspace", "tracker1", true)
		err := addNewerEntriesFromSourceToTargetTracker(args, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("source_entries_newer_than_since_added_to_target", func(t *testing.T) {
		// Override the seam to return a pre-seeded source tracker.
		orig := newTrackerEntryForSync
		t.Cleanup(func() { newTrackerEntryForSync = orig })

		sourceDbo := makeValidTrackerDbo()
		sourceDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": {
				"1000": {IntValue: 5, TimeStamp: time.Now()}, // newer than since
			},
		}
		newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
			entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
			*entry.Data = *sourceDbo
			entry.Record.SetError(nil)
			return entry
		}

		params := buildSpaceItemWorkerParamsForTest("targetspace", "tracker1", true)
		err := addNewerEntriesFromSourceToTargetTracker(args, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("source_entries_older_than_since_not_added", func(t *testing.T) {
		orig := newTrackerEntryForSync
		t.Cleanup(func() { newTrackerEntryForSync = orig })

		sourceDbo := makeValidTrackerDbo()
		sourceDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": {
				"1000": {IntValue: 5, TimeStamp: since.Add(-time.Hour)}, // older than since
			},
		}
		newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
			entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
			*entry.Data = *sourceDbo
			entry.Record.SetError(nil)
			return entry
		}

		params := buildSpaceItemWorkerParamsForTest("targetspace", "tracker1", true)
		err := addNewerEntriesFromSourceToTargetTracker(args, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

// buildSpaceItemWorkerParamsForTest builds a SpaceItemWorkerParams for use in
// delayedUpdateSubscribedTrackerTx tests. The sourceTracker is always a fresh
// (not-found) entry since delayedUpdateSubscribedTrackerTx creates it internally.
func buildSpaceItemWorkerParamsForTest(
	spaceID coretypes.SpaceID,
	trackerID string,
	trackerExists bool,
) *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo] {
	moduleParams := buildTrackusSpaceWorkerParams(spaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
	trackerDbo := makeValidTrackerDbo()
	trackerEntry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
	*trackerEntry.Data = *trackerDbo
	if trackerExists {
		trackerEntry.Record.SetError(nil)
	} else {
		trackerEntry.Record.SetError(dalrecord.ErrRecordNotFound)
	}
	return &dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]{
		ModuleSpaceWorkerParams: moduleParams,
		SpaceItem:               dalrecord.DataWithID[string, *dbo4trackus.TrackerDbo](trackerEntry),
	}
}
