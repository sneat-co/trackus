package dbo4trackus

import (
	"fmt"
	"time"

	"github.com/strongo/validation"
)

type ChunkDbo struct {
	FirstTS time.Time         `json:"firstTS" firestore:"firstTS"`
	LastTS  time.Time         `json:"lastTS" firestore:"lastTS"`
	Entries []TrackerPointDbo `json:"entries" firestore:"entries"`
}

func (v *ChunkDbo) Validate() error {
	if v.FirstTS.IsZero() {
		return validation.NewErrRecordIsMissingRequiredField("firstTS")
	}
	if v.LastTS.IsZero() {
		return validation.NewErrRecordIsMissingRequiredField("lastTS")
	}
	if v.FirstTS.After(v.LastTS) {
		return validation.NewErrBadRecordFieldValue("firstTS", "must be before lastTS")
	}
	if len(v.Entries) == 0 {
		return validation.NewErrRecordIsMissingRequiredField("entries")
	}
	for i, entry := range v.Entries {
		if err := entry.Validate(); err != nil {
			return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries[%d]", i), err.Error())
		}
	}
	return nil
}
