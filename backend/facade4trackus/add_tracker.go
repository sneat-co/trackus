package facade4trackus

import (
	"fmt"
	"slices"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/strongo/logus"
	"github.com/strongo/random"
	"github.com/strongo/validation"
)

type AddTrackerRequest struct {
	dto4spaceus.SpaceRequest
	dbo4trackus.TrackerBase
	dbo4trackus.WithTrackerEntryType
	TrackerID     string              `json:"trackerID"`
	SourceSpaceID coretypes.SpaceID   `json:"sourceSpaceID,omitempty"`
	TrackedEntity coretypes.EntityRef `json:"trackedEntity,omitempty"`
}

func (v AddTrackerRequest) Validate() error {
	if err := v.TrackerBase.Validate(); err != nil {
		return err
	}
	if err := v.WithTrackerEntryType.Validate(); err != nil {
		return err
	}
	if err := v.SpaceRequest.Validate(); err != nil {
		return err
	}
	if v.TrackedEntity != "" {
		if err := v.TrackedEntity.Validate(); err != nil {
			return err
		}
	}
	return nil
}

type AddTrackerResult struct {
	Trackus       dal4trackus.TrackusSpaceEntry
	Tracker       dal4trackus.TrackerEntry
	SourceTracker dal4trackus.TrackerEntry
}

func AddTracker(ctx facade.ContextWithUser, request AddTrackerRequest) (result AddTrackerResult, err error) {
	if err = request.Validate(); err != nil {
		err = fmt.Errorf("invalid request in AddTracker(): %w", err)
		return
	}

	err = runTrackusSpaceWorker(ctx, request.SpaceRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackusSpaceWorkerParams) (err error) {
			result, err = addTrackerTx(ctx, request, tx, params)
			return err
		})
	if err != nil {
		err = fmt.Errorf("failed in RunTrackusSpaceWorker(): %w", err)
	}
	return
}

func addTrackerTx(ctx facade.ContextWithUser, request AddTrackerRequest, tx dal.ReadwriteTransaction, params *dal4trackus.TrackusSpaceWorkerParams) (response AddTrackerResult, err error) {
	if err = params.GetRecords(ctx, tx); err != nil {
		err = fmt.Errorf("failed to get tracker related records: %w", err)
		return
	}
	if request.TrackerID == "" {
		request.TrackerID = random.ID(5)
	}
	//if !params.Space.Data.HasUserID(userID) {
	//	err = facade.ErrUnauthorized
	//	return err
	//}

	_, isTrackerExists := params.SpaceModuleEntry.Data.Trackers[request.TrackerID]

	var sourceTracker dal4trackus.TrackerEntry
	spaceID := request.SpaceID
	if request.SourceSpaceID != "" {
		if request.SourceSpaceID == spaceID {
			err = validation.NewErrBadRequestFieldValue("sourceSpaceID", "sourceSpaceID must be different from spaceID")
			return
		}
		// Verify the source tracker is shared with the current space
		if request.TrackedEntity == "" {
			err = validation.NewErrBadRequestFieldValue("trackedEntity", "if sourceSpaceID supplied the trackedEntity must be set")
			return
		}
		sourceTracker = dal4trackus.NewTrackerEntry(request.SourceSpaceID, request.TrackerID)
		if err = tx.Get(ctx, sourceTracker.Record); err != nil {
			return
		}
		if _, ok := sourceTracker.Data.SharedTo[string(request.TrackedEntity)][string(spaceID)]; !ok {
			err = validation.NewErrBadRequestFieldValue("sourceSpaceID&trackedEntity",
				"source tracker is not shared with the target space")
			return
		}
	}

	tracker := dal4trackus.NewTrackerEntry(request.SpaceID, request.TrackerID)
	var trackerUpdates []update.Update

	if isTrackerExists {
		if err = tx.Get(ctx, tracker.Record); err != nil {
			logus.Errorf(ctx, "failed to get existing tracker record: %w", err)
			isTrackerExists = false
		}
	}

	if isTrackerExists {
		if request.SourceSpaceID != "" {
			var changed bool
			for _, category := range sourceTracker.Data.Categories {
				if !slices.Contains(tracker.Data.Categories, category) {
					tracker.Data.Categories = append(tracker.Data.Categories, category)
					changed = true
				}
			}
			if changed {
				trackerUpdates = append(trackerUpdates, update.ByFieldName("categories", tracker.Data.Categories))
			}
		}
		if tracker.Data.Status != dbo4trackus.TrackerStatusActive {
			tracker.Data.Status = dbo4trackus.TrackerStatusActive
			trackerUpdates = append(trackerUpdates, update.ByFieldName("status", tracker.Data.Status))
		}
	} else {
		tracker.Data.Status = dbo4trackus.TrackerStatusActive
		tracker.Data.TrackerBase = request.TrackerBase
		tracker.Data.WithTrackerEntryType = request.WithTrackerEntryType
	}

	if request.SourceSpaceID != "" {
		if _, ok := tracker.Data.SharedFrom[string(request.SourceSpaceID)]; !ok {
			shareDetails := coretypes.ShareDetail{
				ByUserID:    ctx.User().GetUserID(),
				Permissions: []coretypes.Permission{dbo4trackus.PermissionView},
			}
			if tracker.Data.SharedFrom == nil {
				tracker.Data.SharedFrom = make(coretypes.SharedFromMap)
			}
			if _, hasSourceSpace := tracker.Data.SharedFrom[string(request.SourceSpaceID)]; !hasSourceSpace {
				tracker.Data.SharedFrom[string(request.SourceSpaceID)] = map[string]coretypes.ShareDetail{}
			}
			if request.TrackedEntity != "" {
				tracker.Data.SharedFrom[string(request.SourceSpaceID)][string(request.TrackedEntity)] = shareDetails
			}
			trackerUpdates = append(trackerUpdates,
				update.ByFieldPath([]string{"sharedFrom", string(request.SourceSpaceID)}, shareDetails))
		}
	}

	if err = tracker.Data.Validate(); err != nil {
		err = fmt.Errorf("tracker record is not valid: %w", err)
		return
	}

	if isTrackerExists {
		if len(trackerUpdates) > 0 {
			if err = tx.Update(ctx, tracker.Key, trackerUpdates); err != nil {
				err = fmt.Errorf("failed to update tracker record: %w", err)
				return
			}
		}
	} else {
		if err = tx.Insert(ctx, tracker.Record); err != nil {
			err = fmt.Errorf("failed to insert tracker record: %w", err)
			return
		}
	}
	if params.SpaceModuleEntry.Data.Trackers == nil {
		params.SpaceModuleEntry.Data.Trackers = make(map[string]*dbo4trackus.TrackerBrief, 1)
	}
	if _, ok := params.SpaceModuleEntry.Data.Trackers[request.TrackerID]; !ok {
		params.SpaceModuleEntry.Data.Trackers[request.TrackerID] = &dbo4trackus.TrackerBrief{
			TrackerBase:          tracker.Data.TrackerBase,
			WithTrackerEntryType: tracker.Data.WithTrackerEntryType,
		}
		params.AddSpaceModuleUpdates(update.ByFieldName("trackers", params.SpaceModuleEntry.Data.Trackers))
		params.SpaceModuleEntry.Record.MarkAsChanged()
	}
	return
}
