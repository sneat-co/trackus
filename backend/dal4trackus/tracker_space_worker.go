package dal4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/strongo/logus"
)

type TrackerWorkerParams struct {
	*TrackusSpaceWorkerParams
	Tracker        TrackerEntry
	TrackerUpdates []update.Update
}

// GetRecords fetches the tracker record together with the space & module
// records, plus any extra records the caller supplies (e.g. a target tracker
// or target space involved in a share/unshare). It used to silently drop
// those extra records instead of forwarding them to the underlying
// TrackusSpaceWorkerParams.GetRecords, so a caller like shareTrackerTx or
// unshareTrackerTx that asked for a target space/tracker to be fetched
// alongside the primary records got back a record that was never queried —
// see TEST-COVERAGE.md's "unshareTrackerTx targetTracker block" entry for the
// symptom this produced.
func (v TrackerWorkerParams) GetRecords(ctx context.Context, tx dal.ReadwriteTransaction, records ...record.Record) (err error) {
	records = append(records, v.Tracker.Record)
	return v.TrackusSpaceWorkerParams.GetRecords(ctx, tx, records...)
}

func NewTrackerWorkerParams(moduleParams *TrackusSpaceWorkerParams, trackerID string) *TrackerWorkerParams {
	return &TrackerWorkerParams{
		TrackusSpaceWorkerParams: moduleParams,
		Tracker:                  NewTrackerEntry(moduleParams.Space.ID, trackerID),
	}
}

type TrackerWorker = func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *TrackerWorkerParams) (err error)

func RunTrackerWorker(
	ctx facade.ContextWithUser,
	request dto4trackus.TrackerRequest,
	worker TrackerWorker,
) error {
	trackerWorker := func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, moduleWorkerParams *TrackusSpaceWorkerParams) (err error) {
		params := NewTrackerWorkerParams(moduleWorkerParams, request.TrackerID)
		if err = worker(ctx, tx, params); err != nil {
			return err
		}
		if err = applyTrackerUpdates(ctx, tx, params); err != nil {
			return err
		}
		return err
	}
	return RunTrackusSpaceWorker(ctx, request.SpaceRequest, trackerWorker)
}

func applyTrackerUpdates(ctx context.Context, tx dal.ReadwriteTransaction, params *TrackerWorkerParams) (err error) {
	if params.Tracker.Record.HasChanged() {
		if params.Tracker.Record.Exists() {
			if len(params.TrackerUpdates) > 0 {
				if err = tx.Update(ctx, params.Tracker.Record.Key(), params.TrackerUpdates); err != nil {
					return err
				}
			} else { // we should never get into this branch
				logus.Warningf(ctx, "tracker record has been marked as changed but there are no updates")
				if err = tx.Set(ctx, params.Tracker.Record); err != nil {
					return fmt.Errorf("failed to rewrite tracker record: %w", err)
				}
			}
		} else if err = tx.Insert(ctx, params.Tracker.Record); err != nil {
			return fmt.Errorf("failed to insert tracker record: %w", err)
		}
	} else if len(params.TrackerUpdates) > 0 {
		return fmt.Errorf("tracker record has not been marked as changed but there are %d updates", len(params.TrackerUpdates))
	}
	return err
}
