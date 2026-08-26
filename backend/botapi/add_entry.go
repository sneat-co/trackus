// Copyright 2026 Sneat

package botapi

import (
	"context"
	"time"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// AddEntry records a measurement over facade4trackus.AddTrackerPoint.
//
// It always tracks by the acting user's own contact: TrackByKind is set to
// dbo4trackus.TrackByContact and TrackByID to the raw userID, never a
// resolved contact ID. facade4trackus.AddTrackerPoint recognises
// TrackByID == the caller's userID as "track the caller" and resolves it to
// their Contactus contact itself (see add_tracker_entry.go); this is also
// what lets a measurement land in a space that has never used Trackus,
// because the same code path materialises a STANDARD tracker (const4trackus
// IDs) on first use.
func (Port) AddEntry(ctx context.Context, userID string, request convo4trackus.AddEntryRequest) (convo4trackus.EntryResult, error) {
	timestamp, err := parseOptionalDate(request.Date)
	if err != nil {
		return convo4trackus.EntryResult{}, err
	}

	brief := dbo4trackus.TrackerPointBrief{TimeStamp: timestamp}
	if request.Value.IsFloat {
		brief.FloatValue = request.Value.Float
	} else {
		brief.IntValue = request.Value.Int
	}

	facadeRequest := facade4trackus.AddEntryRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: coretypes.SpaceID(request.SpaceID)},
			TrackerID:    request.TrackerID,
		},
		EntryID:           request.EntryID,
		TrackByKind:       dbo4trackus.TrackByContact,
		TrackByID:         userID,
		TrackerPointBrief: brief,
	}

	result, err := facade4trackus.AddTrackerPoint(contextWithUser(ctx, userID), facadeRequest)
	if err != nil {
		return convo4trackus.EntryResult{}, err
	}

	// facade4trackus.AddTrackerPoint resolves TrackByID (userID, above) to a
	// contact ID internally but does not report which one it picked back to
	// the caller, so the same resolution is repeated here via
	// ResolveCallerContactID to scope Total below. By the time AddTrackerPoint
	// has returned successfully, that resolution has already succeeded once
	// (inside the same transaction that just committed the entry), so this is
	// re-deriving an answer already known to exist, not a fresh authorization
	// decision.
	contactID, err := facade4trackus.ResolveCallerContactID(ctx, coretypes.SpaceID(request.SpaceID), userID)
	if err != nil {
		return convo4trackus.EntryResult{}, err
	}
	return entryResult(request.TrackerID, result, contactID), nil
}

// parseOptionalDate maps the port's optional ISO date onto a timestamp: an
// empty date means "now", matching the AddEntryRequest.Date doc comment.
func parseOptionalDate(date string) (time.Time, error) {
	if date == "" {
		return time.Now(), nil
	}
	return time.Parse(time.DateOnly, date)
}

// entryResult builds the port's presentation-only EntryResult from the
// facade's TrackerPointResult. It reads entry-type metadata via trackerMeta
// rather than straight off result.Tracker.Data — see trackerMeta's doc
// comment for why the raw tracker record alone is not reliable for a
// standard tracker's first entry.
//
// Total is the CALLING contact's own running total, not a sum across every
// entity the tracker knows about: EntryResult.Total answers "how many have I
// done", so a tracker shared by a family (e.g. a fuel-cost tracker) must not
// add other members' points into the caller's own number — the same
// first-person reasoning as GetTracker's entry scoping. contactID == "" (the
// caller has no contact in this space) yields a zero total rather than
// everyone's, for the same reason.
func entryResult(trackerID string, result facade4trackus.TrackerPointResult, contactID string) convo4trackus.EntryResult {
	entryType, title := trackerMeta(trackerID, result.Tracker.Data, result.TrackusSpace.Data.Trackers)
	entryRes := convo4trackus.EntryResult{
		EntryID:      result.Point.ID,
		TrackerID:    trackerID,
		TrackerTitle: title,
		Unit:         string(entryType.UnitOfMeasure),
	}
	if entryType.NumberKind == dbo4trackus.NumberKindSummable {
		entryRes.IsSummable = true
		entryRes.Total = sumContactEntries(result.Tracker.Data.Entries, contactID)
	}
	return entryRes
}

// sumContactEntries totals only the recorded points under contactID's own
// entity ref — see entryResult's doc comment for why. contactID == "" totals
// to 0 rather than summing every contact's entries.
func sumContactEntries(entries map[string]map[string]dbo4trackus.TrackerPointBrief, contactID string) float64 {
	if contactID == "" {
		return 0
	}
	entityRef := coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), contactID)
	var total float64
	for _, brief := range entries[string(entityRef)] {
		if brief.FloatValue != 0 {
			total += brief.FloatValue
		} else {
			total += float64(brief.IntValue)
		}
	}
	return total
}
