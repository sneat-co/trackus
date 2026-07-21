package facade4trackus

import (
	"context"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/recordset"
	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

// readPulseTx is a read-only transaction that serves the mood-pulse tracker record and the
// contactus space record for the read facades. GetMulti (space-module load) is a no-op that
// marks fresh records as not-found.
type readPulseTx struct {
	seedTracker func(*dbo4trackus.TrackerDbo)
	userID      string
	contactID   string
}

func (readPulseTx) ID() string                      { return "read-pulse-tx" }
func (readPulseTx) Options() dal.TransactionOptions { return nil }

func (c readPulseTx) Get(_ context.Context, r record.Record) error {
	r.SetError(nil)
	switch d := r.Data().(type) {
	case *dbo4trackus.TrackerDbo:
		if c.seedTracker != nil {
			c.seedTracker(d)
		}
		return nil
	}
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}

func (c readPulseTx) GetMulti(_ context.Context, records []record.Record) error {
	for _, r := range records {
		// SetError(nil) before Data() so a fresh record does not panic on access.
		r.SetError(nil)
		switch d := r.Data().(type) {
		case *dbo4spaceus.SpaceDbo:
			seedValidSpaceDbo(d, c.userID)
		default:
			// Space-module (trackus) record with no config → treat as not-found.
			r.SetError(record.ErrRecordNotFound)
		}
	}
	return nil
}

// seedValidSpaceDbo fills a space record with the minimum valid fields plus membership.
func seedValidSpaceDbo(d *dbo4spaceus.SpaceDbo, userID string) {
	now := time.Now()
	d.Type = coretypes.SpaceTypeFamily
	d.Status = dbmodels.StatusActive
	d.CreatedAt = now
	d.CreatedBy = userID
	d.UpdatedAt = now
	d.UpdatedBy = userID
	d.Version = 1
	d.UserIDs = []string{userID}
}
func (readPulseTx) Exists(_ context.Context, _ *record.Key) (bool, error) { return false, nil }
func (readPulseTx) ExecuteQueryToRecordsReader(_ context.Context, _ dal.Query) (dal.RecordsReader, error) {
	return nil, nil
}
func (readPulseTx) ExecuteQueryToRecordsetReader(_ context.Context, _ dal.Query, _ ...recordset.Option) (dal.RecordsetReader, error) {
	return nil, nil
}

// fakeReadonlyWorkerWithTracker returns a seam replacement that invokes the worker with
// pre-built params and a readPulseTx seeded via seedTracker.
func fakeReadonlyWorkerWithTracker(
	_ *testing.T,
	seedTracker func(*dbo4trackus.TrackerDbo),
) func(context.Context, facade.UserContext, dto4spaceus.SpaceRequest, func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
	return func(ctx context.Context, _ facade.UserContext, request dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
		// Build params with a real UserCtx; readPulseTx.GetMulti seeds a valid space record
		// so membership passes and my-pulse can resolve the caller's contact.
		params := buildTrackusSpaceWorkerParams(request.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
		params.UserCtx = facade.NewUserContext("user1")
		tx := readPulseTx{seedTracker: seedTracker, userID: "user1", contactID: "c1"}
		return worker(ctx, tx, params)
	}
}
