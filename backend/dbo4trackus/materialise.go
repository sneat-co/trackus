package dbo4trackus

import "fmt"

// MaterialiseTracker writes one tracker definition to BOTH places that must
// carry it: the tracker record itself and the space module's brief map.
//
// It exists because those two writes used to be hand-rolled side by side, and
// they drifted. Materialising a standard tracker copied the FULL brief to the
// space module but only TrackerBase to the record, leaving the record with no
// valueType, no numberKind and no status — a record that fails its own
// Validate(), and from which an int measurement is indistinguishable from a
// float on read. Every standard tracker created before that was fixed is
// affected, and a data migration was needed to repair them.
//
// The lesson was not "remember to copy the other fields" but "stop having two
// places where a caller can forget". One function now owns the whole
// materialisation, and it VALIDATES before returning — see the note below on
// why the write path could not previously catch its own mistake.
//
// dbo is the tracker record to populate; briefs is the space module's Trackers
// map (created if nil, so the caller need not). The returned map must be
// assigned back by the caller, because a nil map cannot be filled in place.
func MaterialiseTracker(
	trackerID string,
	brief *TrackerBrief,
	dbo *TrackerDbo,
	briefs map[string]*TrackerBrief,
) (map[string]*TrackerBrief, error) {
	if trackerID == "" {
		return briefs, fmt.Errorf("trackerID is required to materialise a tracker")
	}
	if brief == nil {
		return briefs, fmt.Errorf("no definition available for tracker %s", trackerID)
	}
	if dbo == nil {
		return briefs, fmt.Errorf("tracker record is required to materialise tracker %s", trackerID)
	}

	// The record carries the identity AND the measurement type: without the
	// latter, a stored number cannot be interpreted.
	dbo.TrackerBase = brief.TrackerBase
	dbo.WithTrackerEntryType = brief.WithTrackerEntryType
	if dbo.Status == "" {
		dbo.Status = TrackerStatusActive
	}

	// Validate BEFORE the caller persists. The original bug survived precisely
	// because nothing on this path called Validate, so an invalid record was
	// written without complaint; failing loudly here is what makes that class
	// of mistake impossible to repeat silently rather than merely unlikely.
	if err := dbo.Validate(); err != nil {
		return briefs, fmt.Errorf("refusing to materialise an invalid tracker %s: %w", trackerID, err)
	}

	if briefs == nil {
		briefs = make(map[string]*TrackerBrief, 1)
	}
	briefs[trackerID] = brief
	return briefs, nil
}
