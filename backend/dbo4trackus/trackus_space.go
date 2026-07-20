package dbo4trackus

import (
	"fmt"
	"strings"

	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/strongo/validation"
)

type TrackusSpaceDbo struct {
	ArchivedTrackers map[string]*TrackerBrief `json:"archivedTrackers,omitempty" firestore:"archivedTrackers,omitempty"`
	Trackers         map[string]*TrackerBrief `json:"trackers,omitempty" firestore:"trackers,omitempty"`
	// RitualPulse holds the per-ritual-type Moodometer pulse config for the space (REQ three-mode-config).
	RitualPulse *RitualPulseConfig `json:"ritualPulse,omitempty" firestore:"ritualPulse,omitempty"`
}

func (v *TrackusSpaceDbo) Validate() error {
	if len(v.Trackers) == 0 && len(v.ArchivedTrackers) == 0 && v.RitualPulse == nil {
		return validation.NewErrRecordIsMissingRequiredField("trackers&archivedTrackers&ritualPulse")
	}
	if v.RitualPulse != nil {
		if err := v.RitualPulse.Validate(); err != nil {
			return validation.NewErrBadRecordFieldValue("ritualPulse", err.Error())
		}
	}
	validateTrackers := func(fieldName string, trackers map[string]*TrackerBrief) error {
		for trackerID, tracker := range trackers {
			if err := tracker.Validate(); err != nil {
				return validation.NewErrBadRecordFieldValue(fmt.Sprintf("%s[%s]", fieldName, trackerID), err.Error())
			}
			if !const4trackus.IsStandardTrackerID(trackerID) && strings.TrimSpace(tracker.Title) == "" {
				return validation.NewErrBadRecordFieldValue(fmt.Sprintf("%s[%s].title", fieldName, trackerID), "empty value")
			}
		}
		return nil
	}
	if err := validateTrackers("trackers", v.Trackers); err != nil {
		return err
	}
	if err := validateTrackers("archivedTrackers", v.ArchivedTrackers); err != nil {
		return err
	}
	return nil
}
