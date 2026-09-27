// Copyright 2026 Sneat

// Package migrations holds one-off, idempotent data-repair jobs for Trackus.
//
// There is no established migration / one-off-job convention elsewhere in
// this codebase to follow: no migrations/, repair/, backfill/, or dataFix/
// package, no `cmd/` entry point that scans records to fix them, and no
// admin HTTP endpoint or queue handler for this kind of bulk data repair.
// Rather than invent new invocation infrastructure (an HTTP admin route, a
// queue handler, a cron sweep) for a single repair job, this package is
// plain exported Go functions: run them from a one-off script, a REPL, or a
// short-lived `main.go` wired up at the time they are actually needed, using
// whatever facade.WithSneatDB(ctx, db)-configured context and dal.DB the
// caller already has for the target environment.
package migrations

import (
	"context"
	"fmt"
	"reflect"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// RepairResult summarises what RepairStandardTrackerMaterialisation did.
type RepairResult struct {
	// Scanned is the number of tracker records examined across all spaces.
	Scanned int
	// Repaired is the number of records that were missing valueType and
	// status, and were successfully fixed and re-validated.
	Repaired int
	// RepairedIDs holds "spaceID/trackerID" for every record repaired — or, in
	// a dry run, every record that WOULD be repaired. Populated in both modes
	// so a dry run reports exactly which documents a real run would write,
	// rather than only how many.
	RepairedIDs []string
	// Unrepairable holds "spaceID/trackerID" for any broken record this
	// migration found but could not fix — no standard-tracker brief and no
	// cached space-module brief to repair from, or the repaired record still
	// failed Validate(). Left completely untouched; needs manual
	// investigation. The migration never guesses field values.
	Unrepairable []string
}

// RepairStandardTrackerMaterialisation repairs Tracker records that were
// auto-materialised for a STANDARD tracker ID before the fix in
// facade4trackus's addTrackerPointTx (see backend/facade4trackus/
// add_tracker_entry.go, the standard-tracker branch): such a record copied
// only TrackerBase, leaving valueType, numberKind and status all unset, so it
// fails its own dbo4trackus.TrackerDbo.Validate and cannot tell an int
// measurement from a float on read.
//
// The correct data was never lost: the SAME transaction that materialised
// the broken record also wrote the complete TrackerBrief (with
// WithTrackerEntryType and an implicit active status) to the space module's
// own Trackers cache. This migration recovers from that cache — via
// facade4trackus.GetStandardTrackerBrief for a standard tracker ID (the
// current, authoritative definition, not the possibly-stale cached one), or
// the space module's own cached TrackerBrief for any other tracker ID — and
// writes the missing fields onto the tracker record, mirroring exactly what
// addTrackerPointTx now does when it materialises a tracker for the first
// time.
//
// Idempotent and safe to re-run: a tracker record that already satisfies its
// own Validate() is left completely untouched — read once (as part of the
// bulk scan below), never written, never opened in a transaction. Only
// records that are BOTH (a) currently failing Validate() AND (b) missing the
// specific valueType+status pair this historical bug always wiped together
// are candidates for repair, and a repair is only ever persisted if the
// result then satisfies Validate() — a record this migration cannot
// confidently fix is reported in RepairResult.Unrepairable and left exactly
// as found, never partially patched.
//
// Scans across ALL Trackus spaces via a single collection-group query over
// every `trackers` subcollection — that collection only ever appears nested
// under a space's Trackus module entry (spaces/{id}/ext/trackus/trackers),
// so this is inherently scoped to Trackus data with no extra filtering, and
// the caller does not need to enumerate space IDs itself.
func RepairStandardTrackerMaterialisation(ctx context.Context, db dal.DB) (result RepairResult, err error) {
	return RepairStandardTrackerMaterialisationWithOptions(ctx, db, RepairOptions{})
}

// RepairOptions configures a repair run.
type RepairOptions struct {
	// DryRun reports what a real run would change WITHOUT writing anything.
	// Every decision — which records are broken, which brief repairs them,
	// whether the repaired record satisfies Validate() — is made identically;
	// only the final write is skipped. That is deliberate: a dry run whose
	// analysis differed from the real run would be worse than no dry run,
	// because it would build false confidence before a production mutation.
	DryRun bool
}

var readAllTrackerRecords = allTrackerRecords

// RepairStandardTrackerMaterialisationWithOptions is
// RepairStandardTrackerMaterialisation with explicit options — notably
// RepairOptions.DryRun, for assessing a production database before mutating it.
func RepairStandardTrackerMaterialisationWithOptions(
	ctx context.Context, db dal.DB, options RepairOptions,
) (result RepairResult, err error) {
	trackerRecords, err := readAllTrackerRecords(ctx, db)
	if err != nil {
		return result, fmt.Errorf("failed to list tracker records across all spaces: %w", err)
	}
	result.Scanned = len(trackerRecords)

	// Cache each space's module briefs so a space with several broken custom
	// trackers only pays for one extra Get.
	moduleBriefs := make(map[coretypes.SpaceID]map[string]*dbo4trackus.TrackerBrief)

	for _, rec := range trackerRecords {
		data, ok := rec.Data().(*dbo4trackus.TrackerDbo)
		if !ok || data == nil {
			continue
		}
		if data.Validate() == nil {
			continue // already valid: never touched, per the idempotency contract above.
		}
		if data.ValueType != "" || data.Status != "" {
			// Failing Validate() for some OTHER reason: this historical bug always
			// wiped valueType and status together, so this record is out of scope
			// for this migration — leave it alone rather than guess at an
			// unrelated fix.
			continue
		}

		trackerKey := rec.Key()
		trackerID, _ := trackerKey.ID.(string)
		spaceID := spaceIDFromTrackerKey(trackerKey)
		if trackerID == "" || spaceID == "" {
			continue
		}

		brief, briefErr := standardOrCachedBrief(ctx, db, moduleBriefs, spaceID, trackerID)
		if briefErr != nil {
			return result, fmt.Errorf("failed to resolve repair brief for %s/%s: %w", spaceID, trackerID, briefErr)
		}
		if brief == nil {
			result.Unrepairable = append(result.Unrepairable, string(spaceID)+"/"+trackerID)
			continue
		}

		data.WithTrackerEntryType = brief.WithTrackerEntryType
		if data.Status == "" {
			data.Status = dbo4trackus.TrackerStatusActive
		}
		if data.Validate() != nil {
			// The brief did not fully explain the gap: never persist a record
			// that still fails its own contract.
			result.Unrepairable = append(result.Unrepairable, string(spaceID)+"/"+trackerID)
			continue
		}

		result.RepairedIDs = append(result.RepairedIDs, string(spaceID)+"/"+trackerID)
		if options.DryRun {
			// Counted as repaired so a dry run's numbers match what a real run
			// would report; nothing is written.
			result.Repaired++
			continue
		}
		if txErr := db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
			return tx.Set(ctx, rec)
		}); txErr != nil {
			return result, fmt.Errorf("failed to persist repaired tracker %s/%s: %w", spaceID, trackerID, txErr)
		}
		result.Repaired++
	}
	return result, nil
}

// allTrackerRecords reads every Tracker record across every space via a
// collection-group query, preserving each record's full key (so its owning
// space and tracker ID can be recovered from the key's parent chain — see
// spaceIDFromTrackerKey).
func allTrackerRecords(ctx context.Context, db dal.DB) ([]record.Record, error) {
	q := dal.From(dal.NewRootCollectionRef(const4trackus.TrackersCollection, "")).
		NewQuery().
		SelectIntoRecord(func() record.Record {
			// SetError(nil) marks the record ready: the query engine reads record
			// data before retrieval, and would otherwise panic on access.
			return record.NewRecordWithData(
				record.NewIncompleteKey(const4trackus.TrackersCollection, reflect.String, nil),
				new(dbo4trackus.TrackerDbo),
			).SetError(nil)
		})
	return dal.ExecuteQueryAndReadAllToRecords(ctx, q, db)
}

// standardOrCachedBrief resolves the correct WithTrackerEntryType for
// trackerID: the authoritative standard-tracker definition for a STANDARD
// ID, or the space module's own cached TrackerBrief (fetched once per space
// and cached in moduleBriefs) for anything else. Returns a nil brief, nil
// error when neither source has one — the caller's signal to record
// trackerID as unrepairable rather than guess.
func standardOrCachedBrief(
	ctx context.Context,
	db dal.DB,
	moduleBriefs map[coretypes.SpaceID]map[string]*dbo4trackus.TrackerBrief,
	spaceID coretypes.SpaceID,
	trackerID string,
) (*dbo4trackus.TrackerBrief, error) {
	if const4trackus.IsStandardTrackerID(trackerID) {
		return facade4trackus.GetStandardTrackerBrief(trackerID), nil
	}
	briefs, cached := moduleBriefs[spaceID]
	if !cached {
		spaceEntry := dal4trackus.NewTrackusSpaceEntry(spaceID)
		if getErr := db.Get(ctx, spaceEntry.Record); getErr != nil && !record.IsNotFound(getErr) {
			return nil, fmt.Errorf("failed to get trackus space module entry for %s: %w", spaceID, getErr)
		}
		briefs = spaceEntry.Data.Trackers
		moduleBriefs[spaceID] = briefs
	}
	return briefs[trackerID], nil
}

// spaceIDFromTrackerKey extracts the owning space ID from a Tracker key
// (/spaces/{spaceID}/ext/trackus/trackers/{trackerID}). Returns "" when the
// key does not carry the expected parent chain.
func spaceIDFromTrackerKey(trackerKey *record.Key) coretypes.SpaceID {
	extKey := trackerKey.Parent() // ext/trackus
	if extKey == nil {
		return ""
	}
	spaceKey := extKey.Parent() // spaces/{spaceID}
	if spaceKey == nil {
		return ""
	}
	spaceID, _ := spaceKey.ID.(string)
	return coretypes.SpaceID(spaceID)
}
