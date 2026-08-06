// Copyright 2026 Sneat

package migrations_test

import (
	"context"
	"testing"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/migrations"
)

// brokenStandardTrackerDbo builds a TrackerDbo the way addTrackerPointTx used
// to persist a STANDARD tracker before the fix: TrackerBase copied, but
// WithTrackerEntryType and Status left entirely unset. Such a record fails
// its own Validate().
func brokenStandardTrackerDbo() *dbo4trackus.TrackerDbo {
	return &dbo4trackus.TrackerDbo{
		TrackerBase: dbo4trackus.TrackerBase{
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
	}
}

// insertTracker seeds a tracker record directly, bypassing BeforeSave
// validation via dal.WithoutValidation. This suite exists to repair records
// that fail their own Validate() (see brokenStandardTrackerDbo), so seeding
// must be able to write exactly the corrupt shape under test — validating
// the seed here would defeat the point of a repair test.
func insertTracker(t *testing.T, ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, trackerID string, data *dbo4trackus.TrackerDbo) {
	t.Helper()
	entry := dal4trackus.NewTrackerEntryWithData(spaceID, trackerID, data)
	if err := db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return dal.WithoutValidation(tx).Insert(ctx, entry.Record)
	}); err != nil {
		t.Fatalf("failed to seed tracker %s/%s: %v", spaceID, trackerID, err)
	}
}

func insertTrackusSpaceModule(t *testing.T, ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, briefs map[string]*dbo4trackus.TrackerBrief) {
	t.Helper()
	entry := dal4trackus.NewTrackusSpaceEntryWithData(spaceID, &dbo4trackus.TrackusSpaceDbo{Trackers: briefs})
	if err := db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, entry.Record)
	}); err != nil {
		t.Fatalf("failed to seed trackus space module for %s: %v", spaceID, err)
	}
}

func readTracker(t *testing.T, ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, trackerID string) *dbo4trackus.TrackerDbo {
	t.Helper()
	entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
	if err := db.Get(ctx, entry.Record); err != nil {
		t.Fatalf("failed to read back tracker %s/%s: %v", spaceID, trackerID, err)
	}
	return entry.Data
}

// TestRepairStandardTrackerMaterialisation_StandardTracker covers the
// documented regression: a standard tracker (push-ups) materialised before
// the addTrackerPointTx fix, repaired from
// facade4trackus.GetStandardTrackerBrief.
func TestRepairStandardTrackerMaterialisation_StandardTracker(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space1"
	trackerID := const4trackus.PushUpsTrackerID

	broken := brokenStandardTrackerDbo()
	if err := broken.Validate(); err == nil {
		t.Fatal("test setup bug: brokenStandardTrackerDbo() unexpectedly already validates")
	}
	insertTracker(t, ctx, db, spaceID, trackerID, broken)
	// The original bug still wrote the complete brief to the space module's
	// cache in the same transaction — seed that too, for realism, even though
	// GetStandardTrackerBrief (not the cache) is the repair source for a
	// standard ID.
	insertTrackusSpaceModule(t, ctx, db, spaceID, map[string]*dbo4trackus.TrackerBrief{
		trackerID: {
			TrackerBase: broken.TrackerBase,
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		},
	})

	result, err := migrations.RepairStandardTrackerMaterialisation(ctx, db)
	if err != nil {
		t.Fatalf("RepairStandardTrackerMaterialisation() error = %v", err)
	}
	if result.Scanned != 1 {
		t.Errorf("Scanned = %d, want 1", result.Scanned)
	}
	if result.Repaired != 1 {
		t.Errorf("Repaired = %d, want 1", result.Repaired)
	}
	if len(result.Unrepairable) != 0 {
		t.Errorf("Unrepairable = %v, want empty", result.Unrepairable)
	}

	repaired := readTracker(t, ctx, db, spaceID, trackerID)
	if err := repaired.Validate(); err != nil {
		t.Errorf("repaired tracker still fails Validate(): %v", err)
	}
	if repaired.ValueType != dbo4trackus.ValueTypeInt {
		t.Errorf("ValueType = %q, want %q", repaired.ValueType, dbo4trackus.ValueTypeInt)
	}
	if repaired.NumberKind != dbo4trackus.NumberKindSummable {
		t.Errorf("NumberKind = %q, want %q", repaired.NumberKind, dbo4trackus.NumberKindSummable)
	}
	if repaired.Status != dbo4trackus.TrackerStatusActive {
		t.Errorf("Status = %q, want %q", repaired.Status, dbo4trackus.TrackerStatusActive)
	}

	// Idempotent: running it again must not touch the now-valid record.
	result2, err := migrations.RepairStandardTrackerMaterialisation(ctx, db)
	if err != nil {
		t.Fatalf("second RepairStandardTrackerMaterialisation() error = %v", err)
	}
	if result2.Repaired != 0 {
		t.Errorf("second run Repaired = %d, want 0 (already valid, must not be touched)", result2.Repaired)
	}
	if len(result2.Unrepairable) != 0 {
		t.Errorf("second run Unrepairable = %v, want empty", result2.Unrepairable)
	}
	unchanged := readTracker(t, ctx, db, spaceID, trackerID)
	if unchanged.ValueType != repaired.ValueType || unchanged.NumberKind != repaired.NumberKind || unchanged.Status != repaired.Status {
		t.Errorf("second run changed the record: got %+v, want %+v", unchanged.WithTrackerEntryType, repaired.WithTrackerEntryType)
	}
}

// TestRepairStandardTrackerMaterialisation_CustomTracker covers the fallback
// repair source for a non-standard tracker ID: the space module's own cached
// TrackerBrief, since there is no GetStandardTrackerBrief entry for it.
func TestRepairStandardTrackerMaterialisation_CustomTracker(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space2"
	const trackerID = "custom_running"

	broken := &dbo4trackus.TrackerDbo{
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "Running",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
	}
	insertTracker(t, ctx, db, spaceID, trackerID, broken)
	insertTrackusSpaceModule(t, ctx, db, spaceID, map[string]*dbo4trackus.TrackerBrief{
		trackerID: {
			TrackerBase: broken.TrackerBase,
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:     dbo4trackus.ValueTypeFloat,
				NumberKind:    dbo4trackus.NumberKindSummable,
				UnitOfMeasure: "km",
			},
		},
	})

	result, err := migrations.RepairStandardTrackerMaterialisation(ctx, db)
	if err != nil {
		t.Fatalf("RepairStandardTrackerMaterialisation() error = %v", err)
	}
	if result.Repaired != 1 {
		t.Errorf("Repaired = %d, want 1", result.Repaired)
	}

	repaired := readTracker(t, ctx, db, spaceID, trackerID)
	if err := repaired.Validate(); err != nil {
		t.Errorf("repaired custom tracker still fails Validate(): %v", err)
	}
	if repaired.ValueType != dbo4trackus.ValueTypeFloat {
		t.Errorf("ValueType = %q, want %q", repaired.ValueType, dbo4trackus.ValueTypeFloat)
	}
	if repaired.Status != dbo4trackus.TrackerStatusActive {
		t.Errorf("Status = %q, want %q", repaired.Status, dbo4trackus.TrackerStatusActive)
	}
}

// TestRepairStandardTrackerMaterialisation_NoBriefAvailable covers a broken
// record the migration cannot safely fix: no standard-tracker definition and
// no cached space-module brief. It must be reported, not guessed at or
// partially patched.
func TestRepairStandardTrackerMaterialisation_NoBriefAvailable(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space3"
	const trackerID = "orphaned_custom_tracker"

	broken := &dbo4trackus.TrackerDbo{
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "Orphaned",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
	}
	insertTracker(t, ctx, db, spaceID, trackerID, broken)
	// No trackus space module entry at all: standardOrCachedBrief's Get will
	// come back not-found, and briefs[trackerID] will be nil.
	// (No insertTrackusSpaceModule call.)

	result, err := migrations.RepairStandardTrackerMaterialisation(ctx, db)
	if err != nil {
		t.Fatalf("RepairStandardTrackerMaterialisation() error = %v", err)
	}
	if result.Repaired != 0 {
		t.Errorf("Repaired = %d, want 0", result.Repaired)
	}
	wantUnrepairable := string(spaceID) + "/" + trackerID
	if len(result.Unrepairable) != 1 || result.Unrepairable[0] != wantUnrepairable {
		t.Errorf("Unrepairable = %v, want [%q]", result.Unrepairable, wantUnrepairable)
	}

	// Left exactly as found: still fails Validate(), still has no valueType.
	untouched := readTracker(t, ctx, db, spaceID, trackerID)
	if untouched.Validate() == nil {
		t.Error("unrepairable record unexpectedly now validates")
	}
	if untouched.ValueType != "" {
		t.Errorf("ValueType = %q, want empty (record must be left untouched)", untouched.ValueType)
	}
}

// TestRepairStandardTrackerMaterialisation_AlreadyValid_NeverTouched covers
// the idempotency contract directly: a tracker record that already validates
// must be left alone, even on the very first run.
func TestRepairStandardTrackerMaterialisation_AlreadyValid_NeverTouched(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID coretypes.SpaceID = "space4"
	trackerID := const4trackus.WeightTrackerID

	valid := &dbo4trackus.TrackerDbo{
		TrackerBase: dbo4trackus.TrackerBase{
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
		},
		WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeFloat,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		},
		Status: dbo4trackus.TrackerStatusActive,
	}
	if err := valid.Validate(); err != nil {
		t.Fatalf("test setup bug: valid tracker fails Validate(): %v", err)
	}
	insertTracker(t, ctx, db, spaceID, trackerID, valid)

	result, err := migrations.RepairStandardTrackerMaterialisation(ctx, db)
	if err != nil {
		t.Fatalf("RepairStandardTrackerMaterialisation() error = %v", err)
	}
	if result.Scanned != 1 {
		t.Errorf("Scanned = %d, want 1", result.Scanned)
	}
	if result.Repaired != 0 {
		t.Errorf("Repaired = %d, want 0 (already valid)", result.Repaired)
	}
}

// A dry run must reach exactly the same conclusions as a real run and write
// nothing. That equivalence is the whole value: a dry run whose analysis
// differed would build false confidence before a production mutation.
func TestRepairStandardTrackerMaterialisation_DryRunChangesNothing(t *testing.T) {
	ctx, db := sneatcoretesting.SetupMemoryDB(t)
	const spaceID = coretypes.SpaceID("space1")
	const trackerID = const4trackus.PushUpsTrackerID
	insertTracker(t, ctx, db, spaceID, trackerID, brokenStandardTrackerDbo())

	dry, err := migrations.RepairStandardTrackerMaterialisationWithOptions(
		ctx, db, migrations.RepairOptions{DryRun: true})
	if err != nil {
		t.Fatalf("dry run: %v", err)
	}
	if dry.Repaired != 1 {
		t.Errorf("dry run Repaired = %d, want 1", dry.Repaired)
	}
	if len(dry.RepairedIDs) != 1 || dry.RepairedIDs[0] != string(spaceID)+"/"+trackerID {
		t.Errorf("dry run RepairedIDs = %v, want [%s/%s]", dry.RepairedIDs, spaceID, trackerID)
	}

	// The record must still be broken: a dry run writes nothing.
	if got := readTracker(t, ctx, db, spaceID, trackerID); got.Validate() == nil {
		t.Fatal("dry run persisted a repair; it must not write")
	}

	// The real run then reports the same thing and does persist it.
	live, err := migrations.RepairStandardTrackerMaterialisation(ctx, db)
	if err != nil {
		t.Fatalf("real run: %v", err)
	}
	if live.Repaired != dry.Repaired || len(live.RepairedIDs) != len(dry.RepairedIDs) {
		t.Errorf("real run (%d, %v) disagrees with dry run (%d, %v)",
			live.Repaired, live.RepairedIDs, dry.Repaired, dry.RepairedIDs)
	}
	if got := readTracker(t, ctx, db, spaceID, trackerID); got.Validate() != nil {
		t.Errorf("real run did not repair the record: %v", got.Validate())
	}
}
