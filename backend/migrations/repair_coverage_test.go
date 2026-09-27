package migrations

import (
	"context"
	"errors"
	"testing"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

type mockDB struct {
	dal.DB
	getErr error
	txErr  error
}

func (m mockDB) Get(ctx context.Context, record record.Record) error {
	if m.getErr != nil {
		return m.getErr
	}
	return m.DB.Get(ctx, record)
}

func (m mockDB) RunReadwriteTransaction(ctx context.Context, f func(ctx context.Context, tx dal.ReadwriteTransaction) error, options ...dal.TransactionOption) error {
	if m.txErr != nil {
		return m.txErr
	}
	return m.DB.RunReadwriteTransaction(ctx, f, options...)
}

func TestRepairStandardTrackerMaterialisation_EdgeCases(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)

	// 1. readAllTrackerRecords returns error
	t.Run("query_error", func(t *testing.T) {
		orig := readAllTrackerRecords
		defer func() { readAllTrackerRecords = orig }()
		readAllTrackerRecords = func(_ context.Context, _ dal.DB) ([]record.Record, error) {
			return nil, errors.New("query failure")
		}
		_, err := RepairStandardTrackerMaterialisationWithOptions(ctx, db, RepairOptions{})
		if err == nil {
			t.Fatal("expected error on query failure")
		}
	})

	// 2. Skipped records and error handling
	t.Run("skipped_and_error_records", func(t *testing.T) {
		key1 := dal4trackus.NewTrackerKey("s1", "t1")
		keyEmptySpace := record.NewKeyWithID(const4trackus.TrackersCollection, "t2")
		keyStandard := dal4trackus.NewTrackerKey("s1", const4trackus.PushUpsTrackerID)

		brokenNoTitle := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
				Emoji:      "a", // odd length emoji fails Validate() even after repair
			},
		}

		otherFailDbo := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				Title: "   ",
			},
			Status: dbo4trackus.TrackerStatusActive, // status != ""
		}

		mockRecords := []record.Record{
			// non-TrackerDbo data
			record.NewRecordWithData(key1, "not-a-tracker").SetError(nil),
			// nil data
			record.NewRecord(key1).SetError(nil),
			// other fail (status != "")
			record.NewRecordWithData(key1, otherFailDbo).SetError(nil),
			// empty spaceID
			record.NewRecordWithData(keyEmptySpace, brokenNoTitle).SetError(nil),
			// brief resolves but data.Validate() != nil
			record.NewRecordWithData(keyStandard, brokenNoTitle).SetError(nil),
		}

		orig := readAllTrackerRecords
		defer func() { readAllTrackerRecords = orig }()
		readAllTrackerRecords = func(_ context.Context, _ dal.DB) ([]record.Record, error) {
			return mockRecords, nil
		}

		result, err := RepairStandardTrackerMaterialisationWithOptions(ctx, db, RepairOptions{})
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if len(result.Unrepairable) != 1 {
			t.Fatalf("expected 1 unrepairable, got %d: %+v", len(result.Unrepairable), result.Unrepairable)
		}
	})

	// 3. briefErr != nil
	t.Run("brief_error", func(t *testing.T) {
		keyCustom := dal4trackus.NewTrackerKey("s1", "custom_tracker")
		broken := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				Title:      "Running",
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
			},
		}
		orig := readAllTrackerRecords
		defer func() { readAllTrackerRecords = orig }()
		readAllTrackerRecords = func(_ context.Context, _ dal.DB) ([]record.Record, error) {
			return []record.Record{
				record.NewRecordWithData(keyCustom, broken).SetError(nil),
			}, nil
		}

		failingDB := mockDB{DB: db, getErr: errors.New("db get error")}
		_, err := RepairStandardTrackerMaterialisationWithOptions(ctx, failingDB, RepairOptions{})
		if err == nil {
			t.Fatal("expected error when briefErr occurs")
		}
	})

	// 4. txErr != nil
	t.Run("tx_error", func(t *testing.T) {
		keyStandard := dal4trackus.NewTrackerKey("s1", const4trackus.PushUpsTrackerID)
		broken := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				Title:      "Push-ups",
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
			},
		}
		orig := readAllTrackerRecords
		defer func() { readAllTrackerRecords = orig }()
		readAllTrackerRecords = func(_ context.Context, _ dal.DB) ([]record.Record, error) {
			return []record.Record{
				record.NewRecordWithData(keyStandard, broken).SetError(nil),
			}, nil
		}

		failingDB := mockDB{DB: db, txErr: errors.New("tx set error")}
		_, err := RepairStandardTrackerMaterialisationWithOptions(ctx, failingDB, RepairOptions{})
		if err == nil {
			t.Fatal("expected error when tx fails")
		}
	})
}
