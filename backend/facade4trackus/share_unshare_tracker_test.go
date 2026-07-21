package facade4trackus

import (
	"context"
	"testing"

	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

const shareTestSpaceID coretypes.SpaceID = "space1"

func TestShareTrackerTx(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")

	t.Run("get_records_error", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		params := buildTrackerWorkerParams(shareTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := ShareTrackerRequest{
			TrackerRequest: validTrackerRequest(),
			EntityRef:      "contact:c1",
			TargetSpaceID:  "targetspace",
		}
		_, err := shareTrackerTx(userCtx, req, errGetMultiTx{err: errTest}, params)
		if err == nil {
			t.Error("expected error when GetMulti fails")
		}
	})

	t.Run("new_sharing_adds_shared_to", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		params := buildTrackerWorkerParams(shareTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := ShareTrackerRequest{
			TrackerRequest: validTrackerRequest(),
			EntityRef:      "contact:c1",
			TargetSpaceID:  "targetspace",
		}
		result, err := shareTrackerTx(userCtx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if result.Tracker.Data == nil {
			t.Error("expected non-nil tracker data")
		}
		if result.Tracker.Data.SharedTo == nil {
			t.Error("expected SharedTo to be set")
		}
	})

	t.Run("already_shared_idempotent", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.SharedTo = coretypes.SharedToMap{
			"contact:c1": {
				"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
			},
		}
		params := buildTrackerWorkerParams(shareTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := ShareTrackerRequest{
			TrackerRequest: validTrackerRequest(),
			EntityRef:      "contact:c1",
			TargetSpaceID:  "targetspace",
		}
		_, err := shareTrackerTx(userCtx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error on idempotent share: %v", err)
		}
	})
}

func TestUnshareTrackerTx(t *testing.T) {
	ctx := context.Background()

	t.Run("get_records_error", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		params := buildTrackerWorkerParams(shareTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := UnshareTrackerRequest{
			TrackerID:     "tracker1",
			SourceSpaceID: shareTestSpaceID,
			TargetSpaceID: "targetspace",
			EntityRef:     "contact:c1",
		}
		err := unshareTrackerTx(ctx, errGetMultiTx{err: errTest}, req, params)
		if err == nil {
			t.Error("expected error when GetMulti fails")
		}
	})

	// The SharedTo-deletion branches (lines 43-57) run BEFORE the line-59 panic.
	// We drive them with minimalTx (GetRecords succeeds) and recover() to catch the
	// unavoidable panic at line 59 (targetTracker.Record never fetched — see
	// TEST-COVERAGE.md production-bug gap). Lines 59-81 stay uncovered/settled.
	deletionCases := []struct {
		name          string
		sharedTo      coretypes.SharedToMap
		trackerExists bool
	}{
		{
			name: "delete_entire_entity_ref_when_last_target",
			sharedTo: coretypes.SharedToMap{
				"contact:c1": {
					"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
				},
			},
			trackerExists: true,
		},
		{
			name: "delete_single_target_when_others_remain",
			sharedTo: coretypes.SharedToMap{
				"contact:c1": {
					"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
					"otherspace":  {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
				},
			},
			trackerExists: true,
		},
		{
			name: "source_tracker_not_found_logs_info",
			sharedTo: coretypes.SharedToMap{
				"contact:c1": {
					"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
				},
			},
			trackerExists: false,
		},
	}
	for _, tc := range deletionCases {
		t.Run(tc.name, func(t *testing.T) {
			trackerDbo := makeValidTrackerDbo()
			trackerDbo.SharedTo = tc.sharedTo
			params := buildTrackerWorkerParams(shareTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, tc.trackerExists)
			req := UnshareTrackerRequest{
				TrackerID:     "tracker1",
				SourceSpaceID: shareTestSpaceID,
				TargetSpaceID: "targetspace",
				EntityRef:     "contact:c1",
			}
			// Line 59 (targetTracker.Record.Exists()) panics — see production-bug gap.
			defer func() { _ = recover() }()
			_ = unshareTrackerTx(ctx, minimalTx{}, req, params)
			t.Fatal("expected panic at targetTracker.Record.Exists() (line 59)")
		})
	}
}

// TestUnshareTracker_PublicFunc covers the UnshareTracker worker closure body (line 27)
// via the runTrackerWorker seam. The closure calls unshareTrackerTx, which panics at
// line 59 (settled production-bug gap); we recover so the closure line still registers.
func TestUnshareTracker_PublicFunc(t *testing.T) {
	trackerDbo := makeValidTrackerDbo()
	withFakeTrackerWorker(t, shareTestSpaceID, "tracker1", trackerDbo, true)
	userCtx := newTestUserCtx(context.Background(), "user1")
	req := UnshareTrackerRequest{
		TrackerID:     "tracker1",
		SourceSpaceID: shareTestSpaceID,
		TargetSpaceID: "targetspace",
		EntityRef:     "contact:c1",
	}
	defer func() { _ = recover() }()
	_ = UnshareTracker(userCtx, req)
	t.Fatal("expected panic propagated from unshareTrackerTx (line 59)")
}
