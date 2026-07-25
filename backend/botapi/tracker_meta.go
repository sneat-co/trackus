// Copyright 2026 Sneat

package botapi

import (
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

// trackerMeta resolves a tracker's declared value type, number kind, unit and
// title from the most reliable source available, preferring the space module's
// cached TrackerBrief over the raw Tracker record.
//
// This exists for LEGACY DATA, not for a live defect. facade4trackus's
// addTrackerPointTx used to copy only TrackerBase onto the record when it
// auto-materialised a STANDARD tracker on first use, dropping
// WithTrackerEntryType (valueType, numberKind, unitOfMeasure) even though it
// wrote the full brief to the space module's cache in the same call. Such a
// record read back with no value type, so an int measurement could not be
// distinguished from a float and no running total could be computed. That is now
// fixed at source, and a regression test in facade4trackus asserts the
// materialised record satisfies its own Validate.
//
// Trackers materialised BEFORE that fix are still persisted with the gap, and
// nothing repairs them on read, so preferring the brief keeps them working.
// Remove this once those records have been migrated.
//
// Working around it here (by preferring the space module's brief, which is
// always available in-process from AddTrackerPoint's response and one extra
// facade4trackus.GetTrackusSpace call away for GetTracker) was judged safer
// than leaving botapi's callers to silently receive an empty unit and a
// mis-typed value; it was NOT fixed in facade4trackus itself because that
// package is outside this task's scope.
func trackerMeta(trackerID string, tracker *dbo4trackus.TrackerDbo, briefs map[string]*dbo4trackus.TrackerBrief) (entryType dbo4trackus.WithTrackerEntryType, title string) {
	title = tracker.Title
	entryType = tracker.WithTrackerEntryType
	if brief := briefs[trackerID]; brief != nil {
		if brief.Title != "" {
			title = brief.Title
		}
		if brief.WithTrackerEntryType.ValueType != "" {
			entryType = brief.WithTrackerEntryType
		}
	}
	if title == "" && const4trackus.IsStandardTrackerID(trackerID) {
		title = const4trackus.GetStandardTrackerTitle(trackerID)
	}
	return entryType, title
}
