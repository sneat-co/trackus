package dbo4trackus

import "fmt"

// TrackerBrief is the denormalised header of a tracker, held in
// TrackusSpaceDbo.Trackers so a "your trackers" screen costs ONE read instead of
// one per tracker. Firestore has no joins and charges per document read, so the
// list view never touches the tracker documents at all. Measurements are NOT
// duplicated here — they live once, on the tracker record.
//
// WithTrackerEntryType is here deliberately, and it is worth being explicit
// about why, because it is not display metadata: it decides how a stored number
// is INTERPRETED (int vs float, summable vs absolute, unit of measure). Keeping
// it on the brief means a client can render a tracker's last value correctly
// from the space document alone.
//
// It is also forward-looking. The brief is expected to gain the last
// measurement, at which point the value type is required alongside it to be of
// any use. Storing it now means that extension needs no data migration later —
// which is the right trade, given a migration is exactly what the last gap in
// this struct's population cost us (see MaterialiseTracker).
//
// The price of denormalisation is that two writers must stay in step. Do not
// populate this map by hand: MaterialiseTracker writes the brief and the record
// together and validates the result.
type TrackerBrief struct {
	TrackerBase
	WithTrackerEntryType
	//WithTrackerEntryBriefs // Originally was needed for Group trackers summary but decided to simplify
}

func (v *TrackerBrief) Validate() error {
	if err := v.TrackerBase.Validate(); err != nil {
		return fmt.Errorf("not valid TrackerBrief.TrackerBase: %w", err)
	}
	if err := v.WithTrackerEntryType.Validate(); err != nil {
		return fmt.Errorf("not valid TrackerBrief.TrackerBase: %w", err)
	}
	//if err := v.WithTrackerEntryBriefs.Validate(); err != nil {
	//	return fmt.Errorf("not valid TrackerBrief.TrackerBase: %w", err)
	//}
	return nil
}
