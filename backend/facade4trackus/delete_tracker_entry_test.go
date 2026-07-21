package facade4trackus

import (
	"context"
	"testing"
	"time"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

const deleteTestSpaceID coretypes.SpaceID = "space1"

func makeTrackerDboWithEntries() *dbo4trackus.TrackerDbo {
	dbo := makeValidTrackerDbo()
	ts := time.Date(2024, 1, 15, 10, 0, 0, 0, time.UTC)
	dbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {
			"1705312800000": {IntValue: 5, TimeStamp: ts},
			"1705312801000": {IntValue: 6, TimeStamp: ts.Add(time.Second)},
		},
	}
	return dbo
}

func makeDeleteReq(trackerID string, entityRef coretypes.EntityRef, date string, pointIDs []string) dto4trackus.DeleteTrackerPointsRequest {
	return dto4trackus.DeleteTrackerPointsRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: deleteTestSpaceID},
			TrackerID:    trackerID,
		},
		EntityRef: entityRef,
		Date:      date,
		PointIDs:  pointIDs,
	}
}

func TestDeleteTrackerEntryTx(t *testing.T) {
	ctx := context.Background()

	t.Run("get_records_error", func(t *testing.T) {
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, &dbo4trackus.TrackerDbo{}, false)
		req := makeDeleteReq("tracker1", "contact:c1", "", nil)
		err := deleteTrackerEntryTx(ctx, errGetMultiTx{err: errTest}, req, params)
		if err == nil {
			t.Error("expected error when GetMulti fails")
		}
	})

	t.Run("delete_all_entries_for_entity_ref", func(t *testing.T) {
		trackerDbo := makeTrackerDboWithEntries()
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeDeleteReq("tracker1", "contact:c1", "", nil)
		err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, ok := trackerDbo.Entries["contact:c1"]; ok {
			t.Error("expected all entries for contact:c1 to be deleted")
		}
	})

	t.Run("delete_entries_by_date", func(t *testing.T) {
		trackerDbo := makeTrackerDboWithEntries()
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeDeleteReq("tracker1", "contact:c1", "2024-01-15", nil)
		err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("delete_entries_by_point_ids", func(t *testing.T) {
		trackerDbo := makeTrackerDboWithEntries()
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeDeleteReq("tracker1", "contact:c1", "", []string{"1705312800000"})
		err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, ok := trackerDbo.Entries["contact:c1"]["1705312800000"]; ok {
			t.Error("expected point 1705312800000 to be deleted")
		}
	})

	t.Run("delete_all_entities_no_entity_ref_no_point_ids", func(t *testing.T) {
		trackerDbo := makeTrackerDboWithEntries()
		// Add another entity to cover the loop
		trackerDbo.Entries["contact:c2"] = map[string]dbo4trackus.TrackerPointBrief{
			"1705312900000": {IntValue: 3, TimeStamp: time.Now()},
		}
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeDeleteReq("tracker1", "", "", nil)
		err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("delete_entries_by_date_no_entries_match", func(t *testing.T) {
		trackerDbo := makeTrackerDboWithEntries()
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		// Date that doesn't match any entry
		req := makeDeleteReq("tracker1", "contact:c1", "2099-01-01", nil)
		err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("delete_by_timestamp_from_id_when_timestamp_zero", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		ts := time.Date(2024, 1, 15, 10, 0, 0, 0, time.UTC)
		msID := "1705312800000"
		// Entry has zero TimeStamp — ID is used as milliseconds
		trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": {
				msID: {IntValue: 5, TimeStamp: ts},
			},
		}
		params := buildTrackerWorkerParams(deleteTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeDeleteReq("tracker1", "contact:c1", "2024-01-15", nil)
		err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}
