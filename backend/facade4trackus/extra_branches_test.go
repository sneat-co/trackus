package facade4trackus

// extra_branches_test.go covers branches missed by earlier tests.
// Uses the shared helpers from tx_helpers_test.go and delayed_test.go.

import (
	"context"
	"errors"
	"fmt"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/recordset"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

// errInsertTx is a ReadwriteTransaction whose Insert returns an error.
// Used to cover error branches after tx.Insert calls.
type errInsertTx struct {
	insertErr error
}

func (e errInsertTx) ID() string                      { return "err-insert-tx" }
func (e errInsertTx) Options() dal.TransactionOptions { return nil }
func (e errInsertTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (e errInsertTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (e errInsertTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	return e.insertErr
}
func (e errInsertTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errInsertTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (e errInsertTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (e errInsertTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errInsertTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errInsertTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errInsertTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (e errInsertTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (e errInsertTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (e errInsertTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errInsertTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// ---- archiveTrackerTx: standard tracker not in GetStandardTrackerBrief ----

// TestArchiveTrackerTx_StandardTrackerBriefIsNil covers line 45-48 in archive_tracker.go.
// const4trackus.TestIntTrackerID is in standardTrackerIDs but NOT in GetStandardTrackerBrief's switch,
// so GetStandardTrackerBrief returns nil → error branch at line 45-48 is hit.
func TestArchiveTrackerTx_StandardTrackerBriefIsNil(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	// Space module exists but does not have the tracker in active or archived maps.
	spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
		Trackers: map[string]*dbo4trackus.TrackerBrief{}, // empty — no brief for _test_int
	}
	trackerDbo := makeValidTrackerDbo()
	params := buildTrackerWorkerParams("space1", const4trackus.TestIntTrackerID, spaceModuleDbo, true, trackerDbo, true)
	err := archiveTrackerTx(userCtx, minimalTx{}, params)
	if err == nil {
		t.Error("expected error when GetStandardTrackerBrief returns nil for _test_int")
	}
}

// ---- shareTrackerTx: tracker validate error ----

// TestShareTrackerTx_TrackerValidateError covers lines 59-62 in share_tracker.go.
// An invalid tracker (empty status after GetRecords succeeds) causes Validate() to fail.
func TestShareTrackerTx_TrackerValidateError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	// Make a tracker with empty status so TrackerDbo.Validate() fails.
	invalidTrackerDbo := &dbo4trackus.TrackerDbo{
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "Test",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
		// Status is empty → Validate() will return an error
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, invalidTrackerDbo, true)
	req := ShareTrackerRequest{
		TrackerRequest: validTrackerRequest(),
		EntityRef:      "contact:c1",
		TargetSpaceID:  "targetspace",
	}
	_, err := shareTrackerTx(userCtx, req, minimalTx{}, params)
	if err == nil {
		t.Error("expected error when tracker data is invalid (empty status)")
	}
}

// ---- createTrackerTx: Insert errors ----

// TestCreateTrackerTx_InsertTrackerError covers line 72-74 in create_tracker.go.
func TestCreateTrackerTx_InsertTrackerError(t *testing.T) {
	const spaceID coretypes.SpaceID = "space1"
	userCtx := newTestUserCtx(context.Background(), "user1")
	validReq := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: spaceID},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	}
	params := buildTrackusSpaceWorkerParams(spaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
	tx := errInsertTx{insertErr: errors.New("insert tracker failed")}
	_, err := createTrackerTx(userCtx, validReq, tx, params)
	if err == nil {
		t.Error("expected error when tracker Insert fails")
	}
}

// TestCreateTrackerTx_InsertSpaceModuleError covers line 95-98 in create_tracker.go.
// Space module does not exist → tx.Insert for module record; Insert is made to fail after
// the tracker Insert succeeds (second Insert call).
type insertTrackThenFailTx struct {
	insertCount int
	failAfter   int // fail on this insert call number (1-based)
	insertErr   error
	insertedID  string
}

func (f *insertTrackThenFailTx) ID() string                      { return "insert-track-then-fail-tx" }
func (f *insertTrackThenFailTx) Options() dal.TransactionOptions { return nil }
func (f *insertTrackThenFailTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (f *insertTrackThenFailTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (f *insertTrackThenFailTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	f.insertCount++
	if f.insertCount >= f.failAfter {
		return f.insertErr
	}
	r.Key().ID = f.insertedID
	r.SetError(nil)
	return nil
}
func (f *insertTrackThenFailTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (f *insertTrackThenFailTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (f *insertTrackThenFailTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (f *insertTrackThenFailTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (f *insertTrackThenFailTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (f *insertTrackThenFailTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (f *insertTrackThenFailTx) Delete(_ context.Context, _ *record.Key) error        { return nil }
func (f *insertTrackThenFailTx) DeleteMulti(_ context.Context, _ []*record.Key) error { return nil }
func (f *insertTrackThenFailTx) Exists(_ context.Context, _ *record.Key) (bool, error) {
	return false, nil
}
func (f *insertTrackThenFailTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (f *insertTrackThenFailTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

func TestCreateTrackerTx_InsertSpaceModuleError(t *testing.T) {
	const spaceID coretypes.SpaceID = "space1"
	userCtx := newTestUserCtx(context.Background(), "user1")
	validReq := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: spaceID},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	}
	// Space module does NOT exist — createTrackerTx should try to Insert it after the tracker
	params := buildTrackusSpaceWorkerParams(spaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
	tx := &insertTrackThenFailTx{
		failAfter:  2, // second Insert (for space module record) fails
		insertErr:  errors.New("space module insert failed"),
		insertedID: "newtracker",
	}
	_, err := createTrackerTx(userCtx, validReq, tx, params)
	if err == nil {
		t.Error("expected error when space module Insert fails")
	}
}

// errFirstRecordTx sets a custom non-not-found error on the FIRST record in GetMulti,
// and marks all others as not-found. This covers the Record.Error() check at line 64.
type errFirstRecordTx struct {
	firstErr error
}

func (e errFirstRecordTx) ID() string                      { return "err-first-record-tx" }
func (e errFirstRecordTx) Options() dal.TransactionOptions { return nil }
func (e errFirstRecordTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (e errFirstRecordTx) GetMulti(_ context.Context, records []record.Record) error {
	for i, r := range records {
		if i == 0 {
			r.SetError(e.firstErr)
		} else {
			r.SetError(record.ErrRecordNotFound)
		}
	}
	return nil
}
func (e errFirstRecordTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (e errFirstRecordTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errFirstRecordTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (e errFirstRecordTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (e errFirstRecordTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errFirstRecordTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errFirstRecordTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errFirstRecordTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (e errFirstRecordTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (e errFirstRecordTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (e errFirstRecordTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errFirstRecordTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// ---- addTrackerPointTx: tracker record error ----

// TestAddTrackerPointTx_TrackerRecordError covers lines 64-66 in add_tracker_entry.go.
// Uses errFirstRecordTx to set a non-not-found error on the tracker record in GetMulti,
// which causes Record.Error() to return non-nil → early return at line 64-66.
func TestAddTrackerPointTx_TrackerRecordError(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, false)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "contact1")
	tx := errFirstRecordTx{firstErr: errors.New("tracker record internal error")}
	_, err := addTrackerPointTx(ctx, req, tx, params)
	if err == nil {
		t.Error("expected error when tracker record has a non-not-found error")
	}
}

// TestAddTrackerPointTx_ContactGetError covers lines 90-93 in add_tracker_entry.go.
// tx.Get for contactus space record returns a non-not-found error.
func TestAddTrackerPointTx_ContactGetError(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo() // TrackBy = [contact]
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "contact1")
	// errGetTx returns a hard error (not ErrRecordNotFound) from Get to trigger line 90-93.
	tx := errGetAllTx{err: errors.New("contactus fetch failed")}
	_, err := addTrackerPointTx(ctx, req, tx, params)
	if err == nil {
		t.Error("expected error when contactus space Get returns non-not-found error")
	}
}

// errGetAllTx is a ReadwriteTransaction whose Get returns an error for all records.
type errGetAllTx struct {
	err error
}

func (e errGetAllTx) ID() string                      { return "err-get-all-tx" }
func (e errGetAllTx) Options() dal.TransactionOptions { return nil }
func (e errGetAllTx) Get(_ context.Context, r record.Record) error {
	r.SetError(e.err)
	return e.err
}
func (e errGetAllTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (e errGetAllTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (e errGetAllTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errGetAllTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (e errGetAllTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (e errGetAllTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetAllTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetAllTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetAllTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (e errGetAllTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (e errGetAllTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (e errGetAllTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errGetAllTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// ---- addTrackerPointTx: user tracking by UserID ----

// TestAddTrackerPointTx_TrackByCurrentUser covers lines 94-99 in add_tracker_entry.go.
// When TrackByID matches the userID, user's contactID is looked up. If not found in contactus,
// the ErrUnauthorized branch is hit.
func TestAddTrackerPointTx_UserNotMemberOfSpace(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo() // TrackBy = [contact]
	// Set up params with a user ID that does not map to a contact.
	userCtx := newTestUserCtx(ctx, "user1")
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "user1") // TrackByID == userID

	// contactGetTx seeds a contactus space but WITHOUT user1 as a contact.
	tx := contactGetTx{contactID: "someone_else"}
	_, err := addTrackerPointTx(userCtx, req, tx, params)
	if err == nil {
		t.Error("expected ErrUnauthorized when user is not in space contactus")
	}
}

// TestAddTrackerPointTx_TrackByContactNotFound covers lines 102-104 in add_tracker_entry.go.
// TrackByID is set to a contact that doesn't exist in the contactus space.
func TestAddTrackerPointTx_TrackByContactNotFound(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo() // TrackBy = [contact]
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "nonexistent_contact")
	// contactGetTx seeds contactus with "contact1", not "nonexistent_contact"
	tx := contactGetTx{contactID: "contact1"}
	_, err := addTrackerPointTx(ctx, req, tx, params)
	if err == nil {
		t.Error("expected error when TrackByID contact is not found in contactus space")
	}
}

// TestAddTrackerPointTx_ValidateAfterFloatConversion covers line 133-135 in add_tracker_entry.go.
// This triggers the Validate() call after assigning response.Point.Brief.
// A zero-value TimeStamp with zero IntValue will fail TrackerPointBrief.Validate().
func TestAddTrackerPointTx_ValidateFails(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, "space1")
	req.TrackerPointBrief = dbo4trackus.TrackerPointBrief{
		IntValue:  0,
		TimeStamp: time.Time{}, // zero → Validate() should fail
	}
	_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
	if err == nil {
		t.Error("expected Validate error for zero-value TrackerPointBrief")
	}
}

// TestAddTrackerPointTx_RemoveEntriesOnTrim covers lines 115-119 in add_tracker_entry.go.
// This exercises the TrimEntriesToMaxCount path when there are more entries than the max.
func TestAddTrackerPointTx_RemoveEntriesOnTrim(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
	// Fill up entries to near the max so TrimEntriesToMaxCount removes some.
	entityRef := coretypes.EntityRef("space:space1")
	entries := make(map[string]dbo4trackus.TrackerPointBrief, maxNumberOfEntriesPerEntityInTracker)
	for i := 0; i < maxNumberOfEntriesPerEntityInTracker; i++ {
		entries[fmt.Sprintf("entry%d", i)] = dbo4trackus.TrackerPointBrief{
			IntValue:  i + 1,
			TimeStamp: time.Now().Add(time.Duration(i) * time.Second),
		}
	}
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		string(entityRef): entries,
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, "space1")
	_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
	if err != nil {
		t.Fatalf("unexpected error on trim: %v", err)
	}
}

// ---- deleteTrackerEntryTx: parse int branch ----

// TestDeleteTrackerEntryTx_ZeroTimestampUsesID covers lines 39-44 in delete_tracker_entry.go.
// An entry with zero TimeStamp causes the code to parse the ID as milliseconds.
// The current tests already cover this via delete_by_timestamp_from_id_when_timestamp_zero.
// This extra case ensures an invalid millisecond ID (non-parseable string) is also covered.
func TestDeleteTrackerEntryTx_NonNumericIDSkipped(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	ts := time.Date(2024, 1, 15, 10, 0, 0, 0, time.UTC)
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {
			"not_a_number":  {IntValue: 5, TimeStamp: time.Time{}}, // zero ts → parse "not_a_number"
			"1705312800000": {IntValue: 5, TimeStamp: ts},          // non-zero ts
		},
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeDeleteReq("tracker1", "contact:c1", "2024-01-15", nil)
	err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// ---- deleteTrackerEntryTx: delete for each entity ----

// TestDeleteTrackerEntryTx_DeleteAllEntitiesWithDate covers line 83-85 in delete_tracker_entry.go.
// EntityRef == "" && PointIDs is empty → loop over all entities and call deleteForEntity with
// request.Date set (so entries matching the date are deleted per entity).
func TestDeleteTrackerEntryTx_DeleteAllEntitiesWithDate(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeTrackerDboWithEntries()
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	// EntityRef="" & Date set → goes into else-if branch at line 81, then loops over all entities
	req := makeDeleteReq("tracker1", "", "2024-01-15", nil)
	err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestDeleteTrackerEntryTx_DeleteByPointIDsWithEntity covers line 87-89 in delete_tracker_entry.go.
// EntityRef is set AND PointIDs is non-empty → final else branch.
func TestDeleteTrackerEntryTx_DeleteByPointIDsWithEntity(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeTrackerDboWithEntries()
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeDeleteReq("tracker1", "contact:c1", "", []string{"1705312800000"})
	err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if _, ok := trackerDbo.Entries["contact:c1"]["1705312800000"]; ok {
		t.Error("expected entry 1705312800000 to be deleted")
	}
}

// ---- get_trackus_space.go: success path ----

// TestGetTrackusSpace_Success covers line 21 in get_trackus_space.go.
// Seeds a trackus space record in an in-memory DB.
func TestGetTrackusSpace_Success(t *testing.T) {
	testContext := context.Background()

	db := sneatcoretesting.NewInMemoryTestDB()

	// Seed a trackus space entry. TrackusSpaceDbo.Validate() requires at least
	// one of Trackers/ArchivedTrackers/RitualPulse to be populated (a module
	// record with none of the three never occurs via any production write
	// path — create_tracker.go always adds the new tracker to Trackers before
	// inserting, and SetRitualPulseMode always sets RitualPulse first), so an
	// empty Trackers map alone does not make a valid fixture here; a
	// zero-value RitualPulseConfig is the simplest thing that satisfies it.
	spaceEntry := dal4trackus.NewTrackusSpaceEntry("space1")
	spaceEntry.Data.RitualPulse = &dbo4trackus.RitualPulseConfig{}
	if err := db.RunReadwriteTransaction(func() context.Context {
		return testContext
	}(), func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, spaceEntry.Record)
	}); err != nil {
		t.Fatalf("failed to seed trackus space: %v", err)
	}
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	space, err := GetTrackusSpace(func() context.Context {
		return testContext
	}(), "space1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if space.ID != "trackus" {
		t.Errorf("expected module ID trackus, got %v", space.ID)
	}
}

// ---- get_tracker.go: success path ----

// TestGetTracker_Success covers line 21 in get_tracker.go.
func TestGetTracker_Success(t *testing.T) {
	testContext := context.Background()

	db := sneatcoretesting.NewInMemoryTestDB()
	trackerEntry := dal4trackus.NewTrackerEntry("space1", "tracker1")
	trackerEntry.Data.Title = "Test Tracker"
	trackerEntry.Data.Status = dbo4trackus.TrackerStatusActive
	trackerEntry.Data.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
	trackerEntry.Data.Categories = []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness}
	trackerEntry.Data.ValueType = dbo4trackus.ValueTypeInt
	trackerEntry.Data.NumberKind = dbo4trackus.NumberKindSummable
	if err := db.RunReadwriteTransaction(func() context.Context {
		return testContext
	}(), func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, trackerEntry.Record)
	}); err != nil {
		t.Fatalf("failed to seed tracker: %v", err)
	}
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	tracker, err := GetTracker(func() context.Context {
		return testContext
	}(), "space1", "tracker1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if tracker.ID != "tracker1" {
		t.Errorf("expected tracker ID tracker1, got %v", tracker.ID)
	}
}

// ---- Public function bodies via seam overrides ----
// These cover the closure bodies inside the public functions by injecting a fake worker
// that calls the Tx function directly with pre-built params, bypassing the DB runner.

// withFakeTrackusWorker overrides runTrackusSpaceWorker to call the PRODUCTION worker closure
// with pre-built params (no DB needed). This covers both the public function's closure body
// AND any inner Tx logic when the test calls the public function.
func withFakeTrackusWorker(t *testing.T, spaceID coretypes.SpaceID, spaceModuleDbo *dbo4trackus.TrackusSpaceDbo) {
	t.Helper()
	orig := runTrackusSpaceWorker
	t.Cleanup(func() { runTrackusSpaceWorker = orig })
	runTrackusSpaceWorker = func(ctx facade.ContextWithUser, _ dto4spaceus.SpaceRequest, worker dal4trackus.TrackusModuleWorker) error {
		params := buildTrackusSpaceWorkerParams(spaceID, spaceModuleDbo, true)
		return worker(ctx, minimalTx{}, params)
	}
}

// withFakeTrackerWorker overrides runTrackerWorker to call the PRODUCTION worker closure
// with pre-built params (no DB needed).
func withFakeTrackerWorker(t *testing.T, spaceID coretypes.SpaceID, trackerID string,
	trackerDbo *dbo4trackus.TrackerDbo, trackerExists bool,
) {
	t.Helper()
	orig := runTrackerWorker
	t.Cleanup(func() { runTrackerWorker = orig })
	runTrackerWorker = func(ctx facade.ContextWithUser, _ dto4trackus.TrackerRequest, worker dal4trackus.TrackerWorker) error {
		params := buildTrackerWorkerParams(spaceID, trackerID, &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, trackerExists)
		return worker(ctx, minimalTx{}, params)
	}
}

// TestAddTracker_PublicFunc_ValidRequest covers the public AddTracker function body (lines 58-66).
func TestAddTracker_PublicFunc_ValidRequest(t *testing.T) {
	withFakeTrackusWorker(t, "space1", &dbo4trackus.TrackusSpaceDbo{})
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := makeValidAddTrackerReq("space1", "tracker1")
	_, err := AddTracker(userCtx, req)
	if err != nil {
		t.Fatalf("AddTracker unexpected error: %v", err)
	}
}

// TestAddTracker_PublicFunc_WorkerError covers the error wrapping in AddTracker (line 63-65).
func TestAddTracker_PublicFunc_WorkerError(t *testing.T) {
	orig := runTrackusSpaceWorker
	t.Cleanup(func() { runTrackusSpaceWorker = orig })
	runTrackusSpaceWorker = func(_ facade.ContextWithUser, _ dto4spaceus.SpaceRequest, _ dal4trackus.TrackusModuleWorker) error {
		return errors.New("worker failed")
	}
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := makeValidAddTrackerReq("space1", "tracker1")
	_, err := AddTracker(userCtx, req)
	if err == nil {
		t.Error("expected error when worker fails")
	}
}

// TestCreateTracker_PublicFunc_ValidRequest covers the public CreateTracker function body (lines 48-56).
// Uses fixedIDInsertTx because createTrackerTx reads the key ID after Insert.
func TestCreateTracker_PublicFunc_ValidRequest(t *testing.T) {
	orig := runTrackusSpaceWorker
	t.Cleanup(func() { runTrackusSpaceWorker = orig })
	runTrackusSpaceWorker = func(ctx facade.ContextWithUser, _ dto4spaceus.SpaceRequest, worker dal4trackus.TrackusModuleWorker) error {
		params := buildTrackusSpaceWorkerParams("space1", &dbo4trackus.TrackusSpaceDbo{}, true)
		return worker(ctx, fixedIDInsertTx{id: "new-tracker-id"}, params)
	}
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	}
	_, err := CreateTracker(userCtx, req)
	if err != nil {
		t.Fatalf("CreateTracker unexpected error: %v", err)
	}
}

// TestCreateTracker_PublicFunc_WorkerError covers lines 53-55 in create_tracker.go.
func TestCreateTracker_PublicFunc_WorkerError(t *testing.T) {
	orig := runTrackusSpaceWorker
	t.Cleanup(func() { runTrackusSpaceWorker = orig })
	runTrackusSpaceWorker = func(_ facade.ContextWithUser, _ dto4spaceus.SpaceRequest, _ dal4trackus.TrackusModuleWorker) error {
		return errors.New("worker failed")
	}
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "My Tracker",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	}
	_, err := CreateTracker(userCtx, req)
	if err == nil {
		t.Error("expected error when worker fails")
	}
}

// TestArchiveTracker_PublicFunc covers the public ArchiveTracker function body (line 19).
func TestArchiveTracker_PublicFunc(t *testing.T) {
	trackerDbo := makeValidTrackerDbo()
	withFakeTrackerWorker(t, "space1", "tracker1", trackerDbo, true)
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := dto4trackus.TrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		TrackerID:    "tracker1",
	}
	err := ArchiveTracker(userCtx, req)
	if err != nil {
		t.Fatalf("ArchiveTracker unexpected error: %v", err)
	}
}

// TestShareTracker_PublicFunc covers the public ShareTracker function body (lines 44-49).
func TestShareTracker_PublicFunc(t *testing.T) {
	trackerDbo := makeValidTrackerDbo()
	withFakeTrackerWorker(t, "space1", "tracker1", trackerDbo, true)
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := ShareTrackerRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
			TrackerID:    "tracker1",
		},
		EntityRef:     "contact:c1",
		TargetSpaceID: "targetspace",
	}
	_, err := ShareTracker(userCtx, req)
	if err != nil {
		t.Fatalf("ShareTracker unexpected error: %v", err)
	}
}

// TestDeleteTrackerPoints_PublicFunc covers the public DeleteTrackerPoints function body (lines 24-28).
func TestDeleteTrackerPoints_PublicFunc(t *testing.T) {
	trackerDbo := makeTrackerDboWithEntries()
	withFakeTrackerWorker(t, "space1", "tracker1", trackerDbo, true)
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := dto4trackus.DeleteTrackerPointsRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
			TrackerID:    "tracker1",
		},
		EntityRef: "contact:c1",
	}
	err := DeleteTrackerPoints(userCtx, req)
	if err != nil {
		t.Fatalf("DeleteTrackerPoints unexpected error: %v", err)
	}
}

// NOTE: TestUnshareTracker_PublicFunc cannot be written.
// UnshareTracker calls runTrackerWorker whose worker closure calls unshareTrackerTx.
// unshareTrackerTx creates a local targetTracker record and passes it as an extra
// variadic arg to params.GetRecords — but TrackerWorkerParams.GetRecords drops all
// variadic args (production bug in dal4trackus/tracker_space_worker.go:21).
// This means targetTracker.Record never has SetError called, so targetTracker.Record.Exists()
// at unshare_tracker.go:59 always panics. Uncoverable without fixing the production bug.

// ---- Additional branch coverage ----

// TestAddTrackerPointTx_SingleSharedToDelayError covers line 155-157 in add_tracker_entry.go.
// When there is exactly 1 sharedTo target and delayUpdateSubscribedTracker returns an error.
func TestAddTrackerPointTx_SingleSharedToDelayError(t *testing.T) {
	orig := updateSubscribedTrackerDelayer
	t.Cleanup(func() { updateSubscribedTrackerDelayer = orig })
	updateSubscribedTrackerDelayer = &fakeDelayer{id: "single", enqueueErr: errors.New("enqueue fail")}

	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
	trackerDbo.SharedTo = coretypes.SharedToMap{
		"space:space1": {"targetspace": {ByUserID: "u1"}},
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, "space1")
	_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
	if err == nil {
		t.Error("expected error when single sharedTo delay fails")
	}
}

// TestAddTrackerPointTx_MultiSharedToDelayError covers line 166-168 in add_tracker_entry.go.
// When there are 2+ sharedTo targets and delayUpdateSubscribedTrackers returns an error.
func TestAddTrackerPointTx_MultiSharedToDelayError(t *testing.T) {
	orig := updateSubscribedTrackersDelayer
	t.Cleanup(func() { updateSubscribedTrackersDelayer = orig })
	updateSubscribedTrackersDelayer = &fakeDelayer{id: "multi", enqueueErr: errors.New("enqueue fail")}

	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
	trackerDbo.SharedTo = coretypes.SharedToMap{
		"space:space1": {
			"targetspace1": {ByUserID: "u1"},
			"targetspace2": {ByUserID: "u2"},
		},
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackBySpace, "space1")
	_, err := addTrackerPointTx(ctx, req, minimalTx{}, params)
	if err == nil {
		t.Error("expected error when multi sharedTo delay fails")
	}
}

// TestAddTrackerPointTx_UserIsContactResolved covers lines 94-101 in add_tracker_entry.go.
// When TrackByID == params.UserID() (both empty since UserCtx is nil → UserID()=""),
// the branch is entered and GetContactBriefByUserID("") finds the first contact with UserID="".
// contactGetTx seeds contactus with "contact1" whose UserID is "" (default), so it matches.
func TestAddTrackerPointTx_UserIsContactResolved(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo() // TrackBy=[contact]
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	// TrackByID == "" == params.UserID() (nil UserCtx → "") → enters the branch at line 94
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "")
	// contactGetTx: brief.UserID is "" (default), so GetContactBriefByUserID("") returns "contact1"
	tx := contactGetTx{contactID: "contact1"}
	_, err := addTrackerPointTx(ctx, req, tx, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestAddTrackerPointTx_UserIsContactNotMember2 covers lines 96-99 in add_tracker_entry.go.
// TrackByID == params.UserID() (both "") but no contact with UserID="" in contactus.
// contactGetTxWithUserID seeds contacts with UserID="user1" which doesn't match "".
func TestAddTrackerPointTx_UserIsContactNotMember2(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo() // TrackBy=[contact]
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeAddEntryReq("tracker1", dbo4trackus.TrackByContact, "")
	// contactGetTxWithUserID: brief.UserID="user1" != "" → GetContactBriefByUserID("") returns empty
	tx := contactGetTxWithUserID{contactID: "user1"}
	_, err := addTrackerPointTx(ctx, req, tx, params)
	if err == nil {
		t.Error("expected ErrUnauthorized when no contact matches userID")
	}
}

// contactGetTxWithUserID seeds contactus with a contact whose ID is the user ID.
type contactGetTxWithUserID struct{ contactID string }

func (c contactGetTxWithUserID) ID() string                      { return "contact-get-userid-tx" }
func (c contactGetTxWithUserID) Options() dal.TransactionOptions { return nil }
func (c contactGetTxWithUserID) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (c contactGetTxWithUserID) GetMulti(ctx context.Context, records []record.Record) error {
	return minimalTx{}.GetMulti(ctx, records)
}
func (c contactGetTxWithUserID) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (c contactGetTxWithUserID) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (c contactGetTxWithUserID) Set(_ context.Context, _ record.Record) error        { return nil }
func (c contactGetTxWithUserID) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (c contactGetTxWithUserID) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (c contactGetTxWithUserID) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (c contactGetTxWithUserID) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (c contactGetTxWithUserID) Delete(_ context.Context, _ *record.Key) error        { return nil }
func (c contactGetTxWithUserID) DeleteMulti(_ context.Context, _ []*record.Key) error { return nil }
func (c contactGetTxWithUserID) Exists(_ context.Context, _ *record.Key) (bool, error) {
	return false, nil
}
func (c contactGetTxWithUserID) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (c contactGetTxWithUserID) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// errSecondRecordTx sets a custom non-not-found error on the SECOND record in GetMulti.
// This covers archive_tracker.go:26-28 where SpaceModuleEntry.Record.Error() is checked.
type errSecondRecordTx struct {
	secondErr error
}

func (e errSecondRecordTx) ID() string                      { return "err-second-record-tx" }
func (e errSecondRecordTx) Options() dal.TransactionOptions { return nil }
func (e errSecondRecordTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (e errSecondRecordTx) GetMulti(_ context.Context, records []record.Record) error {
	for i, r := range records {
		if i == 1 {
			r.SetError(e.secondErr)
		} else {
			r.SetError(record.ErrRecordNotFound)
		}
	}
	return nil
}
func (e errSecondRecordTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (e errSecondRecordTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errSecondRecordTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (e errSecondRecordTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (e errSecondRecordTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errSecondRecordTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errSecondRecordTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errSecondRecordTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (e errSecondRecordTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (e errSecondRecordTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (e errSecondRecordTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errSecondRecordTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestArchiveTrackerTx_SpaceModuleHasNonNotFoundError covers archive_tracker.go:26-28.
// GetRecords passes [Tracker.Record, SpaceModuleEntry.Record] to GetMulti (index 0, 1).
// errSecondRecordTx sets a non-not-found error on index 1 (SpaceModuleEntry.Record).
func TestArchiveTrackerTx_SpaceModuleHasNonNotFoundError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	trackerDbo := makeValidTrackerDbo()
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	tx := errSecondRecordTx{secondErr: errors.New("space module internal error")}
	err := archiveTrackerTx(userCtx, tx, params)
	if err == nil {
		t.Error("expected error when trackus space record has a non-not-found error")
	}
}

// TestCreateTrackerTx_SpaceModuleValidateError covers create_tracker.go:90-92.
// When params.SpaceModuleEntry.Data.Validate() fails after setting up trackers.
func TestCreateTrackerTx_SpaceModuleValidateError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	// Pre-seed a tracker with an invalid ID in the space module — Validate should fail.
	spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
		Trackers: map[string]*dbo4trackus.TrackerBrief{
			"new-tracker-id": nil, // nil brief — the duplicate check uses the existing ID
		},
	}
	params := buildTrackusSpaceWorkerParams("space1", spaceModuleDbo, true)
	tx := fixedIDInsertTx{id: "new-tracker-id"} // duplicate → error at line 85-87
	req := CreateTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "Test",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	}
	_, err := createTrackerTx(userCtx, req, tx, params)
	if err == nil {
		t.Error("expected error on duplicate tracker ID in space module")
	}
}

// TestDeleteTrackerEntryTx_DateMatchWithNumericZeroTsID covers delete_tracker_entry.go:44.
// Entry has zero TimeStamp; ID is a numeric ms value that matches the requested date.
func TestDeleteTrackerEntryTx_DateMatchWithNumericZeroTsID(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	// 1705312800000 ms = 2024-01-15 (UTC). TimeStamp is zero → parse from ID.
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {
			"1705312800000": {IntValue: 5, TimeStamp: time.Time{}}, // zero ts → parse from ID
		},
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeDeleteReq("tracker1", "contact:c1", "2024-01-15", nil)
	err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if _, ok := trackerDbo.Entries["contact:c1"]["1705312800000"]; ok {
		t.Error("expected entry with numeric ID to be deleted when date matches")
	}
}

// TestDeleteTrackerEntryTx_EntityRefWithDate covers delete_tracker_entry.go:78-80.
// EntityRef is set AND Date is set → calls deleteForEntity for that entity ref.
func TestDeleteTrackerEntryTx_EntityRefWithDate(t *testing.T) {
	ctx := context.Background()
	ts := time.Date(2024, 1, 15, 10, 0, 0, 0, time.UTC)
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {
			"1705312800000": {IntValue: 5, TimeStamp: ts},
			"other":         {IntValue: 3, TimeStamp: ts.Add(time.Hour * 24)},
		},
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeDeleteReq("tracker1", "contact:c1", "2024-01-15", nil) // EntityRef set + Date set → line 78
	err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if _, ok := trackerDbo.Entries["contact:c1"]["1705312800000"]; ok {
		t.Error("expected matching date entry to be deleted")
	}
}

// TestDeleteTrackerEntryTx_AllEntitiesNoDate covers delete_tracker_entry.go:83-85.
// EntityRef="" and Date="" and PointIDs empty → delete ALL entries for each entity.
func TestDeleteTrackerEntryTx_AllEntitiesNoDate(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	ts := time.Date(2024, 1, 15, 10, 0, 0, 0, time.UTC)
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {"e1": {IntValue: 1, TimeStamp: ts}},
		"contact:c2": {"e2": {IntValue: 2, TimeStamp: ts}},
	}
	params := buildTrackerWorkerParams("space1", "tracker1", &dbo4trackus.TrackusSpaceDbo{}, false, trackerDbo, true)
	req := makeDeleteReq("tracker1", "", "", nil) // all empty → line 81-86
	err := deleteTrackerEntryTx(ctx, minimalTx{}, req, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestDelayedUpdateSubscribedTrackers_EnqueueError covers delayed_update_subscribed_tracker.go:75.
// delayUpdateSubscribedTracker returns error in the loop → outer function returns error.
func TestDelayedUpdateSubscribedTrackers_EnqueueErrorInLoop(t *testing.T) {
	testContext := context.Background()

	origDelayer := updateSubscribedTrackerDelayer
	t.Cleanup(func() {

		updateSubscribedTrackerDelayer = origDelayer
	})

	updateSubscribedTrackerDelayer = &fakeDelayer{id: "single", enqueueErr: errors.New("enqueue fail")}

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
		t.Fatalf("failed to seed: %v", err)
	}
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) { return db, nil })

	err := delayedUpdateSubscribedTrackers(func() context.Context {
		return testContext
	}(), updateSubscribedTrackerArgs{
		SourceSpaceID: "src",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
	})
	if err == nil {
		t.Error("expected error when enqueue fails in loop")
	}
}

// TestDelayedUpdateSubscribedTrackerTx_SourceExistsWithEntries_RemovedEntries covers
// delayed_update_subscribed_tracker.go:193-200.
func TestDelayedUpdateSubscribedTrackerTx_SourceExistsWithEntries_RemovedEntries(t *testing.T) {
	orig := newTrackerEntryForSync
	t.Cleanup(func() { newTrackerEntryForSync = orig })

	since := time.Now().Add(-2 * time.Hour)
	sourceDbo := makeValidTrackerDbo()
	// Fill entries beyond max so TrimEntriesToMaxCount removes some.
	entries := make(map[string]dbo4trackus.TrackerPointBrief, maxNumberOfEntriesPerEntityInTracker+1)
	for i := 0; i <= maxNumberOfEntriesPerEntityInTracker; i++ {
		entries[fmt.Sprintf("%d", i)] = dbo4trackus.TrackerPointBrief{
			IntValue:  i,
			TimeStamp: since.Add(time.Duration(i+1) * time.Second), // all newer than since
		}
	}
	sourceDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": entries,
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

	err := delayedUpdateSubscribedTrackerTx(context.Background(), existsGetMultiTx{}, params, args)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestAddTrackerPoint_PublicFunc covers the public AddTrackerPoint function body (lines 51-56).
func TestAddTrackerPoint_PublicFunc(t *testing.T) {
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace}
	withFakeTrackerWorker(t, "space1", "tracker1", trackerDbo, true)
	userCtx := facade.NewContextWithUserID(context.Background(), "user1")
	req := AddEntryRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
			TrackerID:    "tracker1",
		},
		TrackByKind: dbo4trackus.TrackBySpace,
		TrackByID:   "space1",
		TrackerPointBrief: dbo4trackus.TrackerPointBrief{
			IntValue:  5,
			TimeStamp: time.Now(),
		},
	}
	_, err := AddTrackerPoint(userCtx, req)
	if err != nil {
		t.Fatalf("AddTrackerPoint unexpected error: %v", err)
	}
}

// ---- add_tracker.go uncovered branches ----

// errGetSourceTx returns an error from Get (for any record).
// Used to trigger line 97-99 in add_tracker.go (tx.Get error for sourceTracker).
type errGetSourceTx struct {
	getErr error
}

func (e errGetSourceTx) ID() string                      { return "err-get-source-tx" }
func (e errGetSourceTx) Options() dal.TransactionOptions { return nil }
func (e errGetSourceTx) Get(_ context.Context, r record.Record) error {
	r.SetError(e.getErr)
	return e.getErr
}
func (e errGetSourceTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (e errGetSourceTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (e errGetSourceTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errGetSourceTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (e errGetSourceTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (e errGetSourceTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetSourceTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetSourceTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetSourceTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (e errGetSourceTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (e errGetSourceTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (e errGetSourceTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errGetSourceTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestAddTrackerTx_SourceGetError covers add_tracker.go:97-99.
// When sourceSpaceID path is taken and tx.Get for sourceTracker returns an error.
func TestAddTrackerTx_SourceGetError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	params := buildTrackusSpaceWorkerParams("space1", &dbo4trackus.TrackusSpaceDbo{}, false)
	req := makeValidAddTrackerReq("space1", "tracker1")
	req.SourceSpaceID = "otherspace"
	req.TrackedEntity = "contact:c1"
	tx := errGetSourceTx{getErr: errors.New("get source tracker failed")}
	_, err := addTrackerTx(userCtx, req, tx, params)
	if err == nil {
		t.Error("expected error when tx.Get for sourceTracker fails")
	}
}

// errUpdateTx returns an error from Update, nil from everything else.
type errUpdateTx struct{}

func (e errUpdateTx) ID() string                      { return "err-update-tx" }
func (e errUpdateTx) Options() dal.TransactionOptions { return nil }
func (e errUpdateTx) Get(_ context.Context, r record.Record) error {
	r.SetError(nil)
	return nil
}
func (e errUpdateTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (e errUpdateTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (e errUpdateTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errUpdateTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (e errUpdateTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (e errUpdateTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return errors.New("update failed")
}
func (e errUpdateTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return errors.New("update failed")
}
func (e errUpdateTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return errors.New("update failed")
}
func (e errUpdateTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (e errUpdateTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (e errUpdateTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (e errUpdateTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errUpdateTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestAddTrackerTx_ExistingTrackerGetError covers add_tracker.go:111-114.
// Tracker is in space module (isTrackerExists=true) but tx.Get for it returns error.
func TestAddTrackerTx_ExistingTrackerGetError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	// Pre-seed tracker in spaceModule so isTrackerExists=true
	spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
		Trackers: map[string]*dbo4trackus.TrackerBrief{
			"tracker1": {
				TrackerBase:          validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable},
			},
		},
	}
	params := buildTrackusSpaceWorkerParams("space1", spaceModuleDbo, true)
	req := makeValidAddTrackerReq("space1", "tracker1")
	// errGetSourceTx returns error from Get → isTrackerExists becomes false, then tracker inserted
	tx := errGetSourceTx{getErr: errors.New("get tracker failed")}
	_, err := addTrackerTx(userCtx, req, tx, params)
	// isTrackerExists becomes false after Get error, then Insert is called (succeeds)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// distSpaceTx is a tx that returns different data for "space1" vs "otherspace" trackers.
// When Get is called for a tracker in "space1", it returns trackerDbo.
// When Get is called for a tracker in "otherspace" (sourceSpaceID), it returns sourceDbo.
type distSpaceTx struct {
	localData  *dbo4trackus.TrackerDbo // returned for space1/tracker1
	sourceData *dbo4trackus.TrackerDbo // returned for otherspace/tracker1
}

func (d distSpaceTx) ID() string                      { return "dist-space-tx" }
func (d distSpaceTx) Options() dal.TransactionOptions { return nil }
func (d distSpaceTx) Get(_ context.Context, r record.Record) error {
	key := r.Key()
	// Key structure: trackers/{trackerID} → parent = spaceModules/trackus → grandparent = spaces/{spaceID}
	// Check if grandparent key ID is "otherspace" to identify source tracker.
	isSource := false
	if p := key.Parent(); p != nil {
		if gp := p.Parent(); gp != nil {
			isSource = gp.ID == "otherspace"
		}
	}
	if isSource {
		r.SetError(nil)
		*(r.Data().(*dbo4trackus.TrackerDbo)) = *d.sourceData
		return nil
	}
	// default: local tracker for space1
	r.SetError(nil)
	*(r.Data().(*dbo4trackus.TrackerDbo)) = *d.localData
	return nil
}
func (d distSpaceTx) GetMulti(_ context.Context, records []record.Record) error {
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
func (d distSpaceTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (d distSpaceTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (d distSpaceTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (d distSpaceTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (d distSpaceTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (d distSpaceTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (d distSpaceTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (d distSpaceTx) Delete(_ context.Context, _ *record.Key) error         { return nil }
func (d distSpaceTx) DeleteMulti(_ context.Context, _ []*record.Key) error  { return nil }
func (d distSpaceTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (d distSpaceTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (d distSpaceTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestAddTrackerTx_CategoryMergeFromSource covers add_tracker.go:121-128.
// Existing tracker in space1 has [fitness], source tracker in otherspace has [fitness, health].
// distSpaceTx distinguishes the two by parent key ID.
func TestAddTrackerTx_CategoryMergeFromSource(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")

	localDbo := makeValidTrackerDbo()
	// localDbo has [fitness] only
	localDbo.Categories = []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness}

	sourceDbo := makeValidTrackerDbo()
	sourceDbo.Categories = []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness, dbo4trackus.TrackerCategoryHealth}
	sourceDbo.SharedTo = coretypes.SharedToMap{
		"contact:c1": {
			"space1": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
		},
	}

	spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
		Trackers: map[string]*dbo4trackus.TrackerBrief{
			"tracker1": {
				TrackerBase:          validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable},
			},
		},
	}
	params := buildTrackusSpaceWorkerParams("space1", spaceModuleDbo, true)
	req := makeValidAddTrackerReq("space1", "tracker1")
	req.SourceSpaceID = "otherspace"
	req.TrackedEntity = "contact:c1"

	tx := distSpaceTx{localData: localDbo, sourceData: sourceDbo}
	_, err := addTrackerTx(userCtx, req, tx, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestAddTrackerTx_TrackerValidateError covers add_tracker.go:160-163.
// New tracker (not in space module), sourceSpaceID path taken.
// Request has empty TrackBy so that after tracker.Data.TrackerBase = request.TrackerBase,
// tracker.Data.Validate() → TrackerBase.Validate() fails with "missing trackBy".
func TestAddTrackerTx_TrackerValidateError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	params := buildTrackusSpaceWorkerParams("space1", &dbo4trackus.TrackusSpaceDbo{}, false)
	req := makeValidAddTrackerReq("space1", "tracker1")
	req.TrackBy = nil // empty TrackBy → TrackerBase.Validate() fails at line 160
	req.SourceSpaceID = "otherspace"
	req.TrackedEntity = "contact:c1"
	sourceDbo := makeValidTrackerDbo()
	sourceDbo.SharedTo = coretypes.SharedToMap{
		"contact:c1": {
			"space1": {ByUserID: "user1", Permissions: []coretypes.Permission{dbo4trackus.PermissionView}},
		},
	}
	tx := sourceGetTx{spaceID: "otherspace", trackerID: "tracker1", data: sourceDbo}
	_, err := addTrackerTx(userCtx, req, tx, params)
	if err == nil {
		t.Error("expected error when tracker data has empty TrackBy after sourceSpaceID path")
	}
}

// TestAddTrackerTx_UpdateError covers add_tracker.go:167-170.
// Existing tracker in space module, update is needed (status change), but tx.Update fails.
func TestAddTrackerTx_UpdateError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")

	localDbo := makeValidTrackerDbo()
	localDbo.Status = dbo4trackus.TrackerStatusArchived // archived → needs update to active

	spaceModuleDbo := &dbo4trackus.TrackusSpaceDbo{
		Trackers: map[string]*dbo4trackus.TrackerBrief{
			"tracker1": {
				TrackerBase:          validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{ValueType: dbo4trackus.ValueTypeInt, NumberKind: dbo4trackus.NumberKindSummable},
			},
		},
	}
	params := buildTrackusSpaceWorkerParams("space1", spaceModuleDbo, true)
	req := makeValidAddTrackerReq("space1", "tracker1")

	// errUpdateTx returns tracker via Get but fails on Update
	tx := struct {
		errGetSourceTx // Get returns success with localDbo
		errUpdateTx    // Update returns error
	}{
		errGetSourceTx: errGetSourceTx{getErr: nil}, // will be overridden below
	}
	_ = tx

	// Use a custom tx: Get succeeds with archived tracker, Update fails
	var customTx struct {
		dal.ReadwriteTransaction
	}
	_ = customTx

	// Use distSpaceTx with errUpdateTx approach:
	// We need a tx that returns localDbo from Get but fails on Update.
	// Use a simple struct that composes Get success and Update failure.
	tx2 := struct {
		minimalTx
	}{}
	_ = tx2

	// Use errUpdateTx (Update always fails) + custom Get (returns localDbo)
	type getAndFailUpdateTx struct{}
	_ = getAndFailUpdateTx{}

	// Simplest: inline custom tx
	customGetFailUpdateTx := customGetFailUpdate{data: localDbo}
	_, err := addTrackerTx(userCtx, req, customGetFailUpdateTx, params)
	if err == nil {
		t.Error("expected error when tx.Update fails for existing tracker")
	}
}

// customGetFailUpdate is a tx that returns data from Get but fails on Update.
type customGetFailUpdate struct {
	data *dbo4trackus.TrackerDbo
}

func (c customGetFailUpdate) ID() string                      { return "custom-get-fail-update-tx" }
func (c customGetFailUpdate) Options() dal.TransactionOptions { return nil }
func (c customGetFailUpdate) Get(_ context.Context, r record.Record) error {
	r.SetError(nil)
	if d, ok := r.Data().(*dbo4trackus.TrackerDbo); ok {
		*d = *c.data
	}
	return nil
}
func (c customGetFailUpdate) GetMulti(_ context.Context, records []record.Record) error {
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
func (c customGetFailUpdate) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (c customGetFailUpdate) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (c customGetFailUpdate) Set(_ context.Context, _ record.Record) error        { return nil }
func (c customGetFailUpdate) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (c customGetFailUpdate) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return errors.New("update failed")
}
func (c customGetFailUpdate) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return errors.New("update failed")
}
func (c customGetFailUpdate) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return errors.New("update failed")
}
func (c customGetFailUpdate) Delete(_ context.Context, _ *record.Key) error        { return nil }
func (c customGetFailUpdate) DeleteMulti(_ context.Context, _ []*record.Key) error { return nil }
func (c customGetFailUpdate) Exists(_ context.Context, _ *record.Key) (bool, error) {
	return false, nil
}
func (c customGetFailUpdate) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (c customGetFailUpdate) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestAddTrackerTx_InsertError covers add_tracker.go:173-176.
// New tracker (not in space module) but tx.Insert fails.
func TestAddTrackerTx_InsertError(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	params := buildTrackusSpaceWorkerParams("space1", &dbo4trackus.TrackusSpaceDbo{}, false)
	req := makeValidAddTrackerReq("space1", "tracker1")
	tx := errInsertTx{insertErr: errors.New("insert failed")}
	_, err := addTrackerTx(userCtx, req, tx, params)
	if err == nil {
		t.Error("expected error when tx.Insert fails")
	}
}

// ---- delayedUpdateSubscribedTrackerTx: source tracker with entries path ----

// sourceTrackerWithEntriesTx is a tx where GetMulti populates only the source TrackerDbo
// record (identified by sourceSpaceID in the key grandparent) with non-nil Entries and
// marks it as existing. Other records keep their pre-set state or are marked not-found.
// This lets delayedUpdateSubscribedTrackerTx reach line 138.
type sourceTrackerWithEntriesTx struct {
	sourceSpaceID string
	entries       map[string]map[string]dbo4trackus.TrackerPointBrief
}

func (s sourceTrackerWithEntriesTx) ID() string                      { return "source-tracker-entries-tx" }
func (s sourceTrackerWithEntriesTx) Options() dal.TransactionOptions { return nil }
func (s sourceTrackerWithEntriesTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}
func (s sourceTrackerWithEntriesTx) GetMulti(_ context.Context, records []record.Record) error {
	for _, r := range records {
		// SetError(nil) first so Data() becomes accessible without panic.
		r.SetError(nil)
		// Only populate source TrackerDbo records — identified by grandparent space ID.
		if d, ok := r.Data().(*dbo4trackus.TrackerDbo); ok {
			isSource := false
			if p := r.Key().Parent(); p != nil {
				if gp := p.Parent(); gp != nil {
					isSource = gp.ID == s.sourceSpaceID
				}
			}
			if isSource {
				d.Entries = s.entries
			}
			// Non-source tracker (target) keeps its pre-set data; just mark as existing.
		} else {
			// Non-tracker records (SpaceModule, Space) are marked not-found.
			r.SetError(record.ErrRecordNotFound)
		}
	}
	return nil
}
func (s sourceTrackerWithEntriesTx) Insert(_ context.Context, r record.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (s sourceTrackerWithEntriesTx) InsertMulti(_ context.Context, _ []record.Record, _ ...dal.InsertOption) error {
	return nil
}
func (s sourceTrackerWithEntriesTx) Set(_ context.Context, _ record.Record) error        { return nil }
func (s sourceTrackerWithEntriesTx) SetMulti(_ context.Context, _ []record.Record) error { return nil }
func (s sourceTrackerWithEntriesTx) Update(_ context.Context, _ *record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (s sourceTrackerWithEntriesTx) UpdateRecord(_ context.Context, _ record.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (s sourceTrackerWithEntriesTx) UpdateMulti(_ context.Context, _ []*record.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (s sourceTrackerWithEntriesTx) Delete(_ context.Context, _ *record.Key) error        { return nil }
func (s sourceTrackerWithEntriesTx) DeleteMulti(_ context.Context, _ []*record.Key) error { return nil }
func (s sourceTrackerWithEntriesTx) Exists(_ context.Context, _ *record.Key) (bool, error) {
	return false, nil
}
func (s sourceTrackerWithEntriesTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (s sourceTrackerWithEntriesTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// TestDelayedUpdateSubscribedTrackerTx_SourceHasEntries covers
// delayed_update_subscribed_tracker.go:138 (call to addNewerEntriesFromSourceToTargetTracker).
// Uses sourceTrackerWithEntriesTx to populate sourceTracker.Data.Entries during GetMulti
// and overrides newTrackerEntryForSync so addNewerEntriesFromSourceToTargetTracker also
// sees those entries.
func TestDelayedUpdateSubscribedTrackerTx_SourceHasEntries(t *testing.T) {
	orig := newTrackerEntryForSync
	t.Cleanup(func() { newTrackerEntryForSync = orig })

	since := time.Now().Add(-2 * time.Hour)

	// One source entry newer than since.
	sourceEntries := map[string]dbo4trackus.TrackerPointBrief{
		"src1": {IntValue: 1, TimeStamp: since.Add(time.Hour)},
	}
	entries := map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": sourceEntries,
	}

	// Override seam so addNewerEntriesFromSourceToTargetTracker sees entries too.
	sourceDbo := makeValidTrackerDbo()
	sourceDbo.Entries = entries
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

	tx := sourceTrackerWithEntriesTx{sourceSpaceID: "srcspace", entries: entries}
	err := delayedUpdateSubscribedTrackerTx(context.Background(), tx, params, args)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

// TestDelayedUpdateSubscribedTrackerTx_RemovedEntryIDs covers
// delayed_update_subscribed_tracker.go:196-200.
// Requires the target tracker to already have 1000 entries so TrimEntriesToMaxCount
// removes some (removedEntryIDs is non-empty).
func TestDelayedUpdateSubscribedTrackerTx_RemovedEntryIDs(t *testing.T) {
	orig := newTrackerEntryForSync
	t.Cleanup(func() { newTrackerEntryForSync = orig })

	since := time.Now().Add(-2 * time.Hour)

	// One source entry newer than since (len(toAdd) == 1).
	sourceEntries := map[string]dbo4trackus.TrackerPointBrief{
		"src1": {IntValue: 99, TimeStamp: since.Add(time.Hour)},
	}
	entries := map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": sourceEntries,
	}

	sourceDbo := makeValidTrackerDbo()
	sourceDbo.Entries = entries
	newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
		entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
		*entry.Data = *sourceDbo
		entry.Record.SetError(nil)
		return entry
	}

	// Target tracker already has maxNumberOfEntriesPerEntityInTracker entries.
	// TrimEntriesToMaxCount(entityRef, 999) will remove 1 → removedEntryIDs non-empty.
	targetDbo := makeValidTrackerDbo()
	existingEntries := make(map[string]dbo4trackus.TrackerPointBrief, maxNumberOfEntriesPerEntityInTracker)
	for i := 0; i < maxNumberOfEntriesPerEntityInTracker; i++ {
		existingEntries[fmt.Sprintf("old%d", i)] = dbo4trackus.TrackerPointBrief{
			IntValue:  i,
			TimeStamp: since.Add(-time.Duration(i+1) * time.Second), // older than since
		}
	}
	targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": existingEntries,
	}

	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)

	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         since,
	}

	tx := sourceTrackerWithEntriesTx{sourceSpaceID: "srcspace", entries: entries}
	err := delayedUpdateSubscribedTrackerTx(context.Background(), tx, params, args)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
}

func TestDelayedUpdateSubscribedTrackerTx_ExistingIDDoesNotEvictAtLimit(t *testing.T) {
	orig := newTrackerEntryForSync
	t.Cleanup(func() { newTrackerEntryForSync = orig })

	since := time.Now().Add(-2 * time.Hour)
	const repeatedID = "telegram:chat-1:message-2"
	repeatedBrief := dbo4trackus.TrackerPointBrief{IntValue: 99, TimeStamp: since.Add(time.Hour)}
	sourceDbo := makeValidTrackerDbo()
	sourceDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": {repeatedID: repeatedBrief},
	}
	newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
		entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
		*entry.Data = *sourceDbo
		entry.Record.SetError(nil)
		return entry
	}

	targetDbo := makeValidTrackerDbo()
	existingEntries := make(map[string]dbo4trackus.TrackerPointBrief, maxNumberOfEntriesPerEntityInTracker)
	for i := 0; i < maxNumberOfEntriesPerEntityInTracker-1; i++ {
		existingEntries[fmt.Sprintf("old%d", i)] = dbo4trackus.TrackerPointBrief{
			IntValue:  i,
			TimeStamp: since.Add(-time.Duration(i+1) * time.Second),
		}
	}
	existingEntries[repeatedID] = dbo4trackus.TrackerPointBrief{
		IntValue:  1,
		TimeStamp: repeatedBrief.TimeStamp,
	}
	targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1": existingEntries,
	}
	params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)
	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "srcspace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "tracker1",
		EntityRef:     "contact:c1",
		Since:         since,
	}

	if err := addNewerEntriesFromSourceToTargetTracker(args, params); err != nil {
		t.Fatalf("addNewerEntriesFromSourceToTargetTracker() error = %v", err)
	}
	got := targetDbo.Entries["contact:c1"]
	if len(got) != maxNumberOfEntriesPerEntityInTracker {
		t.Fatalf("retry at retention limit left %d entries, want %d", len(got), maxNumberOfEntriesPerEntityInTracker)
	}
	if got[repeatedID].IntValue != repeatedBrief.IntValue {
		t.Fatalf("existing entry value = %d, want overwrite %d", got[repeatedID].IntValue, repeatedBrief.IntValue)
	}
}
