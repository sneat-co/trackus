// Copyright 2026 Sneat

package botapi

import (
	"context"
	"strconv"
	"time"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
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

// GetTracker returns a tracker and the CALLING user's own recent entries
// over facade4trackus.GetTracker.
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
// Entries are scoped to userID's own Contactus contact, resolved via
// facade4trackus.ResolveCallerContactID — the same resolution
// facade4trackus.AddTrackerPoint performs when a caller tracks their own
// contact. This is deliberate: a conversational "how many push-ups have I
// done?" question is first-person. facade4trackus.GetTracker itself returns
// every entity ref's entries together (a tracker shared by a family merges
// everyone's measurements into one list), so without this filter a shared
// tracker would answer "I" with the whole household's total. If the caller
// has no contact in this space, ResolveCallerContactID returns "" and this
// method returns the caller's own (empty) view rather than falling back to
// everyone's entries — never silently widen a first-person question to
// other people's data.
func (Port) GetTracker(ctx context.Context, userID, spaceID, trackerID string) (convo4trackus.Tracker, error) {
	tracker, err := facade4trackus.GetTracker(ctx, coretypes.SpaceID(spaceID), trackerID)
	if err != nil {
		return convo4trackus.Tracker{}, err
	}
	var briefs map[string]*dbo4trackus.TrackerBrief
	if trackusSpace, spaceErr := facade4trackus.GetTrackusSpace(ctx, coretypes.SpaceID(spaceID)); spaceErr == nil {
		briefs = trackusSpace.Data.Trackers
	}
	entryType, title := trackerMeta(trackerID, tracker.Data, briefs)

	contactID, err := facade4trackus.ResolveCallerContactID(ctx, coretypes.SpaceID(spaceID), userID)
	if err != nil {
		return convo4trackus.Tracker{}, err
	}

	return convo4trackus.Tracker{
		TrackerID: trackerID,
		Title:     title,
		Unit:      string(entryType.UnitOfMeasure),
		Entries:   callerEntries(tracker.Data, entryType.ValueType, contactID),
	}, nil
}

// callerEntries returns valueType-typed, most-recent-first entries for
// exactly one contact's entity ref, capped to maxRecentEntries. contactID ==
// "" (the caller has no contact in this space) deliberately yields no
// entries rather than every contact's — see GetTracker's doc comment.
// valueType comes from trackerMeta rather than data.ValueType directly —
// see trackerMeta's doc comment.
func callerEntries(data *dbo4trackus.TrackerDbo, valueType dbo4trackus.ValueType, contactID string) []convo4trackus.Entry {
	if contactID == "" {
		return nil
	}
	entityRef := coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), contactID)
	all := data.GetEntries(entityRef)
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
