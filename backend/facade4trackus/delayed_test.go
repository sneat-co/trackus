package facade4trackus

import (
	"context"
	"errors"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/recordset"
	dalrecord "github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/strongo/delaying"
)

// fakeDelayer implements delaying.Delayer for testing.
type fakeDelayer struct {
	id         string
	enqueueErr error
	calls      int
}

func (f *fakeDelayer) ID() string          { return f.id }
func (f *fakeDelayer) Implementation() any { return f }
func (f *fakeDelayer) EnqueueWork(_ context.Context, _ delaying.Params, _ ...any) error {
	f.calls++
	return f.enqueueErr
}
func (f *fakeDelayer) EnqueueWorkMulti(_ context.Context, _ delaying.Params, _ ...[]any) error {
	f.calls++
	return f.enqueueErr
}

func TestInitDelaying(t *testing.T) {
	origSingle := updateSubscribedTrackerDelayer
	origMulti := updateSubscribedTrackersDelayer
	t.Cleanup(func() {
		updateSubscribedTrackerDelayer = origSingle
		updateSubscribedTrackersDelayer = origMulti
	})

	d1 := &fakeDelayer{id: "d1"}
	d2 := &fakeDelayer{id: "d2"}
	calls := 0
	mustRegister := func(_ string, _ any) delaying.Delayer {
		calls++
		if calls == 1 {
			return d1
		}
		return d2
	}

	InitDelaying(mustRegister)

	if updateSubscribedTrackerDelayer == nil {
		t.Error("updateSubscribedTrackerDelayer should be set after InitDelaying")
	}
	if updateSubscribedTrackersDelayer == nil {
		t.Error("updateSubscribedTrackersDelayer should be set after InitDelaying")
	}
}

func TestDelayUpdateSubscribedTrackers(t *testing.T) {
	orig := updateSubscribedTrackersDelayer
	t.Cleanup(func() { updateSubscribedTrackersDelayer = orig })

	fd := &fakeDelayer{id: "multi"}
	updateSubscribedTrackersDelayer = fd

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "src",
		TargetSpaceID: "*",
		TrackerID:     "t1",
	}
	err := delayUpdateSubscribedTrackers(context.Background(), args)
	if err != nil {
		t.Errorf("delayUpdateSubscribedTrackers() unexpected error: %v", err)
	}
	if fd.calls != 1 {
		t.Errorf("expected 1 call to EnqueueWork, got %d", fd.calls)
	}
}

func TestDelayUpdateSubscribedTracker(t *testing.T) {
	orig := updateSubscribedTrackerDelayer
	t.Cleanup(func() { updateSubscribedTrackerDelayer = orig })

	fd := &fakeDelayer{id: "single"}
	updateSubscribedTrackerDelayer = fd

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "src",
		TargetSpaceID: "tgt",
		TrackerID:     "t1",
	}
	err := delayUpdateSubscribedTracker(context.Background(), args)
	if err != nil {
		t.Errorf("delayUpdateSubscribedTracker() unexpected error: %v", err)
	}
	if fd.calls != 1 {
		t.Errorf("expected 1 call to EnqueueWork, got %d", fd.calls)
	}
}

func TestDelayUpdateSubscribedTrackers_EnqueueError(t *testing.T) {
	orig := updateSubscribedTrackersDelayer
	t.Cleanup(func() { updateSubscribedTrackersDelayer = orig })

	updateSubscribedTrackersDelayer = &fakeDelayer{id: "multi", enqueueErr: errors.New("enqueue failed")}

	err := delayUpdateSubscribedTrackers(context.Background(), updateSubscribedTrackerArgs{})
	if err == nil {
		t.Error("expected error from delayUpdateSubscribedTrackers")
	}
}

func TestDelayUpdateSubscribedTracker_EnqueueError(t *testing.T) {
	orig := updateSubscribedTrackerDelayer
	t.Cleanup(func() { updateSubscribedTrackerDelayer = orig })

	updateSubscribedTrackerDelayer = &fakeDelayer{id: "single", enqueueErr: errors.New("enqueue failed")}

	err := delayUpdateSubscribedTracker(context.Background(), updateSubscribedTrackerArgs{})
	if err == nil {
		t.Error("expected error from delayUpdateSubscribedTracker")
	}
}

// buildSpaceItemWorkerParams builds a SpaceItemWorkerParams for delayedUpdateSubscribedTrackerTx tests.
// UserCtx is nil so GetRecords skips the user-ID / membership check — but the
// space record itself is still always fetched and validated regardless of
// UserCtx, hence newValidTestSpaceEntry rather than a bare NewSpaceEntry; see
// that helper's doc comment.
func buildSpaceItemWorkerParams(spaceID coretypes.SpaceID, trackerDbo *dbo4trackus.TrackerDbo, trackerExists bool) *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo] {
	spaceWorkerParams := &dal4spaceus.SpaceWorkerParams{
		UserCtx: nil,
		Space:   newValidTestSpaceEntry(spaceID),
		Started: time.Now(),
	}
	moduleParams := dal4spaceus.NewSpaceModuleWorkerParams(const4trackus.ExtensionID, spaceWorkerParams, new(dbo4trackus.TrackusSpaceDbo))

	trackerKey := dal4trackus.NewTrackerKey(spaceID, "tracker1")
	spaceItem := dalrecord.NewDataWithID("tracker1", trackerKey, trackerDbo)
	if trackerExists {
		spaceItem.Record.SetError(nil)
	} else {
		spaceItem.Record.SetError(dalrecord.ErrRecordNotFound)
	}

	return &dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]{
		ModuleSpaceWorkerParams: moduleParams,
		SpaceItem:               spaceItem,
	}
}

// minimalTx is a minimal ReadwriteTransaction for direct tx-function calls.
// Get always returns not-found; all writes are no-ops.
type minimalTx struct{}

func (minimalTx) ID() string                      { return "minimal-tx" }
func (minimalTx) Options() dal.TransactionOptions { return nil }
func (minimalTx) Get(_ context.Context, r dalrecord.Record) error {
	r.SetError(dalrecord.ErrRecordNotFound)
	return dalrecord.ErrRecordNotFound
}
func (minimalTx) GetMulti(_ context.Context, records []dalrecord.Record) error {
	for _, r := range records {
		// A fresh record (SetError never called) panics on Exists().
		// A pre-loaded existing record returns true from Exists() without panicking.
		// A pre-loaded not-found record returns false from Exists() without panicking.
		// We use recover to detect fresh records and mark them as not-found.
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					// Panicked on Exists() => record is fresh, mark as not-found.
					r.SetError(dalrecord.ErrRecordNotFound)
				}
			}()
			if r.Exists() {
				// Already pre-loaded as existing, preserve it.
				return
			}
			// Pre-loaded as not-found — preserve that state (don't overwrite).
		}()
	}
	return nil
}
func (minimalTx) Insert(_ context.Context, r dalrecord.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (minimalTx) InsertMulti(_ context.Context, _ []dalrecord.Record, _ ...dal.InsertOption) error {
	return nil
}
func (minimalTx) Set(_ context.Context, _ dalrecord.Record) error        { return nil }
func (minimalTx) SetMulti(_ context.Context, _ []dalrecord.Record) error { return nil }
func (minimalTx) Update(_ context.Context, _ *dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (minimalTx) UpdateRecord(_ context.Context, _ dalrecord.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (minimalTx) UpdateMulti(_ context.Context, _ []*dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (minimalTx) Delete(_ context.Context, _ *dalrecord.Key) error         { return nil }
func (minimalTx) DeleteMulti(_ context.Context, _ []*dalrecord.Key) error  { return nil }
func (minimalTx) Exists(_ context.Context, _ *dalrecord.Key) (bool, error) { return false, nil }
func (minimalTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (minimalTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

func TestCleanupTargetTracker(t *testing.T) {
	trackerDbo := &dbo4trackus.TrackerDbo{}
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {"123": {IntValue: 5, TimeStamp: time.Now()}},
	}
	params := buildSpaceItemWorkerParams("space1", trackerDbo, true)

	cleanupTargetTracker(params)

	if trackerDbo.Entries != nil {
		t.Errorf("expected Entries to be nil after cleanup, got %v", trackerDbo.Entries)
	}
	if len(params.SpaceItemUpdates) == 0 {
		t.Error("expected SpaceItemUpdates to be non-empty after cleanup")
	}
}

func TestAddNewerEntriesFromSourceToTargetTracker_NoSourceEntries(t *testing.T) {
	// addNewerEntriesFromSourceToTargetTracker creates a local source tracker via
	// dal4trackus.NewTrackerEntry; its Entries are nil → function returns immediately.
	targetDbo := &dbo4trackus.TrackerDbo{}
	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, false)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now().Add(-time.Hour),
	}
	err := addNewerEntriesFromSourceToTargetTracker(args, params)
	if err != nil {
		t.Errorf("unexpected error: %v", err)
	}
}

func TestDelayedUpdateSubscribedTrackerTx_SourceNotFound_TargetNotFound(t *testing.T) {
	targetDbo := &dbo4trackus.TrackerDbo{}
	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, false)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	}

	err := delayedUpdateSubscribedTrackerTx(context.Background(), minimalTx{}, params, args)
	if err != nil {
		t.Errorf("unexpected error when both src and tgt missing: %v", err)
	}
}

func TestDelayedUpdateSubscribedTrackerTx_SourceNotFound_TargetExists(t *testing.T) {
	targetDbo := &dbo4trackus.TrackerDbo{}
	targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {"ts1": {IntValue: 1, TimeStamp: time.Now()}},
	}
	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	}

	err := delayedUpdateSubscribedTrackerTx(context.Background(), minimalTx{}, params, args)
	if err != nil {
		t.Errorf("unexpected error: %v", err)
	}
	if targetDbo.Entries != nil {
		t.Error("expected Entries to be nil after cleanup")
	}
}

func TestGetTracker_DBError(t *testing.T) {
	testContext := context.Background()
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})

	_, err := GetTracker(func() context.Context {
		return testContext
	}(), "space1", "tracker1")
	if err == nil {
		t.Error("expected error from GetTracker when DB fails")
	}
}

func TestGetTrackusSpace_DBError(t *testing.T) {
	testContext := context.Background()
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})

	_, err := GetTrackusSpace(func() context.Context {
		return testContext
	}(), "space1")
	if err == nil {
		t.Error("expected error from GetTrackusSpace when DB fails")
	}
}

func TestGetTracker_NotFound(t *testing.T) {
	testContext := context.Background()
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return sneatcoretesting.NewInMemoryTestDB(), nil
	})

	_, err := GetTracker(func() context.Context {
		return testContext
	}(), "space1", "tracker1")
	if err == nil {
		t.Error("expected not-found error from GetTracker with empty DB")
	}
}

func TestGetTrackusSpace_NotFound(t *testing.T) {
	testContext := context.Background()
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return sneatcoretesting.NewInMemoryTestDB(), nil
	})

	_, err := GetTrackusSpace(func() context.Context {
		return testContext
	}(), "space1")
	if err == nil {
		t.Error("expected not-found error from GetTrackusSpace with empty DB")
	}
}

func TestDelayedUpdateSubscribedTrackers_GetTrackerError(t *testing.T) {
	testContext := context.Background()
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})

	err := delayedUpdateSubscribedTrackers(func() context.Context {
		return testContext
	}(), updateSubscribedTrackerArgs{
		SourceSpaceID: "src",
		TrackerID:     "t1",
		EntityRef:     "contact:c1",
	})
	if err == nil {
		t.Error("expected error from delayedUpdateSubscribedTrackers")
	}
}

func TestDelayedUpdateSubscribedTrackers_NoSharedTo(t *testing.T) {
	testContext := context.Background()
	testContext = // memory DB returns not-found → GetTracker returns error
		facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
			return sneatcoretesting.NewInMemoryTestDB(), nil
		})

	err := delayedUpdateSubscribedTrackers(func() context.Context {
		return testContext
	}(), updateSubscribedTrackerArgs{
		SourceSpaceID: "src",
		TrackerID:     "t1",
		EntityRef:     "contact:c1",
	})
	// not-found is returned as an error by dalgo2memory
	if err == nil {
		t.Error("expected not-found error when tracker doesn't exist in memory DB")
	}
}

func TestNewSpaceEntry_ForTest(t *testing.T) {
	e := dbo4spaceus.NewSpaceEntry("space1")
	if e.ID != "space1" {
		t.Errorf("expected space ID space1, got %v", e.ID)
	}
}

// TestDelayedUpdateSubscribedTrackers_WithSharedTo covers lines 66-78 of
// delayedUpdateSubscribedTrackers by pre-seeding a tracker with SharedTo in an
// in-memory DB and verifying that delayUpdateSubscribedTracker is enqueued.
func TestDelayedUpdateSubscribedTrackers_WithSharedTo(t *testing.T) {
	testContext := context.Background()

	origDelayer := updateSubscribedTrackerDelayer
	t.Cleanup(func() {

		updateSubscribedTrackerDelayer = origDelayer
	})

	fd := &fakeDelayer{id: "single"}
	updateSubscribedTrackerDelayer = fd

	db := sneatcoretesting.NewInMemoryTestDB()
	tracker := dal4trackus.NewTrackerEntry("src", "tracker1")
	tracker.Data.Status = dbo4trackus.TrackerStatusActive
	tracker.Data.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
	tracker.Data.Categories = []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryTest}
	tracker.Data.ValueType = dbo4trackus.ValueTypeInt
	tracker.Data.NumberKind = dbo4trackus.NumberKindSummable
	tracker.Data.SharedTo = coretypes.SharedToMap{
		"contact:c1": {
			"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
		},
	}
	if err := db.RunReadwriteTransaction(func() context.Context {
		return testContext
	}(), func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, tracker.Record)
	}); err != nil {
		t.Fatalf("failed to pre-seed tracker: %v", err)
	}
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	err := delayedUpdateSubscribedTrackers(func() context.Context {
		return testContext
	}(), updateSubscribedTrackerArgs{
		SourceSpaceID: "src",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if fd.calls != 1 {
		t.Errorf("expected 1 enqueue call, got %d", fd.calls)
	}
}

// existsGetMultiTx marks all fresh records as existing (SetError(nil)) during GetMulti.
// This covers branches where sourceTracker.Record.Exists() is true in
// delayedUpdateSubscribedTrackerTx.
type existsGetMultiTx struct{}

func (existsGetMultiTx) ID() string                      { return "exists-get-multi-tx" }
func (existsGetMultiTx) Options() dal.TransactionOptions { return nil }
func (existsGetMultiTx) Get(_ context.Context, r dalrecord.Record) error {
	r.SetError(nil)
	return nil
}
func (existsGetMultiTx) GetMulti(_ context.Context, records []dalrecord.Record) error {
	for _, r := range records {
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					// Fresh record — mark as existing.
					r.SetError(nil)
				}
			}()
			if !r.Exists() {
				r.SetError(nil)
			}
		}()
	}
	return nil
}
func (existsGetMultiTx) Insert(_ context.Context, r dalrecord.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (existsGetMultiTx) InsertMulti(_ context.Context, _ []dalrecord.Record, _ ...dal.InsertOption) error {
	return nil
}
func (existsGetMultiTx) Set(_ context.Context, _ dalrecord.Record) error        { return nil }
func (existsGetMultiTx) SetMulti(_ context.Context, _ []dalrecord.Record) error { return nil }
func (existsGetMultiTx) Update(_ context.Context, _ *dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (existsGetMultiTx) UpdateRecord(_ context.Context, _ dalrecord.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (existsGetMultiTx) UpdateMulti(_ context.Context, _ []*dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (existsGetMultiTx) Delete(_ context.Context, _ *dalrecord.Key) error         { return nil }
func (existsGetMultiTx) DeleteMulti(_ context.Context, _ []*dalrecord.Key) error  { return nil }
func (existsGetMultiTx) Exists(_ context.Context, _ *dalrecord.Key) (bool, error) { return true, nil }
func (existsGetMultiTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (existsGetMultiTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestDelayedUpdateSubscribedTrackerTx_SourceExistsNilEntries_TargetExists covers the
// "source exists but has nil entries → cleanup target" branch (lines 128-135).
func TestDelayedUpdateSubscribedTrackerTx_SourceExistsNilEntries_TargetExists(t *testing.T) {
	targetDbo := &dbo4trackus.TrackerDbo{}
	targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {"ts1": {IntValue: 1, TimeStamp: time.Now()}},
	}
	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	}

	err := delayedUpdateSubscribedTrackerTx(context.Background(), existsGetMultiTx{}, params, args)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	// sourceTracker exists but has nil entries, target exists → cleanup expected
	if targetDbo.Entries != nil {
		t.Error("expected target entries to be cleaned up")
	}
}

// TestDelayedUpdateSubscribedTrackerTx_SourceExistsNilEntries_TargetNotExists covers the
// "both source and target logs" branch (line 134).
func TestDelayedUpdateSubscribedTrackerTx_SourceExistsNilEntries_TargetNotExists(t *testing.T) {
	params := buildSpaceItemWorkerParams("tgtspace", &dbo4trackus.TrackerDbo{}, false)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         time.Now(),
	}

	err := delayedUpdateSubscribedTrackerTx(context.Background(), existsGetMultiTx{}, params, args)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestDelayedUpdateSubscribedTrackerTx_SourceExistsWithEntries covers lines 138-142.
func TestDelayedUpdateSubscribedTrackerTx_SourceExistsWithEntries(t *testing.T) {
	orig := newTrackerEntryForSync
	t.Cleanup(func() { newTrackerEntryForSync = orig })

	since := time.Now().Add(-time.Hour)
	sourceDbo := makeValidTrackerDbo()
	sourceDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {
			"1000": {IntValue: 5, TimeStamp: time.Now()}, // newer than since
		},
	}
	newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
		entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
		*entry.Data = *sourceDbo
		entry.Record.SetError(nil)
		return entry
	}

	targetDbo := makeValidTrackerDbo()
	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         since,
	}

	// existsGetMultiTx marks sourceTracker as existing with non-nil entries (via seam override)
	err := delayedUpdateSubscribedTrackerTx(context.Background(), existsGetMultiTx{}, params, args)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}
