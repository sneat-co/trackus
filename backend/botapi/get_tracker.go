// Copyright 2026 Sneat

package botapi

import (
	"context"
	"strconv"
	"time"

	"github.com/sneat-co/ext-trackus/backend/convo4trackus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// maxRecentEntries caps how many entries GetTracker returns, most-recent
// first — a conversational "show me my recent measurements" view has no use
// for a tracker's full history.
const maxRecentEntries = 20

// whenLayout formats an entry's timestamp for conversational display.
const whenLayout = "2006-01-02 15:04"

// GetTracker returns a tracker and its recent entries over
// facade4trackus.GetTracker.
//
// It also fetches the space's Trackus module entry via
// facade4trackus.GetTrackusSpace purely to work around a gap in
// facade4trackus.GetTracker's own data: a standard tracker's raw Tracker
// record has no reliable ValueType/NumberKind/UnitOfMeasure until the space
// module's cached brief is consulted too — see trackerMeta's doc comment.
// This lookup is best-effort: if it fails (e.g. the module entry does not
// exist for some reason even though the tracker does), GetTracker still
// succeeds using whatever entry-type metadata the raw tracker record itself
// carries, rather than failing an otherwise-successful read.
//
// facade4trackus.GetTracker takes no user/contact identity and returns every
// entity ref's entries together, so this reports entries across ALL
// entities the tracker knows about (not filtered to the caller's own
// contact) sorted most-recent-first. userID is accepted to satisfy
// convo4trackus.Port and is available for a future per-caller filter, but is
// not used to filter today: doing so would require resolving it to a
// contact ID via facade4trackus.GetContactBriefs, which the task driving
// this implementation did not ask for and which would silently change what
// "recent entries" means for a tracker shared by more than one contact.
// Flagged here rather than guessed silently.
func (Port) GetTracker(ctx context.Context, _, spaceID, trackerID string) (convo4trackus.Tracker, error) {
	tracker, err := facade4trackus.GetTracker(ctx, coretypes.SpaceID(spaceID), trackerID)
	if err != nil {
		return convo4trackus.Tracker{}, err
	}
	var briefs map[string]*dbo4trackus.TrackerBrief
	if trackusSpace, spaceErr := facade4trackus.GetTrackusSpace(ctx, coretypes.SpaceID(spaceID)); spaceErr == nil {
		briefs = trackusSpace.Data.Trackers
	}
	entryType, title := trackerMeta(trackerID, tracker.Data, briefs)
	return convo4trackus.Tracker{
		TrackerID: trackerID,
		Title:     title,
		Unit:      string(entryType.UnitOfMeasure),
		Entries:   recentEntries(tracker.Data, entryType.ValueType),
	}, nil
}

// recentEntries flattens every entity ref's entries into one most-recent-
// first slice, capped to maxRecentEntries. valueType comes from trackerMeta
// rather than data.ValueType directly — see GetTracker's doc comment.
func recentEntries(data *dbo4trackus.TrackerDbo, valueType dbo4trackus.ValueType) []convo4trackus.Entry {
	var all []dbo4trackus.TrackerPointBriefAndID
	for entityRef := range data.Entries {
		all = append(all, data.GetEntries(coretypes.EntityRef(entityRef))...)
	}
	// SortEntryBriefsByTimeStamp sorts ascending (oldest first), falling back to
	// parsing the entry ID as a UnixMilli server timestamp when TimeStamp is
	// zero — the same fallback GetTracker's own storage layer uses.
	_ = dbo4trackus.SortEntryBriefsByTimeStamp(all)

	limit := len(all)
	if limit > maxRecentEntries {
		limit = maxRecentEntries
	}
	entries := make([]convo4trackus.Entry, 0, limit)
	for i := len(all) - 1; i >= 0 && len(entries) < limit; i-- {
		entries = append(entries, convo4trackus.Entry{
			When:  formatWhen(all[i]),
			Value: entryValue(valueType, all[i].Brief),
		})
	}
	return entries
}

func formatWhen(entry dbo4trackus.TrackerPointBriefAndID) string {
	t := entry.Brief.TimeStamp
	if t.IsZero() {
		if ms, err := strconv.ParseInt(entry.ID, 10, 64); err == nil {
			t = time.UnixMilli(ms)
		}
	}
	if t.IsZero() {
		return ""
	}
	return t.Format(whenLayout)
}

// entryValue reads the field matching the tracker's own declared value type,
// mirroring the switch in facade4trackus's addTrackerPointTx, rather than
// picking whichever field happens to be non-zero (a legitimate float
// measurement of exactly 0 would otherwise be misread as an int).
func entryValue(valueType dbo4trackus.ValueType, brief dbo4trackus.TrackerPointBrief) convo4trackus.Value {
	if valueType == dbo4trackus.ValueTypeFloat {
		return convo4trackus.FloatValue(brief.FloatValue)
	}
	return convo4trackus.IntValue(brief.IntValue)
}
