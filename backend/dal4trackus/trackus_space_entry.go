package dal4trackus

import (
	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/dalgo/record"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

type TrackusSpaceEntry = record.DataWithID[coretypes.ExtID, *dbo4trackus.TrackusSpaceDbo]

func NewTrackusSpaceKey(spaceID coretypes.SpaceID) *dal.Key {
	return dbo4spaceus.NewSpaceModuleKey(spaceID, const4trackus.ExtensionID)
}

func NewTrackusSpaceEntry(spaceID coretypes.SpaceID) TrackusSpaceEntry {
	return NewTrackusSpaceEntryWithData(spaceID, new(dbo4trackus.TrackusSpaceDbo))
}

func NewTrackusSpaceEntryWithData(spaceID coretypes.SpaceID, data *dbo4trackus.TrackusSpaceDbo) TrackusSpaceEntry {
	return dbo4spaceus.NewSpaceModuleEntry(spaceID, const4trackus.ExtensionID, data)
}
