package dal4trackus

import (
	dalrecord "github.com/dal-go/record"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

type ChunkEntry = dalrecord.DataWithID[string, *dbo4trackus.ChunkDbo]

func NewChunkKey(spaceID coretypes.SpaceID, trackerID, chunkID string) *dalrecord.Key {
	trunkKey := NewTrackerKey(spaceID, trackerID)
	return dalrecord.NewKeyWithParentAndID(trunkKey, const4trackus.ChunksCollection, chunkID)
}

func NewChunkEntry(spaceID coretypes.SpaceID, trackerID, chunkID string) ChunkEntry {
	return NewChunkEntryWithData(spaceID, trackerID, chunkID, new(dbo4trackus.ChunkDbo))
}

func NewChunkEntryWithData(spaceID coretypes.SpaceID, trackerID, chunkID string, data *dbo4trackus.ChunkDbo) (tracker ChunkEntry) {
	key := NewChunkKey(spaceID, trackerID, chunkID)
	tracker.ID = trackerID
	tracker.FullID = string(spaceID) + ":" + trackerID + ":" + chunkID
	tracker.Key = key
	tracker.Data = data
	tracker.Record = dalrecord.NewRecordWithData(key, data)
	return
}
