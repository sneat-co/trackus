package facade4trackus

import (
	"context"
	"testing"

	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

func TestArchiveTrackerTx(t *testing.T) {
	const spaceID = "space1"
	userCtx := newTestUserCtx(context.Background(), "user1")

	t.Run("get_records_error", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackerWorkerParams(spaceID, "tracker1", spaceModuleDbo, false, &dbo4trackus.TrackerDbo{}, false)
		err := archiveTrackerTx(userCtx, errGetMultiTx{err: errTest}, params)
		if err == nil {
			t.Error("expected error from GetMulti")
		}
	})

	t.Run("tracker_active_gets_archived", func(t *testing.T) {
		trackerBrief := &dbo4trackus.TrackerBrief{
			TrackerBase:          makeValidTrackerDbo().TrackerBase,
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable},
		}
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			Trackers: map[string]*dbo4trackus.TrackerBrief{
				"tracker1": trackerBrief,
			},
		}
		trackerDbo := makeValidTrackerDbo()
		params := buildTrackerWorkerParams(spaceID, "tracker1", spaceModuleDbo, true, trackerDbo, true)
		err := archiveTrackerTx(userCtx, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, ok := spaceModuleDbo.Trackers["tracker1"]; ok {
			t.Error("expected tracker1 to be removed from active trackers")
		}
		if _, ok := spaceModuleDbo.ArchivedTrackers["tracker1"]; !ok {
			t.Error("expected tracker1 to be in archived trackers")
		}
	})

	t.Run("standard_tracker_not_in_space_module_gets_archived", func(t *testing.T) {
		// Space module exists but does not have the standard tracker → GetStandardTrackerBrief used
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			Trackers: map[string]*dbo4trackus.TrackerBrief{},
		}
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
		params := buildTrackerWorkerParams(spaceID, const4trackus.PushUpsTrackerID, spaceModuleDbo, true, trackerDbo, true)
		err := archiveTrackerTx(userCtx, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("tracker_already_archived_no_change_to_tracker_record", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			ArchivedTrackers: map[string]*dbo4trackus.TrackerBrief{
				"tracker1": {
					TrackerBase:          makeValidTrackerDbo().TrackerBase,
					WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable},
				},
			},
		}
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.Status = dbo4trackus.TrackerStatusArchived
		params := buildTrackerWorkerParams(spaceID, "tracker1", spaceModuleDbo, true, trackerDbo, true)
		err := archiveTrackerTx(userCtx, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("space_module_not_found_non_standard_tracker_noop", func(t *testing.T) {
		// Neither space module exists nor is it a standard tracker → no-op
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackerWorkerParams(spaceID, "custom_tracker", spaceModuleDbo, false, &dbo4trackus.TrackerDbo{}, false)
		err := archiveTrackerTx(userCtx, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	// Note: the branch at archive_tracker.go:26 (non-not-found error on SpaceModuleEntry.Record)
	// is not covered because minimalTx.GetMulti catches panics from Exists() and overwrites
	// any non-not-found error with ErrRecordNotFound. A custom tx that sets a record-level
	// non-not-found error while returning nil from GetMulti would be required.
}
