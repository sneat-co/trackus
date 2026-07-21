package facade4trackus

import (
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/strongo/validation"
)

type ShareTrackerRequest struct {
	dto4trackus.TrackerRequest
	EntityRef     coretypes.EntityRefWithoutSpaceID `json:"entityRef"`
	TargetSpaceID coretypes.SpaceID                 `json:"targetSpaceID"`
}

func (v *ShareTrackerRequest) Validate() error {
	if err := v.TrackerRequest.Validate(); err != nil {
		return err
	}
	if v.EntityRef == "" {
		return validation.NewErrRequestIsMissingRequiredField("entityRef")
	}
	if v.TargetSpaceID == "" {
		return validation.NewErrRequestIsMissingRequiredField("targetSpaceID")
	}
	return nil
}

type ShareTrackerResult struct {
	Tracker dal4trackus.TrackerEntry
}

func ShareTracker(ctx facade.ContextWithUser, request ShareTrackerRequest) (result ShareTrackerResult, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	err = runTrackerWorker(ctx, request.TrackerRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (err error) {
			result, err = shareTrackerTx(ctx, request, tx, params)
			return
		},
	)
	return
}

func shareTrackerTx(ctx facade.ContextWithUser, request ShareTrackerRequest, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (result ShareTrackerResult, err error) {
	targetSpace := dbo4spaceus.NewSpaceEntry(request.TargetSpaceID)
	if err = params.GetRecords(ctx, tx, targetSpace.Record); err != nil {
		err = fmt.Errorf("target space not found: %w", err)
		return
	}
	if err = params.Tracker.Data.Validate(); err != nil {
		err = fmt.Errorf("source tracker is not valid after update: %w", err)
		return
	}
	if params.Tracker.Data.SharedTo == nil {
		params.Tracker.Data.SharedTo = make(coretypes.SharedToMap, 1)
	}
	sharedToSpaces := params.Tracker.Data.SharedTo[string(request.EntityRef)]
	if sharedToSpaces == nil {
		sharedToSpaces = make(map[string]coretypes.ShareDetail)
		params.Tracker.Data.SharedTo[string(request.EntityRef)] = sharedToSpaces
	}
	if _, ok := sharedToSpaces[string(request.TargetSpaceID)]; !ok {
		sharedToDetails := coretypes.ShareDetail{
			ByUserID: params.UserID(),
			Permissions: []coretypes.Permission{
				dbo4trackus.PermissionView,
			}}
		sharedToSpaces[string(request.TargetSpaceID)] = sharedToDetails
	}
	params.TrackerUpdates = append(params.TrackerUpdates,
		update.ByFieldName(
			fmt.Sprintf("sharedTo.%s", request.SpaceID),
			params.Tracker.Data.SharedTo[string(request.SpaceID)]))
	result.Tracker = params.Tracker
	return
}
