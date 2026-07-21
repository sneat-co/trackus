package dbo4trackus

import (
	dalrecord "github.com/dal-go/record"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/unit"
)

type TrackusUserDbo struct {
	PreferredUnitsOfMeasure map[unit.Category]unit.OfMeasure `json:"preferredUnitsOfMeasure,omitempty" firestore:"preferredUnitsOfMeasure,omitempty"`
}

type TrackusUserEntry = dalrecord.DataWithID[string, *TrackusUserDbo]

func NewTrackusUserKey(userID string) *dalrecord.Key {
	if userID == "" {
		panic("userID is empty value")
	}
	// The stable platform user parent key is users/<userID>. Owning this small
	// key construction avoids importing userus/dbo4userus and its bot-store
	// dependency into the extracted Trackus backend.
	userKey := dalrecord.NewKeyWithID("users", userID)
	return dalrecord.NewKeyWithParentAndID(userKey, "ext", const4trackus.ExtensionID)
}

func NewTrackusUserEntry(userID string) *TrackusUserEntry {
	key := NewTrackusUserKey(userID)
	entry := dalrecord.NewDataWithID(userID, key, new(TrackusUserDbo))
	return &entry
}
