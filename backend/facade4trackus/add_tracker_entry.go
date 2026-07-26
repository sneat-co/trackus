package facade4trackus

import (
	"context"
	"fmt"
	"slices"
	"strconv"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/strongo/validation"
)

type AddEntryRequest struct {
	dto4trackus.TrackerRequest
	// EntryID is an optional caller-supplied idempotency key. Reusing the same
	// ID for the same tracked entity overwrites that entry instead of creating
	// a duplicate. When omitted, AddTrackerPoint generates an opaque,
	// collision-resistant ID before starting its transaction.
	EntryID     string              `json:"entryID,omitempty"`
	TrackByKind dbo4trackus.TrackBy `json:"trackByKind"`
	TrackByID   string              `json:"trackByID"`
	dbo4trackus.TrackerPointBrief
}

func (v AddEntryRequest) TargetBy() coretypes.EntityRef {
	return coretypes.NewEntityRef(string(v.TrackByKind), v.TrackByID)
}

func (v AddEntryRequest) Validate() error {
	if err := v.TrackerRequest.Validate(); err != nil {
		return err
	}
	if v.TrackByKind == "" {
		return validation.NewErrRequestIsMissingRequiredField("trackByKind")
	}
	if v.TrackByID == "" {
		return validation.NewErrRequestIsMissingRequiredField("trackByID")
	}
	if v.EntryID != "" {
		if err := dto4trackus.ValidateEntryID(v.EntryID); err != nil {
			return validation.NewErrBadRequestFieldValue("entryID", err.Error())
		}
	}
	if err := v.TrackerPointBrief.Validate(); err != nil {
		return err
	}
	return nil
}

func AddTrackerPoint(ctx facade.ContextWithUser, request AddEntryRequest) (response TrackerPointResult, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	if request.EntryID == "" {
		if request.EntryID, err = newTrackerEntryID(); err != nil {
			return
		}
	}
	err = runTrackerWorker(ctx, request.TrackerRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (err error) {
			response, err = addTrackerPointTx(ctx, request, tx, params)
			return err
		})
	return
}

func addTrackerPointTx(ctx context.Context, request AddEntryRequest, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (response TrackerPointResult, err error) {
	var recordsToGet []record.Record
	if err = params.GetRecords(ctx, tx, recordsToGet...); err != nil {
		return
	}
	if err = params.Tracker.Record.Error(); err != nil {
		return
	}
	if !params.Tracker.Record.Exists() {
		if const4trackus.IsStandardTrackerID(request.TrackerID) {
			// One function owns writing the definition to BOTH destinations and
			// validates before we persist — see dbo4trackus.MaterialiseTracker
			// for why these two writes are no longer hand-rolled here.
			if params.SpaceModuleEntry.Data.Trackers, err = dbo4trackus.MaterialiseTracker(
				request.TrackerID,
				GetStandardTrackerBrief(request.TrackerID),
				params.Tracker.Data,
				params.SpaceModuleEntry.Data.Trackers,
			); err != nil {
				return
			}
			params.Tracker.Record.MarkAsChanged()
			params.SpaceModuleEntry.Record.MarkAsChanged()
		} else {
			err = validation.NewErrBadRequestFieldValue("trackerID", "requested tracker does not exist, ID="+request.TrackerID)
			return
		}
	}

	if request.TrackByKind != "" && !slices.Contains(params.Tracker.Data.TrackBy, request.TrackByKind) {
		err = fmt.Errorf("request.trackByKind does not match tracker.trackBy: %s != %s", request.TrackByKind, params.Tracker.Data.TrackBy)
		return
	}

	if slices.Contains(params.Tracker.Data.TrackBy, dbo4trackus.TrackByContact) {
		if userID := params.UserID(); request.TrackByID == userID || request.TrackByID == "" {
			userContactID, resolveErr := contactIDByUser(ctx, tx, request.SpaceID, userID)
			if resolveErr != nil {
				err = fmt.Errorf("resolve caller contact: %w", resolveErr)
				return
			}
			if userContactID == "" {
				err = fmt.Errorf("%w: user is not a member of the space", facade.ErrUnauthorized)
				return
			}
			request.TrackByKind = dbo4trackus.TrackByContact
			request.TrackByID = userContactID
		} else {
			exists, resolveErr := hasContact(ctx, tx, request.SpaceID, request.TrackByID)
			if resolveErr != nil {
				err = fmt.Errorf("resolve tracked contact: %w", resolveErr)
				return
			}
			if !exists {
				err = validation.NewErrBadRecordFieldValue("trackByID", "contact not found by ID="+request.TrackByID)
				return
			}
		}
	}

	entityRef := request.TargetBy()

	// Public callers always arrive with an opaque ID resolved before the
	// transaction begins. Keep the timestamp fallback for direct/internal
	// callers of addTrackerPointTx and old tests.
	if request.EntryID == "" {
		request.EntryID = strconv.FormatInt(params.Started.UnixMilli(), 10)
	}

	// A retry that reuses an existing ID is an overwrite, not an additional
	// entry. Do not evict an unrelated oldest entry at the retention limit.
	maxEntriesBeforeWrite := maxNumberOfEntriesPerEntityInTracker - 1
	if entries := params.Tracker.Data.Entries[string(entityRef)]; entries != nil {
		if _, exists := entries[request.EntryID]; exists {
			maxEntriesBeforeWrite = maxNumberOfEntriesPerEntityInTracker
		}
	}

	var removedEntryIDs []string
	removedEntryIDs, err = params.Tracker.Data.TrimEntriesToMaxCount(entityRef, maxEntriesBeforeWrite)
	if err != nil {
		return
	}
	if len(removedEntryIDs) > 0 {
		params.Tracker.Record.MarkAsChanged()
		for _, entryID := range removedEntryIDs {
			params.TrackerUpdates = append(params.TrackerUpdates, update.DeleteByFieldPath("entries", string(entityRef), entryID))
		}
	}

	switch params.Tracker.Data.ValueType {
	case dbo4trackus.ValueTypeInt:
		response.Point.Brief.IntValue = request.IntValue
	case dbo4trackus.ValueTypeFloat:
		if response.Point.Brief.FloatValue == 0 && request.IntValue != 0 {
			request.FloatValue = float64(request.IntValue)
			request.IntValue = 0
		}
		response.Point.Brief.FloatValue = request.FloatValue
	}

	if err = request.Validate(); err != nil {
		return
	}

	if request.TimeStamp.IsZero() {
		request.TimeStamp = params.Started
	}
	response.Point.ID = request.EntryID
	response.Point.Brief = request.TrackerPointBrief
	response.Space = params.Space
	response.Tracker = params.Tracker
	response.TrackusSpace = params.SpaceModuleEntry

	trackerUpdate := params.Tracker.Data.AddEntryWithID(entityRef, response.Point.ID, params.Started, response.Point.Brief)
	params.TrackerUpdates = append(params.TrackerUpdates, trackerUpdate)
	params.Tracker.Record.MarkAsChanged()

	if sharedTo := params.Tracker.Data.SharedTo[string(entityRef)]; sharedTo != nil {
		if len(sharedTo) == 1 {
			for shareToSpaceID := range sharedTo { // this loop should be executed only once
				if err = delayUpdateSubscribedTracker(ctx, updateSubscribedTrackerArgs{
					TrackerID:     params.Tracker.ID,
					SourceSpaceID: params.Space.ID,
					TargetSpaceID: coretypes.SpaceID(shareToSpaceID),
					EntityRef:     entityRef,
					Since:         request.TimeStamp,
				}); err != nil {
					return
				}
			}
		} else if len(sharedTo) > 1 {
			if err = delayUpdateSubscribedTrackers(ctx, updateSubscribedTrackerArgs{
				TrackerID:     params.Tracker.ID,
				SourceSpaceID: params.Space.ID,
				TargetSpaceID: "*",
				EntityRef:     entityRef,
				Since:         request.TimeStamp,
			}); err != nil {
				return
			}
		}
	}
	return
}
