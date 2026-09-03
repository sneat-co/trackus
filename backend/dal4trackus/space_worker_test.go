package dal4trackus

import (
	"context"
	"errors"
	"testing"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/mocks/mock_dal"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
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

// expectSpaceRead teaches the transaction mock about the space-record read
// dal4spaceus.RunModuleSpaceWorkerTx performs before it runs the worker.
//
// That read is not incidental: RunModuleSpaceWorkerTx used to run the worker
// with NO membership check at all unless the worker itself happened to call
// params.GetRecords, so a worker that never read the space record ran fully
// unauthorized. It now loads the space record transactionally and applies the
// membership rule unconditionally, before the worker. This double therefore
// has to answer that read, and answer it with a space the caller belongs to.
func expectSpaceRead(tx *mock_dal.MockReadwriteTransaction, memberUserIDs ...string) {
	tx.EXPECT().GetMulti(gomock.Any(), gomock.Any()).DoAndReturn(
		func(_ context.Context, records []record.Record) error {
			for _, rec := range records {
				if rec.Key().Collection() != dbo4spaceus.SpacesCollection {
					continue
				}
				rec.SetError(nil)
				spaceDbo, ok := rec.Data().(*dbo4spaceus.SpaceDbo)
				if !ok {
					continue
				}
				spaceDbo.Type = coretypes.SpaceTypeFamily
				spaceDbo.Title = "Test space"
				spaceDbo.Status = dbmodels.StatusActive
				spaceDbo.UserIDs = memberUserIDs
			}
			return nil
		}).AnyTimes()
}

func TestRunTrackusSpaceWorkerTx(t *testing.T) {
	ctrl := gomock.NewController(t)
	defer ctrl.Finish()

	ctx := facade.NewContextWithUserID(context.Background(), "user1")
	tx := mock_dal.NewMockReadwriteTransaction(ctrl)
	expectSpaceRead(tx, "user1")

	var workerCalled bool
	err := RunTrackusSpaceWorkerTx(ctx, tx, testSpaceID,
		func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackusSpaceWorkerParams) error {
			workerCalled = true
			return nil
		})
	assert.NoError(t, err)
	assert.True(t, workerCalled)
}

// TestRunTrackusSpaceWorkerTx_rejectsNonMember pins the authorization the
// space-record read above exists for: a caller who is not a member of the
// space must be refused, and the worker must never run.
//
// Worth asserting here rather than trusting the upstream test: this is the
// behaviour that changed under our feet in the bump, and trackus routes its
// own tx workers through it.
func TestRunTrackusSpaceWorkerTx_rejectsNonMember(t *testing.T) {
	ctrl := gomock.NewController(t)
	defer ctrl.Finish()

	ctx := facade.NewContextWithUserID(context.Background(), "intruder")
	tx := mock_dal.NewMockReadwriteTransaction(ctrl)
	expectSpaceRead(tx, "user1")

	var workerCalled bool
	err := RunTrackusSpaceWorkerTx(ctx, tx, testSpaceID,
		func(_ facade.ContextWithUser, _ dal.ReadwriteTransaction, _ *TrackusSpaceWorkerParams) error {
			workerCalled = true
			return nil
		})
	assert.ErrorIs(t, err, facade.ErrUnauthorized)
	assert.False(t, workerCalled, "a non-member must not reach the worker")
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
