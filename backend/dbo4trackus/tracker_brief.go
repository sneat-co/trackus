package dbo4trackus

import "fmt"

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
