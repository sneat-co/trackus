package facade4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

// GetMoodPulseAggregate returns the anonymous per-session mood aggregate (REQ aggregate-anonymous-read).
// The response carries NO participant identities — only counts, distribution, and average.
func GetMoodPulseAggregate(
	ctx facade.ContextWithUser,
	request dto4trackus.GetMoodPulseAggregateRequest,
) (response dto4trackus.MoodPulseAggregateResponse, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	trackerRequest := newMoodPulseTrackerRequest(request.SpaceID, request.RitualType)
	err = runReadonlyTrackusSpaceWorker(ctx, ctx.User(), trackerRequest.SpaceRequest,
		func(ctx context.Context, tx dal.ReadTransaction, params *dal4trackus.TrackusSpaceWorkerParams) error {
			if err := params.GetRecords(ctx, tx); err != nil {
				return err
			}
			tracker := dal4trackus.NewTrackerEntry(request.SpaceID, trackerRequest.TrackerID)
			if err := tx.Get(ctx, tracker.Record); err != nil {
				if record.IsNotFound(err) {
					return nil // no pulses yet → empty aggregate
				}
				return fmt.Errorf("failed to get mood-pulse tracker: %w", err)
			}
			response = buildAggregate(tracker.Data.CollectSessionEntries(request.SessionID))
			return nil
		})
	if err != nil {
		return dto4trackus.MoodPulseAggregateResponse{}, err
	}
	if response.Distribution == nil {
		response.Distribution = map[int]int{}
	}
	return response, nil
}

// buildAggregate computes the anonymous roll-up from a set of pulse points (values only).
func buildAggregate(briefs []dbo4trackus.TrackerPointBrief) (agg dto4trackus.MoodPulseAggregateResponse) {
	agg.Distribution = map[int]int{}
	if len(briefs) == 0 {
		return agg
	}
	sum := 0
	for _, b := range briefs {
		agg.Distribution[b.IntValue]++
		sum += b.IntValue
	}
	agg.SubmitterCount = len(briefs)
	agg.Average = float64(sum) / float64(len(briefs))
	return agg
}

// GetMyMoodPulse reports whether the caller has submitted a pulse for the session and, if so,
// their value. Supports the web/action-layer required-gate (REQ required-gates-individual-only).
func GetMyMoodPulse(
	ctx facade.ContextWithUser,
	request dto4trackus.GetMyMoodPulseRequest,
) (response dto4trackus.MyMoodPulseResponse, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	trackerRequest := newMoodPulseTrackerRequest(request.SpaceID, request.RitualType)
	err = runReadonlyTrackusSpaceWorker(ctx, ctx.User(), trackerRequest.SpaceRequest,
		func(ctx context.Context, tx dal.ReadTransaction, params *dal4trackus.TrackusSpaceWorkerParams) error {
			if err := params.GetRecords(ctx, tx); err != nil {
				return err
			}
			contactID, err := contactIDByUser(ctx, tx, request.SpaceID, params.UserID())
			if err != nil {
				return fmt.Errorf("resolve caller contact: %w", err)
			}
			if contactID == "" {
				return fmt.Errorf("%w: user is not a member of the space", facade.ErrUnauthorized)
			}
			tracker := dal4trackus.NewTrackerEntry(request.SpaceID, trackerRequest.TrackerID)
			if err := tx.Get(ctx, tracker.Record); err != nil {
				if record.IsNotFound(err) {
					return nil // no pulses yet → not submitted
				}
				return fmt.Errorf("failed to get mood-pulse tracker: %w", err)
			}
			entityRef := coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), contactID)
			if brief, ok := tracker.Data.GetSessionEntry(entityRef, request.SessionID); ok {
				response.Submitted = true
				response.MoodValue = brief.IntValue
			}
			return nil
		})
	if err != nil {
		return dto4trackus.MyMoodPulseResponse{}, err
	}
	return response, nil
}
