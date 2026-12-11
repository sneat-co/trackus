package facade4trackus

import (
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

type CreateTrackerRequest struct {
	dto4spaceus.SpaceRequest
	dbo4trackus.TrackerBase
	dbo4trackus.WithTrackerEntryBriefs
}

func (v CreateTrackerRequest) Validate() error {
	if err := v.TrackerBase.Validate(); err != nil {
		return err
	}
	if err := v.SpaceRequest.Validate(); err != nil {
		return err
	}
	if err := v.WithTrackerEntryBriefs.Validate(); err != nil {
		return err
	}
	return nil
}

type CreateTrackerResult struct {
	Tracker dal4trackus.TrackerEntry
}

// CreateTracker creates a new custom tracker
func CreateTracker(
	ctx facade.ContextWithUser, request CreateTrackerRequest,
) (
	result CreateTrackerResult, err error,
) {
	if err = request.Validate(); err != nil {
		err = fmt.Errorf("invalid request in AddTracker(): %w", err)
		return
	}

	err = runTrackusSpaceWorker(ctx, request.SpaceRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackusSpaceWorkerParams) (err error) {
			result, err = createTrackerTx(ctx, request, tx, params)
			return err
		})
	if err != nil {
		err = fmt.Errorf("failed in RunTrackusSpaceWorker(): %w", err)
	}
	return
}

func createTrackerTx(
	ctx facade.ContextWithUser,
	request CreateTrackerRequest,
	tx dal.ReadwriteTransaction,
	params *dal4trackus.TrackusSpaceWorkerParams,
) (result CreateTrackerResult, err error) {
	if err = params.GetRecords(ctx, tx); err != nil {
		return
	}
	result.Tracker = dal4trackus.NewTrackerEntry(request.SpaceID, "")
	result.Tracker.Data.TrackerBase = request.TrackerBase
	result.Tracker.Data.WithTrackerEntryBriefs = request.WithTrackerEntryBriefs
	// Required by TrackerDbo.Validate(), as addTrackerTx sets it (trackus#131).
	result.Tracker.Data.Status = dbo4trackus.TrackerStatusActive

	if err = tx.Insert(ctx, result.Tracker.Record); err != nil {
		return
	}
	result.Tracker.Key = result.Tracker.Record.Key()
	result.Tracker.ID = result.Tracker.Key.ID.(string)

	trackerBrief := &dbo4trackus.TrackerBrief{
		WithTrackerEntryType: result.Tracker.Data.WithTrackerEntryType,
		TrackerBase:          result.Tracker.Data.TrackerBase,
	}
	if params.SpaceModuleEntry.Data.Trackers == nil {
		params.SpaceModuleEntry.Data.Trackers = make(map[string]*dbo4trackus.TrackerBrief, 1)
	} else if _, ok := params.SpaceModuleEntry.Data.Trackers[result.Tracker.ID]; ok {
		err = fmt.Errorf("trackus space record already has tracker brief with ID=%s", result.Tracker.ID)
		return
	}
	params.SpaceModuleEntry.Data.Trackers[result.Tracker.ID] = trackerBrief
	params.SpaceModuleEntry.Record.MarkAsChanged()
	if err = params.SpaceModuleEntry.Data.Validate(); err != nil {
		return
	}
	if params.SpaceModuleEntry.Record.Exists() {
		params.SpaceModuleUpdates = append(params.SpaceModuleUpdates, update.ByFieldPath([]string{"trackers", result.Tracker.ID}, trackerBrief))
	} else if err = tx.Insert(ctx, params.SpaceModuleEntry.Record); err != nil {
		err = fmt.Errorf("failed to insert space module record: %w", err)
		return
	}

	return
}
