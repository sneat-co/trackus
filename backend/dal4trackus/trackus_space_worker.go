package dal4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

type TrackusSpaceWorkerParams = dal4spaceus.ModuleSpaceWorkerParams[*dbo4trackus.TrackusSpaceDbo]

// seam vars for testing
var (
	runReadonlyModuleSpaceWorker    = dal4spaceus.RunReadonlyModuleSpaceWorker[*dbo4trackus.TrackusSpaceDbo]
	runModuleSpaceWorkerWithUserCtx = dal4spaceus.RunModuleSpaceWorkerWithUserCtx[*dbo4trackus.TrackusSpaceDbo]
)

func NewTrackusSpaceWorkerParams(userCtx facade.UserContext, spaceID coretypes.SpaceID) *TrackusSpaceWorkerParams {
	spaceWorkerParams := dal4spaceus.NewSpaceWorkerParams(userCtx, spaceID)
	return dal4spaceus.NewSpaceModuleWorkerParams(const4trackus.ExtensionID, spaceWorkerParams, new(dbo4trackus.TrackusSpaceDbo))
}

func RunReadonlyTrackusSpaceWorker(
	ctx context.Context,
	userCtx facade.UserContext,
	request dto4spaceus.SpaceRequest,
	worker func(ctx context.Context, tx dal.ReadTransaction, params *TrackusSpaceWorkerParams) (err error),
) error {
	return runReadonlyModuleSpaceWorker(ctx, userCtx, request, const4trackus.ExtensionID, new(dbo4trackus.TrackusSpaceDbo), worker)
}

type TrackusModuleWorker = func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *TrackusSpaceWorkerParams) (err error)

func RunTrackusSpaceWorker(
	ctx facade.ContextWithUser,
	request dto4spaceus.SpaceRequest,
	worker TrackusModuleWorker,
) (err error) {
	err = runModuleSpaceWorkerWithUserCtx(ctx, request.SpaceID, const4trackus.ExtensionID, new(dbo4trackus.TrackusSpaceDbo), worker)
	if err != nil {
		return fmt.Errorf("failed in RunModuleSpaceWorkerWithUserCtx(): %w", err)
	}
	return err
}

func RunTrackusSpaceWorkerTx(
	ctx facade.ContextWithUser,
	tx dal.ReadwriteTransaction,
	spaceID coretypes.SpaceID,
	worker TrackusModuleWorker,
) error {
	return dal4spaceus.RunModuleSpaceWorkerTx(ctx, tx, spaceID, const4trackus.ExtensionID, new(dbo4trackus.TrackusSpaceDbo), worker)
}

func RunTrackusSpaceWorkerNoUpdate(
	ctx facade.ContextWithUser,
	tx dal.ReadwriteTransaction,
	spaceID coretypes.SpaceID,
	worker TrackusModuleWorker,
) error {
	return dal4spaceus.RunModuleSpaceWorkerNoUpdates(ctx, tx, spaceID, const4trackus.ExtensionID, new(dbo4trackus.TrackusSpaceDbo), worker)
}
