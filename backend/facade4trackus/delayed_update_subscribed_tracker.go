package facade4trackus

import (
	"context"
	"fmt"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/strongo/delaying"
	"github.com/strongo/logus"
)

const updateSubscribedTrackerTaskCode = "updateSubscribedTracker"

const updateSubscribedTrackersTaskCode = "updateSubscribedTrackers"

func InitDelaying(mustRegisterFunc func(key string, i any) delaying.Delayer) {
	updateSubscribedTrackerDelayer = mustRegisterFunc(updateSubscribedTrackerTaskCode, delayedUpdateSubscribedTracker)
	updateSubscribedTrackersDelayer = mustRegisterFunc(updateSubscribedTrackersTaskCode, delayedUpdateSubscribedTrackers)
}

type updateSubscribedTrackerArgs struct {
	SourceSpaceID coretypes.SpaceID   `json:"sourceSpaceID"`
	TargetSpaceID coretypes.SpaceID   `json:"targetSpaceID"`
	TrackerID     string              `json:"trackerID"`
	UserID        string              `json:"userID"`
	EntityRef     coretypes.EntityRef `json:"entityRef"`
	Since         time.Time           `json:"since"`
}

func (v updateSubscribedTrackerArgs) String() string {
	return fmt.Sprintf("{sourceSpaceID=%s, targetSpaceID=%s, trackerID=%s, userID=%s, entityRef=%s, since=%s}",
		v.SourceSpaceID, v.TargetSpaceID, v.TrackerID, v.UserID, v.EntityRef, v.Since)
}

var updateSubscribedTrackerDelayer delaying.Delayer
var updateSubscribedTrackersDelayer delaying.Delayer

func delayUpdateSubscribedTrackers(ctx context.Context, args updateSubscribedTrackerArgs) error {
	return updateSubscribedTrackersDelayer.EnqueueWork(ctx,
		delaying.With(const4trackus.TrackersQueue, updateSubscribedTrackersTaskCode, time.Millisecond),
		args,
	)
}

func delayUpdateSubscribedTracker(ctx context.Context, args updateSubscribedTrackerArgs) error {
	return updateSubscribedTrackerDelayer.EnqueueWork(ctx,
		delaying.With(const4trackus.TrackersQueue, updateSubscribedTrackerTaskCode, time.Millisecond),
		args,
	)
}

func delayedUpdateSubscribedTrackers(ctx context.Context, args updateSubscribedTrackerArgs) (err error) {
	var tracker dal4trackus.TrackerEntry
	if tracker, err = GetTracker(ctx, args.SourceSpaceID, args.TrackerID); err != nil {
		return
	}
	if sharedTo, ok := tracker.Data.SharedTo[string(args.EntityRef)]; ok {
		for targetSpaceID, shareDetail := range sharedTo {
			if err = delayUpdateSubscribedTracker(ctx, updateSubscribedTrackerArgs{
				SourceSpaceID: args.SourceSpaceID,
				TargetSpaceID: coretypes.SpaceID(targetSpaceID),
				TrackerID:     args.TrackerID,
				UserID:        shareDetail.ByUserID,
				EntityRef:     args.EntityRef,
				Since:         args.Since,
			}); err != nil {
				return
			}
		}
	}

	return
}

func delayedUpdateSubscribedTracker(ctx context.Context, args updateSubscribedTrackerArgs) (err error) {
	logus.Infof(ctx, "delayedUpdateSubscribedTracker(%s)", args)

	var request = dto4spaceus.SpaceItemRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{
			SpaceID: args.TargetSpaceID,
		},
		ID: args.TrackerID,
	}
	ctxWithUser := facade.NewContextWithUserID(ctx, args.UserID)
	if err = dal4spaceus.RunSpaceItemWorker[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo](
		ctxWithUser,
		request,
		const4trackus.ExtensionID,
		new(dbo4trackus.TrackusSpaceDbo),
		const4trackus.TrackersCollection,
		new(dbo4trackus.TrackerDbo),
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]) (err error) {
			return delayedUpdateSubscribedTrackerTx(ctx, tx, params, args)
		},
	); err != nil {
		return err
	}
	return err
}

func delayedUpdateSubscribedTrackerTx(
	ctx context.Context,
	tx dal.ReadwriteTransaction,
	params *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo],
	args updateSubscribedTrackerArgs,
) (err error) {

	sourceTracker := dal4trackus.NewTrackerEntry(args.SourceSpaceID, args.TrackerID)
	if err = params.GetRecords(ctx, tx, sourceTracker.Record); err != nil {
		return err
	}

	tracker := params.SpaceItem

	if !sourceTracker.Record.Exists() || sourceTracker.Data.Entries == nil {
		if tracker.Record.Exists() {
			if !sourceTracker.Record.Exists() {
				logus.Infof(ctx, "source tracker does not exists, will cleanup target tracker")
			} else {
				logus.Infof(ctx, "source tracker has not entries, will cleanup target tracker")
			}
			cleanupTargetTracker(params)
		} else {
			logus.Infof(ctx, "both source & target trackers do not exist, nothing to do")
		}
		return
	}

	if err = addNewerEntriesFromSourceToTargetTracker(args, params); err != nil {
		return
	}

	return
}

func cleanupTargetTracker(params *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]) {
	tracker := params.SpaceItem
	tracker.Data.Entries = nil
	tracker.Record.MarkAsChanged()
	params.SpaceItemUpdates = append(params.SpaceItemUpdates, update.DeleteByFieldName("entries"))
}

const maxNumberOfEntriesPerEntityInTracker = 1000

//const maxNumberOfEntriesPerEntityInTrackusSpace = 3

// newTrackerEntryForSync is a seam for testing: allows tests to inject a pre-seeded source tracker.
var newTrackerEntryForSync = dal4trackus.NewTrackerEntry

func addNewerEntriesFromSourceToTargetTracker(args updateSubscribedTrackerArgs, params *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]) (err error) {
	entityRef := string(args.EntityRef)
	tracker := params.SpaceItem
	sourceTracker := newTrackerEntryForSync(args.SourceSpaceID, args.TrackerID)

	sourceEntries := sourceTracker.Data.Entries[entityRef]
	if len(sourceEntries) == 0 {
		return
	}

	if tracker.Data.Entries == nil {
		tracker.Data.Entries = make(map[string]map[string]dbo4trackus.TrackerPointBrief)
	}

	type item struct {
		id    string
		brief dbo4trackus.TrackerPointBrief
	}

	var toAdd []item
	for id, entry := range sourceEntries {
		if entry.TimeStamp.After(args.Since) {
			toAdd = append(toAdd, item{id: id, brief: entry})
		}
	}
	if len(toAdd) > 0 {
		tracker.Record.MarkAsChanged()
		targetEntries := tracker.Data.Entries[entityRef]
		if targetEntries == nil {
			targetEntries = make(map[string]dbo4trackus.TrackerPointBrief, len(toAdd))
			tracker.Data.Entries[entityRef] = targetEntries
		}
		newEntryCount := 0
		for _, a := range toAdd {
			if _, exists := targetEntries[a.id]; !exists {
				newEntryCount++
			}
		}
		var removedEntryIDs []string
		removedEntryIDs, err = tracker.Data.TrimEntriesToMaxCount(args.EntityRef, maxNumberOfEntriesPerEntityInTracker-newEntryCount)
		if err != nil {
			return
		}
		if len(removedEntryIDs) > 0 {
			for _, entryID := range removedEntryIDs {
				params.SpaceItemUpdates = append(params.SpaceItemUpdates,
					update.DeleteByFieldPath("entries", string(entityRef), entryID))
			}
		}
		for _, a := range toAdd {
			tracker.Data.Entries[entityRef][a.id] = a.brief
		}
	}
	return
}
