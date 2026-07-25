package facade4trackus

import (
	"context"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/recordset"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

const pointTestSpaceID coretypes.SpaceID = "space1"

func makeAddEntryReq(trackerID string, trackByKind dbo4trackus.TrackBy, trackByID string) AddEntryRequest {
	return AddEntryRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: pointTestSpaceID},
			TrackerID:    trackerID,
		},
		TrackByKind: trackByKind,
		TrackByID:   trackByID,
		TrackerPointBrief: dbo4trackus.TrackerPointBrief{
			IntValue:  5,
			TimeStamp: time.Now(),
		},
	}
}

type contactGetTx struct {
	contactID string
}

func (c contactGetTx) ID() string                      { return "contact-get-tx" }
func (c contactGetTx) Options() dal.TransactionOptions { return nil }
func (c contactGetTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (c contactGetTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (c contactGetTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (c contactGetTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (c contactGetTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (c contactGetTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (c contactGetTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (c contactGetTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (c contactGetTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (c contactGetTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (c contactGetTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (c contactGetTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (c contactGetTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, nil
}
func (c contactGetTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, nil
}

func TestAddTrackerPointTx(t *testing.T) {
	ctx := context.Background()

	t.Run("get_records_error", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, false)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, "spaceid1")
		_, err := addTrackerPointTx(ctx, req, errGetMultiTx{err: errTest}, params)
		if err == nil {
			t.Error("expected error from GetMulti")
		}
	})

	t.Run("tracker_not_found_standard_id_auto_creates", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		trackerDbo := &dbo4trackus.TrackerDbo{}
		params := buildTrackerWorkerParams(pointTestSpaceID, const4trackus.PushUpsTrackerID, spaceModuleDbo, true, trackerDbo, false)
		req := makeAddEntryReq(const4trackus.PushUpsTrackerID, dbo4trackus.TrackByContact, "contact1")
		_, err := addTrackerPointTx(ctx, req, contactGetTx{contactID: "contact1"}, params)
		if err != nil {
			t.Fatalf("unexpected error for standard tracker auto-create: %v", err)
		}
	})

	// Materialising a standard tracker must produce a COMPLETE record, not just
	// its TrackerBase. TrackerDbo embeds WithTrackerEntryBriefs and its Validate
	// requires valueType and status, so copying TrackerBase alone persisted a
	// record that its own Validate rejects — and that could not tell an int
	// measurement from a float when read back. The sibling
	// tracker_not_found_standard_id_auto_creates case only asserted "no error",
	// which is why this went unnoticed.
	t.Run("tracker_not_found_standard_id_materialises_a_valid_record", func(t *testing.T) {
		spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{}
		trackerDbo := &dbo4trackus.TrackerDbo{}
		params := buildTrackerWorkerParams(pointTestSpaceID, const4trackus.PushUpsTrackerID, spaceModuleDbo, true, trackerDbo, false)
		req := makeAddEntryReq(const4trackus.PushUpsTrackerID, dbo4trackus.TrackByContact, "contact1")
		if _, err := addTrackerPointTx(ctx, req, contactGetTx{contactID: "contact1"}, params); err != nil {
			t.Fatalf("unexpected error for standard tracker auto-create: %v", err)
		}
		if trackerDbo.ValueType == "" {
			t.Error("materialised tracker has no valueType: an int measurement cannot be distinguished from a float")
		}
		if trackerDbo.NumberKind == "" {
			t.Error("materialised tracker has no numberKind: a running total cannot be computed")
		}
		if trackerDbo.Status != dbo4trackus.TrackerStatusActive {
			t.Errorf("materialised tracker status = %q, want %q", trackerDbo.Status, dbo4trackus.TrackerStatusActive)
		}
		// The record must satisfy its own contract, which is the check that
		// would have caught the original defect regardless of which field it was.
		if err := trackerDbo.Validate(); err != nil {
			t.Errorf("materialised tracker fails its own Validate: %v", err)
		}
		// The space module's cached brief must agree with the record.
		brief := spaceModuleDbo.Trackers[const4trackus.PushUpsTrackerID]
		if brief == nil {
			t.Fatal("space module brief was not populated")
		}
		if brief.ValueType != trackerDbo.ValueType || brief.NumberKind != trackerDbo.NumberKind {
			t.Errorf("brief (%s/%s) disagrees with record (%s/%s)",
				brief.ValueType, brief.NumberKind, trackerDbo.ValueType, trackerDbo.NumberKind)
		}
	})

	t.Run("tracker_not_found_unknown_id_returns_error", func(t *testing.T) {
		trackerDbo := &dbo4trackus.TrackerDbo{}
		params := buildTrackerWorkerParams(pointTestSpaceID, "customtracker", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, false)
		req := makeAddEntryReq("customtracker", dbo4trackus.TrackBySpace, "spaceid1")
		_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
		if err == nil {
			t.Error("expected error for unknown non-standard tracker not found")
		}
	})

	t.Run("wrong_track_by_kind_returns_error", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, "spaceid1")
		_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
		if err == nil {
			t.Error("expected error when TrackByKind doesn't match tracker.TrackBy")
		}
	})

	t.Run("successful_add_for_space_tracker", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, string(pointTestSpaceID))
		_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("successful_add_for_contact_tracker", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "contact1")
		_, err := addTrackerPointTx(ctx, req, contactGetTx{contactID: "contact1"}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("float_value_with_int_value_converted", func(t *testing.T) {
		trackerDbo := makeValidTrackerDbo()
		trackerDbo.ValueType = dbo4trackus.ValueTypeFloat
		trackerDbo.NumberKind = dbo4trackus.NumberKindAbsolute
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, string(pointTestSpaceID))
		req.IntValue = 3
		req.FloatValue = 0
		_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("single_shared_to_enqueues_delay", func(t *testing.T) {
		orig := updateSubscribedTrackerDelayer
		t.Cleanup(func() { updateSubscribedTrackerDelayer = orig })
		fd := &fakeDelayer{id: "single"}
		updateSubscribedTrackerDelayer = fd

		trackerDbo := makeValidTrackerDbo()
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
		trackerDbo.SharedTo = coretypes.SharedToMap{
			"space:space1": {
				"targetspace": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
			},
		}
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, string(pointTestSpaceID))
		_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if fd.calls != 1 {
			t.Errorf("expected 1 enqueue call, got %d", fd.calls)
		}
	})

	t.Run("multiple_shared_to_enqueues_multi_delay", func(t *testing.T) {
		orig := updateSubscribedTrackersDelayer
		t.Cleanup(func() { updateSubscribedTrackersDelayer = orig })
		fd := &fakeDelayer{id: "multi"}
		updateSubscribedTrackersDelayer = fd

		trackerDbo := makeValidTrackerDbo()
		trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
		trackerDbo.SharedTo = coretypes.SharedToMap{
			"space:space1": {
				"targetspace1": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
				"targetspace2": {ByUserID: "user2", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
			},
		}
		params := buildTrackerWorkerParams(pointTestSpaceID, "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
		req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, string(pointTestSpaceID))
		_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if fd.calls != 1 {
			t.Errorf("expected 1 multi-enqueue call, got %d", fd.calls)
		}
	})
}
