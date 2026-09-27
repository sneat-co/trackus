package facade4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/strongo/logus"
)

type UnshareTrackerRequest = SharedTrackerRequest

func UnshareTracker(ctx facade.ContextWithUser, request UnshareTrackerRequest) (err error) {
	trackerRequest := dto4trackus.TrackerRequest{
		TrackerID: request.TrackerID,
		SpaceRequest: dto4spaceus.SpaceRequest{
			SpaceID: request.SourceSpaceID,
		},
	}
	err = runTrackerWorker(ctx, trackerRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (err error) {
			return unshareTrackerTx(ctx, tx, request, params)
		},
	)
	return err
}

func unshareTrackerTx(
	ctx context.Context,
	tx dal.ReadwriteTransaction,
	request UnshareTrackerRequest,
	params *dal4trackus.TrackerWorkerParams,
) (err error) {
	targetTracker := dal4trackus.NewTrackerEntry(request.TargetSpaceID, request.TrackerID)
	if err = params.GetRecords(ctx, tx, targetTracker.Record); err != nil {
		return fmt.Errorf("failed to get records required to unshare a tracker: %w", err)
	}
	if !params.Tracker.Record.Exists() {
		logus.Infof(ctx, "source tracker record not found: %s", request.TrackerID)
	}
	entityRef := string(request.EntityRef)
	if sharedTo := params.Tracker.Data.SharedTo[entityRef]; sharedTo != nil {
		targetSpaceID := string(request.TargetSpaceID)
		if _, ok := sharedTo[targetSpaceID]; ok {
			delete(sharedTo, targetSpaceID)
			if len(sharedTo) == 0 {
				delete(params.Tracker.Data.SharedTo, entityRef)
				params.TrackerUpdates = append(params.TrackerUpdates, update.DeleteByFieldPath("sharedTo", entityRef))
			} else {
				params.TrackerUpdates = append(params.TrackerUpdates, update.DeleteByFieldPath("sharedTo", entityRef, targetSpaceID))
			}
		}
	}
	if targetTracker.Record.Exists() {
		loadedTargetTrackerErr := validateTrackerDbo(targetTracker.Data)
		if loadedTargetTrackerErr != nil {
			logus.Warningf(ctx, "loaded target tracker is not valid: %s", loadedTargetTrackerErr)
		}

		entityRefWithSourceSpaceID := string(request.EntityRef.AddSpaceID(request.SourceSpaceID))
		if _, hasEntries := targetTracker.Data.Entries[entityRefWithSourceSpaceID]; hasEntries {
			delete(targetTracker.Data.Entries, entityRefWithSourceSpaceID)
			if err = validateTrackerDbo(targetTracker.Data); err != nil {
				err = fmt.Errorf("target tracker is not valid after removing unshared entries from space ID=%s: %w", request.SourceSpaceID, err)
				if loadedTargetTrackerErr == nil {
					return
				}
				logus.Warningf(ctx, err.Error())
				err = nil
			}
			if err = tx.Update(ctx, targetTracker.Key, []update.Update{update.DeleteByFieldPath("trackers", request.TrackerID, entityRefWithSourceSpaceID)}); err != nil {
				return err
			}
		}
	}
	return err
}
