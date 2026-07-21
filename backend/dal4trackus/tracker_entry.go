package dal4trackus

import (
	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/record"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/strongo/validation"
)

type TrackerEntry record.DataWithID[string, *dbo4trackus.TrackerDbo]

func (v TrackerEntry) Validate() error {
	if !const4trackus.IsStandardTrackerID(v.ID) && v.Data.Title == "" {
		return validation.NewErrBadRecordFieldValue("title", "empty value for non-standard tracker")
	}
	return v.Data.Validate()
}

func NewTrackerKey(spaceID coretypes.SpaceID, trackerID string) *dal.Key {
	if trackerID == "" {
		return dbo4spaceus.NewSpaceModuleItemIncompleteKey[string](spaceID, const4trackus.ExtensionID, const4trackus.TrackersCollection)
	}
	return dbo4spaceus.NewSpaceModuleItemKey(spaceID, const4trackus.ExtensionID, const4trackus.TrackersCollection, trackerID)
}

func NewTrackerEntry(spaceID coretypes.SpaceID, trackerID string) TrackerEntry {
	return NewTrackerEntryWithData(spaceID, trackerID, new(dbo4trackus.TrackerDbo))
}

func NewTrackerEntryWithData(spaceID coretypes.SpaceID, trackerID string, data *dbo4trackus.TrackerDbo) (tracker TrackerEntry) {
	key := NewTrackerKey(spaceID, trackerID)
	if trackerID != "" {
		tracker.ID = trackerID
		tracker.FullID = string(spaceID) + ":" + trackerID
	}
	tracker.Key = key
	tracker.Data = data
	tracker.Record = dal.NewRecordWithData(key, data)
	return
}
