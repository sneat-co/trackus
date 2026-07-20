package dbo4trackus

import (
	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/record"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/unit"
)

type TrackusUserDbo struct {
	PreferredUnitsOfMeasure map[unit.Category]unit.OfMeasure `json:"preferredUnitsOfMeasure,omitempty" firestore:"preferredUnitsOfMeasure,omitempty"`
}

type TrackusUserEntry = record.DataWithID[string, *TrackusUserDbo]

func NewTrackusUserKey(userID string) *dal.Key {
	if userID == "" {
		panic("userID is empty value")
	}
	// The stable platform user parent key is users/<userID>. Owning this small
	// key construction avoids importing userus/dbo4userus and its bot-store
	// dependency into the extracted Trackus backend.
	userKey := dal.NewKeyWithID("users", userID)
	return dal.NewKeyWithParentAndID(userKey, "ext", const4trackus.ExtensionID)
}

func NewTrackusUserEntry(userID string) *TrackusUserEntry {
	key := NewTrackusUserKey(userID)
	entry := record.NewDataWithID(userID, key, new(TrackusUserDbo))
	return &entry
}
