package dal4trackus

import (
	"context"
	"errors"
	"testing"

	"github.com/dal-go/dalgo/mocks/mock_dal"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"go.uber.org/mock/gomock"
)

const (
	testSpaceID    coretypes.SpaceID = "space1"
	testTrackerID  string            = "mytracker"
	testChunkID    string            = "chunk1"
	testStdTracker string            = "_push_ups"
)

// ---- NewChunkKey ----

func TestNewChunkKey(t *testing.T) {
	key := NewChunkKey(testSpaceID, testTrackerID, testChunkID)
	require.NotNil(t, key)
	assert.Equal(t, testChunkID, key.ID.(string))
}

// ---- NewChunkEntry ----

func TestNewChunkEntry(t *testing.T) {
	entry := NewChunkEntry(testSpaceID, testTrackerID, testChunkID)
	require.NotNil(t, entry.Key)
	require.NotNil(t, entry.Data)
	assert.Equal(t, testTrackerID, entry.ID)
}

// ---- NewChunkEntryWithData ----

func TestNewChunkEntryWithData(t *testing.T) {
	data := &dbo4trackus.ChunkDbo{}
	entry := NewChunkEntryWithData(testSpaceID, testTrackerID, testChunkID, data)
	assert.Equal(t, data, entry.Data)
	assert.Contains(t, entry.FullID, string(testSpaceID))
	assert.Contains(t, entry.FullID, testTrackerID)
	assert.Contains(t, entry.FullID, testChunkID)
}

// ---- TrackerEntry.Validate ----

func newValidTrackerDbo(title string) *dbo4trackus.TrackerDbo {
	data := &dbo4trackus.TrackerDbo{}
	data.Title = title
	data.Status = dbo4trackus.TrackerStatusActive
	data.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
	data.Categories = []dbo4trackus.TrackerCategory{"general"}
	data.ValueType = dbo4trackus.ValueTypeInt
	data.NumberKind = dbo4trackus.NumberKindSummable
	return data
}

func TestTrackerEntry_Validate(t *testing.T) {
	tests := []struct {
		name      string
		trackerID string
		title     string
		wantErr   bool
	}{
		{
			name:      "standard tracker no title",
			trackerID: testStdTracker,
			title:     "",
			wantErr:   false,
		},
		{
			name:      "non-standard tracker empty title",
			trackerID: "custom_tracker",
			title:     "",
			wantErr:   true,
		},
		{
			name:      "non-standard tracker with title",
			trackerID: "custom_tracker",
			title:     "My Tracker",
			wantErr:   false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			data := newValidTrackerDbo(tt.title)
			entry := NewTrackerEntryWithData(testSpaceID, tt.trackerID, data)
			err := TrackerEntry(entry).Validate()
			if tt.wantErr {
				assert.Error(t, err)
			} else {
				assert.NoError(t, err)
			}
		})
	}
}

// ---- NewTrackerKey ----

func TestNewTrackerKey(t *testing.T) {
	t.Run("empty trackerID returns incomplete key", func(t *testing.T) {
		key := NewTrackerKey(testSpaceID, "")
		require.NotNil(t, key)
	})
	t.Run("non-empty trackerID returns full key", func(t *testing.T) {
		key := NewTrackerKey(testSpaceID, testTrackerID)
		require.NotNil(t, key)
		assert.Equal(t, testTrackerID, key.ID.(string))
	})
}

// ---- NewTrackerEntry ----

func TestNewTrackerEntry(t *testing.T) {
	entry := NewTrackerEntry(testSpaceID, testTrackerID)
	require.NotNil(t, entry.Data)
	require.NotNil(t, entry.Key)
	assert.Equal(t, testTrackerID, entry.ID)
}

// ---- NewTrackerEntryWithData ----

func TestNewTrackerEntryWithData(t *testing.T) {
	t.Run("with trackerID", func(t *testing.T) {
		data := &dbo4trackus.TrackerDbo{}
		entry := NewTrackerEntryWithData(testSpaceID, testTrackerID, data)
		assert.Equal(t, testTrackerID, entry.ID)
		assert.NotEmpty(t, entry.FullID)
	})
	t.Run("empty trackerID", func(t *testing.T) {
		data := &dbo4trackus.TrackerDbo{}
		entry := NewTrackerEntryWithData(testSpaceID, "", data)
		assert.Empty(t, entry.ID)
		assert.Empty(t, entry.FullID)
	})
}

// ---- NewTrackusSpaceEntry ----

func TestNewTrackusSpaceEntry(t *testing.T) {
	entry := NewTrackusSpaceEntry(testSpaceID)
	require.NotNil(t, entry.Data)
	require.NotNil(t, entry.Key)
}

// ---- NewTrackusSpaceEntryWithData ----

func TestNewTrackusSpaceEntryWithData(t *testing.T) {
	data := &dbo4trackus.TrackusSpaceDbo{}
	entry := NewTrackusSpaceEntryWithData(testSpaceID, data)
	assert.Equal(t, data, entry.Data)
}

// ---- NewTrackusSpaceWorkerParams ----

func TestNewTrackusSpaceWorkerParams(t *testing.T) {
	userCtx := facade.NewUserContext("user1")
	params := NewTrackusSpaceWorkerParams(userCtx, testSpaceID)
	require.NotNil(t, params)
}

// ---- TrackerWorkerParams.GetRecords ----

func TestTrackerWorkerParams_GetRecords(t *testing.T) {
	ctrl := gomock.NewController(t)
	defer ctrl.Finish()

	userCtx := facade.NewUserContext("user1")
	spaceParams := NewTrackusSpaceWorkerParams(userCtx, testSpaceID)
	trackerParams := NewTrackerWorkerParams(spaceParams, testTrackerID)

	tx := mock_dal.NewMockReadwriteTransaction(ctrl)
	dbErr := errors.New("db error")
	tx.EXPECT().GetMulti(gomock.Any(), gomock.Any()).Return(dbErr)

	ctx := context.Background()
	err := trackerParams.GetRecords(ctx, tx)
	assert.Error(t, err)
}

// ---- NewTrackerWorkerParams ----

func TestNewTrackerWorkerParams(t *testing.T) {
	userCtx := facade.NewUserContext("user1")
	spaceParams := NewTrackusSpaceWorkerParams(userCtx, testSpaceID)
	params := NewTrackerWorkerParams(spaceParams, testTrackerID)
	require.NotNil(t, params)
	assert.Equal(t, testTrackerID, params.Tracker.ID)
}

// ---- applyTrackerUpdates ----

func TestApplyTrackerUpdates(t *testing.T) {
	ctrl := gomock.NewController(t)
	defer ctrl.Finish()

	ctx := context.Background()

	newParams := func() *TrackerWorkerParams {
		userCtx := facade.NewUserContext("user1")
		spaceParams := NewTrackusSpaceWorkerParams(userCtx, testSpaceID)
		return NewTrackerWorkerParams(spaceParams, testTrackerID)
	}

	t.Run("not changed, no updates", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		err := applyTrackerUpdates(ctx, tx, params)
		assert.NoError(t, err)
	})

	t.Run("not changed, has updates → error", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		params.TrackerUpdates = []update.Update{update.ByFieldName("title", "v")}
		err := applyTrackerUpdates(ctx, tx, params)
		assert.Error(t, err)
	})

	t.Run("changed, not exists → insert", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		// Mark as retrieved (not found) so Exists() works without panic
		params.Tracker.Record.SetError(record.ErrRecordNotFound)
		params.Tracker.Record.MarkAsChanged()
		tx.EXPECT().Insert(gomock.Any(), gomock.Any()).Return(nil)
		err := applyTrackerUpdates(ctx, tx, params)
		assert.NoError(t, err)
	})

	t.Run("changed, not exists → insert error", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		params.Tracker.Record.SetError(record.ErrRecordNotFound)
		params.Tracker.Record.MarkAsChanged()
		tx.EXPECT().Insert(gomock.Any(), gomock.Any()).Return(errors.New("insert error"))
		err := applyTrackerUpdates(ctx, tx, params)
		assert.Error(t, err)
	})

	t.Run("changed, exists, has updates → tx.Update success", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		params.Tracker.Record.SetError(nil)
		params.Tracker.Record.MarkAsChanged()
		params.TrackerUpdates = []update.Update{update.ByFieldName("title", "v")}
		tx.EXPECT().Update(gomock.Any(), gomock.Any(), gomock.Any()).Return(nil)
		err := applyTrackerUpdates(ctx, tx, params)
		assert.NoError(t, err)
	})

	t.Run("changed, exists, has updates → tx.Update error", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		params.Tracker.Record.SetError(nil)
		params.Tracker.Record.MarkAsChanged()
		params.TrackerUpdates = []update.Update{update.ByFieldName("title", "v")}
		tx.EXPECT().Update(gomock.Any(), gomock.Any(), gomock.Any()).Return(errors.New("update error"))
		err := applyTrackerUpdates(ctx, tx, params)
		assert.Error(t, err)
	})

	t.Run("changed, exists, no updates → tx.Set success (warning path)", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		params.Tracker.Record.SetError(nil)
		params.Tracker.Record.MarkAsChanged()
		tx.EXPECT().Set(gomock.Any(), gomock.Any()).Return(nil)
		err := applyTrackerUpdates(ctx, tx, params)
		assert.NoError(t, err)
	})

	t.Run("changed, exists, no updates → tx.Set error (warning path)", func(t *testing.T) {
		tx := mock_dal.NewMockReadwriteTransaction(ctrl)
		params := newParams()
		params.Tracker.Record.SetError(nil)
		params.Tracker.Record.MarkAsChanged()
		tx.EXPECT().Set(gomock.Any(), gomock.Any()).Return(errors.New("set error"))
		err := applyTrackerUpdates(ctx, tx, params)
		assert.Error(t, err)
	})
}
