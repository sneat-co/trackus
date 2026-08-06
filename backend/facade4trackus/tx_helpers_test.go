package facade4trackus

// tx_helpers_test.go — shared test helpers for calling *Tx functions directly.
// All helpers live in the same package so they can call unexported functions.

import (
	"context"
	"errors"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/recordset"
	dalrecord "github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/strongo/strongoapp/with"
)

// errTest is a sentinel error used in tests.
var errTest = errors.New("test error")

// newTestUserCtx wraps a plain context with a userID for tests that need facade.ContextWithUser.
func newTestUserCtx(ctx context.Context, userID string) facade.ContextWithUser {
	return facade.NewContextWithUserID(ctx, userID)
}

// newValidTestSpaceEntry builds a space record that satisfies
// dbo4spaceus.SpaceDbo.Validate(), matching the shape facade4spaceus.CreateSpace
// itself writes (SpaceBrief + CreatedFields + IncreaseVersion).
//
// Every *WorkerParams.GetRecords in dal4spaceus transactionally reloads and
// validates the root space record regardless of UserCtx (see that package's
// GetRecords doc comment) — a zero-value SpaceDbo fails that (missing
// "type"), so any test fixture that reaches GetRecords needs one of these
// instead of a bare dbo4spaceus.NewSpaceEntry.
func newValidTestSpaceEntry(spaceID coretypes.SpaceID) dbo4spaceus.SpaceEntry {
	space := dbo4spaceus.NewSpaceEntry(spaceID)
	now := time.Now()
	space.Data.SpaceBrief = dbo4spaceus.SpaceBrief{
		Type:   coretypes.SpaceTypeGroup,
		Status: dbmodels.StatusActive,
	}
	space.Data.CreatedFields = with.CreatedFields{
		CreatedAtField: with.CreatedAtField{CreatedAt: now},
		CreatedByField: with.CreatedByField{CreatedBy: "test-user"},
	}
	space.Data.IncreaseVersion(now, "test-user")
	return space
}

// buildTrackusSpaceWorkerParams builds a TrackusSpaceWorkerParams for direct Tx-function tests.
// UserCtx is nil so GetRecords does not check space membership — see
// newValidTestSpaceEntry for why the space record itself still needs to be valid.
func buildTrackusSpaceWorkerParams(
	spaceID coretypes.SpaceID,
	spaceModuleDbo *dbo4trackus.TrackusSpaceDbo,
	spaceModuleExists bool,
) *dal4trackus.TrackusSpaceWorkerParams {
	spaceWorkerParams := &dal4spaceus.SpaceWorkerParams{
		UserCtx: nil,
		Space:   newValidTestSpaceEntry(spaceID),
		Started: time.Now(),
	}
	params := dal4spaceus.NewSpaceModuleWorkerParams(const4trackus.ExtensionID, spaceWorkerParams, spaceModuleDbo)
	if spaceModuleExists {
		params.SpaceModuleEntry.Record.SetError(nil)
	} else {
		params.SpaceModuleEntry.Record.SetError(dalrecord.ErrRecordNotFound)
	}
	return params
}

// buildTrackerWorkerParams builds a TrackerWorkerParams for direct Tx-function tests.
func buildTrackerWorkerParams(
	spaceID coretypes.SpaceID,
	trackerID string,
	spaceModuleDbo *dbo4trackus.TrackusSpaceDbo,
	spaceModuleExists bool,
	trackerDbo *dbo4trackus.TrackerDbo,
	trackerExists bool,
) *dal4trackus.TrackerWorkerParams {
	moduleParams := buildTrackusSpaceWorkerParams(spaceID, spaceModuleDbo, spaceModuleExists)

	trackerKey := dal4trackus.NewTrackerKey(spaceID, trackerID)
	trackerEntry := dalrecord.NewDataWithID(trackerID, trackerKey, trackerDbo)
	if trackerExists {
		trackerEntry.Record.SetError(nil)
	} else {
		trackerEntry.Record.SetError(dalrecord.ErrRecordNotFound)
	}

	return &dal4trackus.TrackerWorkerParams{
		TrackusSpaceWorkerParams: moduleParams,
		Tracker:                  dal4trackus.TrackerEntry(trackerEntry),
	}
}

// fixedIDInsertTx is a minimal ReadwriteTransaction whose Insert sets a caller-supplied ID
// on the record key, enabling deterministic tracker IDs in duplicate-detection tests.
type fixedIDInsertTx struct {
	id string
}

func (f fixedIDInsertTx) ID() string                      { return "fixed-id-tx" }
func (f fixedIDInsertTx) Options() dal.TransactionOptions { return nil }
func (f fixedIDInsertTx) Get(_ context.Context, r dalrecord.Record) error {
	r.SetError(dalrecord.ErrRecordNotFound)
	return dalrecord.ErrRecordNotFound
}
func (f fixedIDInsertTx) GetMulti(_ context.Context, records []dalrecord.Record) error {
	for _, r := range records {
		func() {
			defer func() {
				if rec := recover(); rec != nil {
					r.SetError(dalrecord.ErrRecordNotFound)
				}
			}()
			if r.Exists() {
				return
			}
		}()
	}
	return nil
}
func (f fixedIDInsertTx) Insert(_ context.Context, r dalrecord.Record, _ ...dal.InsertOption) error {
	// Assign our fixed ID to the key so the caller can detect it.
	r.Key().ID = f.id
	r.SetError(nil)
	return nil
}
func (f fixedIDInsertTx) InsertMulti(_ context.Context, _ []dalrecord.Record, _ ...dal.InsertOption) error {
	return nil
}
func (f fixedIDInsertTx) Set(_ context.Context, _ dalrecord.Record) error        { return nil }
func (f fixedIDInsertTx) SetMulti(_ context.Context, _ []dalrecord.Record) error { return nil }
func (f fixedIDInsertTx) Update(_ context.Context, _ *dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (f fixedIDInsertTx) UpdateRecord(_ context.Context, _ dalrecord.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (f fixedIDInsertTx) UpdateMulti(_ context.Context, _ []*dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (f fixedIDInsertTx) Delete(_ context.Context, _ *dalrecord.Key) error         { return nil }
func (f fixedIDInsertTx) DeleteMulti(_ context.Context, _ []*dalrecord.Key) error  { return nil }
func (f fixedIDInsertTx) Exists(_ context.Context, _ *dalrecord.Key) (bool, error) { return false, nil }
func (f fixedIDInsertTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (f fixedIDInsertTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}

// errGetMultiTx is a ReadwriteTransaction whose GetMulti returns a hard error,
// used to cover the error branch in params.GetRecords().
type errGetMultiTx struct {
	err error
}

func (e errGetMultiTx) ID() string                      { return "err-get-multi-tx" }
func (e errGetMultiTx) Options() dal.TransactionOptions { return nil }
func (e errGetMultiTx) Get(_ context.Context, r dalrecord.Record) error {
	r.SetError(e.err)
	return e.err
}
func (e errGetMultiTx) GetMulti(_ context.Context, _ []dalrecord.Record) error { return e.err }
func (e errGetMultiTx) Insert(_ context.Context, r dalrecord.Record, _ ...dal.InsertOption) error {
	r.SetError(nil)
	return nil
}
func (e errGetMultiTx) InsertMulti(_ context.Context, _ []dalrecord.Record, _ ...dal.InsertOption) error {
	return nil
}
func (e errGetMultiTx) Set(_ context.Context, _ dalrecord.Record) error        { return nil }
func (e errGetMultiTx) SetMulti(_ context.Context, _ []dalrecord.Record) error { return nil }
func (e errGetMultiTx) Update(_ context.Context, _ *dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetMultiTx) UpdateRecord(_ context.Context, _ dalrecord.Record, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetMultiTx) UpdateMulti(_ context.Context, _ []*dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return nil
}
func (e errGetMultiTx) Delete(_ context.Context, _ *dalrecord.Key) error         { return nil }
func (e errGetMultiTx) DeleteMulti(_ context.Context, _ []*dalrecord.Key) error  { return nil }
func (e errGetMultiTx) Exists(_ context.Context, _ *dalrecord.Key) (bool, error) { return false, nil }
func (e errGetMultiTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, errors.New("not implemented")
}
func (e errGetMultiTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, errors.New("not implemented")
}
