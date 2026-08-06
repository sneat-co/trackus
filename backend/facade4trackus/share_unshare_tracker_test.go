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

	// The SharedTo-deletion branches (lines 43-57) run all the way through the
	// former line-59 panic (targetTracker.Record never fetched — see
	// TEST-COVERAGE.md's "unshareTrackerTx targetTracker block" entry, now
	// fixed in dal4trackus.TrackerWorkerParams.GetRecords). minimalTx never
	// configures targetTracker.Record's found/not-found state, so it resolves
	// with dal-go/record's "constructed with data supplied" default (exists,
	// zero-value TrackerDbo): Exists() is true, its own Validate() fails
	// (logged as a warning, not fatal — see loadedTargetTrackerErr), and its
	// nil Entries map means the target-space cleanup finds nothing to remove.
	// unshareTrackerTx completes successfully either way.
	deletionCases := []struct {
		name          string
		sharedTo      coretypes.SharedToMap
		trackerExists bool
		wantEntityRef bool // whether "contact:c1" should still be a key in SharedTo afterwards
		wantRemaining []string
	}{
		{
			name: "delete_entire_entity_ref_when_last_target",
			sharedTo: coretypes.SharedToMap{
				"contact:c1": {
					"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
				},
			},
			trackerExists: true,
			wantEntityRef: false,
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
			wantEntityRef: true,
			wantRemaining: []string{"otherspace"},
		},
		{
			name: "source_tracker_not_found_logs_info",
			sharedTo: coretypes.SharedToMap{
				"contact:c1": {
					"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
				},
			},
			trackerExists: false,
			wantEntityRef: false,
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
			if err := unshareTrackerTx(ctx, minimalTx{}, req, params); err != nil {
				t.Fatalf("unexpected error: %v", err)
			}
			spaces, hasEntityRef := trackerDbo.SharedTo["contact:c1"]
			if hasEntityRef != tc.wantEntityRef {
				t.Fatalf("SharedTo[contact:c1] present = %v, want %v (SharedTo=%+v)", hasEntityRef, tc.wantEntityRef, trackerDbo.SharedTo)
			}
			if hasEntityRef {
				var remaining []string
				for spaceID := range spaces {
					remaining = append(remaining, spaceID)
				}
				if len(remaining) != len(tc.wantRemaining) || (len(remaining) == 1 && remaining[0] != tc.wantRemaining[0]) {
					t.Errorf("remaining shared spaces = %v, want %v", remaining, tc.wantRemaining)
				}
			}
			if len(params.TrackerUpdates) != 1 {
				t.Errorf("expected exactly 1 tracker update, got %d", len(params.TrackerUpdates))
			}
		})
	}
}

// TestUnshareTracker_PublicFunc covers the UnshareTracker worker closure body (line 27)
// via the runTrackerWorker seam. unshareTrackerTx no longer panics on a target tracker
// that was never fetched — see the deletionCases doc comment above and
// TEST-COVERAGE.md's "unshareTrackerTx targetTracker block" entry.
func TestUnshareTracker_PublicFunc(t *testing.T) {
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.SharedTo = coretypes.SharedToMap{
		"contact:c1": {
			"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
		},
	}
	withFakeTrackerWorker(t, shareTestSpaceID, "tracker1", trackerDbo, true)
	userCtx := newTestUserCtx(context.Background(), "user1")
	req := UnshareTrackerRequest{
		TrackerID:     "tracker1",
		SourceSpaceID: shareTestSpaceID,
		TargetSpaceID: "targetspace",
		EntityRef:     "contact:c1",
	}
	if err := UnshareTracker(userCtx, req); err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if _, ok := trackerDbo.SharedTo["contact:c1"]; ok {
		t.Errorf("expected contact:c1 removed from SharedTo, got %+v", trackerDbo.SharedTo)
	}
}
