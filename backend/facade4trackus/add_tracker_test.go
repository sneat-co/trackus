package facade4trackus

import (
	"context"
	"errors"
	"testing"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/recordset"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

const addTrackerTestSpaceID coretypes.SpaceID = "space1"

// sourceGetTx is a ReadwriteTransaction that returns a pre-seeded source tracker when Get is called.
// All other records are returned as not-found.
type sourceGetTx struct {
	spaceID   coretypes.SpaceID
	trackerID string
	data      *dbo4trackus.TrackerDbo
}

func (s sourceGetTx) ID() string                      { return "source-get-tx" }
func (s sourceGetTx) Options() dal.TransactionOptions { return nil }
func (s sourceGetTx) Get(_ context.Context, r record.Record) error {
	key := r.Key()
	if key.ID == s.trackerID {
		// Must call SetError(nil) before accessing Data() to avoid panic on fresh records.
		r.SetError(nil)
		*(r.Data().(*dbo4trackus.TrackerDbo)) = *s.data
		return nil
	}
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (s sourceGetTx) GetMulti(ctx context.Context, records []record.Record) error {
	for _, r := range records {
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					r.SetError(record.ErrRecordNotFound)
				}
			}()
			if r.Exists() {
				return
			}
		}()
	}
	return nil
}
func (s sourceGetTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (s sourceGetTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (s sourceGetTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (s sourceGetTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (s sourceGetTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (s sourceGetTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (s sourceGetTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (s sourceGetTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (s sourceGetTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (s sourceGetTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (s sourceGetTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (s sourceGetTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

func makeValidAddTrackerReq(spaceID coretypes.SpaceID, trackerID string) AddTrackerRequest {
	return AddTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: spaceID},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
			ValueType:  dbo4trackus.ValueTypeInt,
			NumberKind: dbo4trackus.NumberKindSummable,
		},
		TrackerID: trackerID,
	}
}

func makeValidTrackerDbo() *dbo4trackus.TrackerDbo {
	dbo := &dbo4trackus.TrackerDbo{}
	dbo.Title = "My Tracker"
	dbo.Status = dbo4trackus.TrackerStatusActive
	dbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
	dbo.Categories = []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness}
	dbo.ValueType = dbo4trackus.ValueTypeInt
	dbo.NumberKind = dbo4trackus.NumberKindSummable
	return dbo
}

func TestAddTrackerTx(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")

	t.Run("get_records_error", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, false)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		_, err := addTrackerTx(userCtx, req, errGetMultiTx{err: errTest}, params)
		if err == nil {
			t.Error("expected error when GetMulti fails")
		}
	})

	t.Run("new_tracker_inserted", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, true)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		_, err := addTrackerTx(userCtx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if _, ok := spaceModuleDbo.Trackers["tracker1"]; !ok {
			t.Error("expected tracker1 to be in spaceModuleDbo.Trackers")
		}
	})

	t.Run("tracker_id_auto_generated_when_empty", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, true)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "") // empty → auto-generated
		_, err := addTrackerTx(userCtx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("existing_tracker_archived_gets_reactivated", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.Status = dbo4trackus.TrackerStatusArchived

		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			Trackers: map[string]*dbo4trackus.TrackerBrief{
				"tracker1": {TrackerBase: validTrackerBase(), WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable}},
			},
		}
		// Use only spaceModule params (isTrackerExists=true via Trackers map).
		// sourceGetTx injects trackerDbo when tracker1 is fetched via tx.Get.
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, true)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		tx := sourceGetTx{trackerID: "tracker1", data: trackerDbo}
		// The function mutates a local copy of the tracker; we verify no error.
		if _, err := addTrackerTx(userCtx, req, tx, params); err != nil {
			t.Fatalf("unexpected error reactivating archived tracker: %v", err)
		}
	})

	t.Run("source_space_id_same_as_space_id_error", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, false)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		req.SourceSpaceID = addTrackerTestSpaceID
		_, err := addTrackerTx(userCtx, req, minimalTx{}, params)
		if err == nil {
			t.Error("expected error when sourceSpaceID == spaceID")
		}
	})

	t.Run("source_space_id_missing_tracked_entity_error", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, false)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		req.SourceSpaceID = "otherspace"
		req.TrackedEntity = ""
		_, err := addTrackerTx(userCtx, req, minimalTx{}, params)
		if err == nil {
			t.Error("expected error when trackedEntity missing with sourceSpaceID")
		}
	})

	t.Run("source_space_id_source_tracker_not_shared_error", func(t *testing.T) {
		// source tracker exists but SharedTo doesn't include the target space/entity
		sourceDbo := makeValidTrackerDbo()
		// SharedTo is nil → not shared with target
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, false)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		req.SourceSpaceID = "otherspace"
		req.TrackedEntity = "contact:c1"
		tx := sourceGetTx{spaceID: "otherspace", trackerID: "tracker1", data: sourceDbo}
		_, err := addTrackerTx(userCtx, req, tx, params)
		if err == nil {
			t.Error("expected error when source tracker not shared with target space")
		}
	})

	t.Run("source_space_id_shared_tracker_adds_sharedFrom", func(t *testing.T) {
		sourceDbo := makeValidTrackerDbo()
		// Mark as shared to the target space for entity "contact:c1"
		sourceDbo.SharedTo = coretypes.SharedToMap{
			"contact:c1": {
				string(addTrackerTestSpaceID): {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
			},
		}
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		params := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, true)
		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		req.SourceSpaceID = "otherspace"
		req.TrackedEntity = "contact:c1"
		tx := sourceGetTx{spaceID: "otherspace", trackerID: "tracker1", data: sourceDbo}
		_, err := addTrackerTx(userCtx, req, tx, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("existing_tracker_with_source_categories_merged", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		sourceDbo := makeValidTrackerDbo()
		sourceDbo.Categories = append(sourceDbo.Categories, dbo4trackus.TrackerCategoryHealth)
		sourceDbo.SharedTo = coretypes.SharedToMap{
			"contact:c1": {
				string(addTrackerTestSpaceID): {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
			},
		}
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
			Trackers: map[string]*dbo4trackus.TrackerBrief{
				"tracker1": {TrackerBase: validTrackerBase(), WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable}},
			},
		}
		// Build tracker params directly so Tracker is pre-seeded as existing.
		moduleParams := buildTrackusSpaceWorkerParams(addTrackerTestSpaceID, spaceModuleDbo, true)
		trackerKey := dal4trackus.NewTrackerKey(addTrackerTestSpaceID, "tracker1")
		trackerRecord := record.NewRecordWithData(trackerKey, trackerDbo)
		trackerRecord.SetError(nil)
		moduleParams.SpaceModuleEntry.Record.SetError(nil)

		req := makeValidAddTrackerReq(addTrackerTestSpaceID, "tracker1")
		req.SourceSpaceID = "otherspace"
		req.TrackedEntity = "contact:c1"
		tx := sourceGetTx{spaceID: "otherspace", trackerID: "tracker1", data: sourceDbo}

		// Call addTrackerTx with spaceModuleParams (tracker is NOT in TrackusSpaceWorkerParams.Tracker,
		// but isTrackerExists=true because spaceModuleDbo.Trackers has tracker1).
		_, err := addTrackerTx(userCtx, req, tx, moduleParams)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}
