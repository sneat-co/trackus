package facade4trackus

import (
	"context"
	"testing"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

func TestCreateTrackerRequest_Validate_EntryBriefsError(t *testing.T) {
	req := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType: "unknown_type",
			},
		},
	}
	if err := req.Validate(); err == nil {
		t.Error("expected error for invalid WithTrackerEntryBriefs, got nil")
	}
}

func TestCreateTrackerTx(t *testing.T) {
	const spaceID coretypes.SpaceID = "space1"
	userCtx := newTestUserCtx(context.Background(), "user1")

	validReq := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: spaceID},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	}

	t.Run("space_module_not_exists_inserts_module_record", func(t *testing.T) {
		// fixedIDInsertTx assigns a string ID so Key.ID.(string) doesn't panic
		params := buildTrackusSpaceWorkerParams(spaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
		result, err := createTrackerTx(userCtx, validReq, fixedIDInsertTx{id: "newtracker1"}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if result.Tracker.ID == "" {
			t.Error("expected non-empty tracker ID")
		}
	})

	t.Run("space_module_exists_appends_update", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			Trackers: map[string]*dbo4trackus.TrackerBrief{},
		}
		params := buildTrackusSpaceWorkerParams(spaceID, spaceModuleDbo, true)
		result, err := createTrackerTx(userCtx, validReq, fixedIDInsertTx{id: "newtracker2"}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if result.Tracker.ID == "" {
			t.Error("expected non-empty tracker ID")
		}
	})

	t.Run("new_tracker_is_active_and_valid", func(t *testing.T) {
		// trackus#131: the real Insert validates the record, and a tracker
		// without a status failed with "missing required field".
		params := buildTrackusSpaceWorkerParams(spaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
		result, err := createTrackerTx(userCtx, validReq, fixedIDInsertTx{id: "newtracker3"}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if got := result.Tracker.Data.Status; got != dbo4trackus.TrackerStatusActive {
			t.Errorf("expected status %q, got %q", dbo4trackus.TrackerStatusActive, got)
		}
		if err := result.Tracker.Data.Validate(); err != nil {
			t.Errorf("created tracker is not valid: %v", err)
		}
	})

	t.Run("duplicate_tracker_id_returns_error", func(t *testing.T) {
		const fixedID = "fixedtracker"
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			Trackers: map[string]*dbo4trackus.TrackerBrief{
				fixedID: {},
			},
		}
		params := buildTrackusSpaceWorkerParams(spaceID, spaceModuleDbo, true)
		tx := fixedIDInsertTx{id: fixedID}
		_, err := createTrackerTx(userCtx, validReq, tx, params)
		if err == nil {
			t.Error("expected duplicate tracker ID error, got nil")
		}
	})

	t.Run("get_records_error_propagates", func(t *testing.T) {
		params := buildTrackusSpaceWorkerParams(spaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
		_, err := createTrackerTx(userCtx, validReq, errGetMultiTx{err: errTest}, params)
		if err == nil {
			t.Error("expected error when GetMulti fails")
		}
	})
}
