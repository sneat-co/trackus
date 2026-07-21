package dal4trackus

import (
	"context"
	"errors"
	"testing"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/mocks/mock_dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/stretchr/testify/assert"
	"go.uber.org/mock/gomock"
)

// ---- RunReadonlyTrackusSpaceWorker ----

func TestRunReadonlyTrackusSpaceWorker(t *testing.T) {
	orig := runReadonlyModuleSpaceWorker
	defer func() { runReadonlyModuleSpaceWorker = orig }()

	var gotWorkerCalled bool
	runReadonlyModuleSpaceWorker = func(
		_ context.Context,
		_ facade.UserContext,
		_ dto4spaceus.SpaceRequest,
		_ coretypes.ExtID,
		_ *dbo4trackus.TrackusSpaceDbo,
		worker func(ctx context.Context, tx dal.ReadTransaction, params *TrackusSpaceWorkerParams) (err error),
	) error {
		gotWorkerCalled = worker != nil
		return nil
	}

	userCtx := facade.NewUserContext("user1")
	req := dto4spaceus.SpaceRequest{SpaceID: testSpaceID}
	err := RunReadonlyTrackusSpaceWorker(context.Background(), userCtx, req,
		func(_ context.Context, _ dal.ReadTransaction, _ *TrackusSpaceWorkerParams) error { return nil })
	assert.NoError(t, err)
	assert.True(t, gotWorkerCalled)
}

// ---- RunTrackusSpaceWorker ----

func TestRunTrackusSpaceWorker(t *testing.T) {
	orig := runModuleSpaceWorkerWithUserCtx
	defer func() { runModuleSpaceWorkerWithUserCtx = orig }()

	req := dto4spaceus.SpaceRequest{SpaceID: testSpaceID}
	ctx := facade.NewContextWithUserID(context.Background(), "user1")

	t.Run("success", func(t *testing.T) {
		runModuleSpaceWorkerWithUserCtx = func(
			_ facade.ContextWithUser,
			_ coretypes.SpaceID,
			_ coretypes.ExtID,
			_ *dbo4trackus.TrackusSpaceDbo,
			_ TrackusModuleWorker,
		) error {
			return nil
		}
		err := RunTrackusSpaceWorker(ctx, req,
			func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackusSpaceWorkerParams) error {
				return nil
			})
		assert.NoError(t, err)
	})

	t.Run("error", func(t *testing.T) {
		runModuleSpaceWorkerWithUserCtx = func(
			_ facade.ContextWithUser,
			_ coretypes.SpaceID,
			_ coretypes.ExtID,
			_ *dbo4trackus.TrackusSpaceDbo,
			_ TrackusModuleWorker,
		) error {
			return errors.New("worker error")
		}
		err := RunTrackusSpaceWorker(ctx, req,
			func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackusSpaceWorkerParams) error {
				return nil
			})
		assert.Error(t, err)
	})
}

// ---- RunTrackusSpaceWorkerTx ----

func TestRunTrackusSpaceWorkerTx(t *testing.T) {
	ctrl := gomock.NewController(t)
	defer ctrl.Finish()

	ctx := facade.NewContextWithUserID(context.Background(), "user1")
	tx := mock_dal.NewMockReadwriteTransaction(ctrl)

	var workerCalled bool
	err := RunTrackusSpaceWorkerTx(ctx, tx, testSpaceID,
		func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackusSpaceWorkerParams) error {
			workerCalled = true
			return nil
		})
	assert.NoError(t, err)
	assert.True(t, workerCalled)
}

// ---- RunTrackusSpaceWorkerNoUpdate ----

func TestRunTrackusSpaceWorkerNoUpdate(t *testing.T) {
	ctrl := gomock.NewController(t)
	defer ctrl.Finish()

	ctx := facade.NewContextWithUserID(context.Background(), "user1")
	tx := mock_dal.NewMockReadwriteTransaction(ctrl)

	var workerCalled bool
	err := RunTrackusSpaceWorkerNoUpdate(ctx, tx, testSpaceID,
		func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackusSpaceWorkerParams) error {
			workerCalled = true
			return nil
		})
	assert.NoError(t, err)
	assert.True(t, workerCalled)
}

// ---- RunTrackerWorker ----

func TestRunTrackerWorker(t *testing.T) {
	orig := runModuleSpaceWorkerWithUserCtx
	defer func() { runModuleSpaceWorkerWithUserCtx = orig }()

	ctx := facade.NewContextWithUserID(context.Background(), "user1")
	req := dto4trackus.TrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: testSpaceID},
		TrackerID:    testTrackerID,
	}

	// Stub the seam to actually invoke the worker so RunTrackerWorker's
	// inner trackerWorker (NewTrackerWorkerParams + worker + applyTrackerUpdates) runs.
	runModuleSpaceWorkerWithUserCtx = func(
		c facade.ContextWithUser,
		_ coretypes.SpaceID,
		_ coretypes.ExtID,
		_ *dbo4trackus.TrackusSpaceDbo,
		worker TrackusModuleWorker,
	) error {
		spaceParams := NewTrackusSpaceWorkerParams(c.User(), testSpaceID)
		return worker(c, nil, spaceParams)
	}

	var innerCalled bool
	err := RunTrackerWorker(ctx, req,
		func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, params *TrackerWorkerParams) error {
			innerCalled = true
			assert.Equal(t, testTrackerID, params.Tracker.ID)
			return nil
		})
	assert.NoError(t, err)
	assert.True(t, innerCalled)

	t.Run("worker error", func(t *testing.T) {
		err := RunTrackerWorker(ctx, req,
			func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackerWorkerParams) error {
				return errors.New("inner error")
			})
		assert.Error(t, err)
	})

	t.Run("applyTrackerUpdates error", func(t *testing.T) {
		// Worker succeeds but leaves an inconsistent state (updates with no change),
		// so applyTrackerUpdates returns an error.
		err := RunTrackerWorker(ctx, req,
			func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, params *TrackerWorkerParams) error {
				params.TrackerUpdates = []update.Update{update.ByFieldName("title", "v")}
				return nil
			})
		assert.Error(t, err)
	})
}
