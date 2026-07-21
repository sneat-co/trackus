package facade4trackus

import (
	"context"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
)

func GetTrackusSpace(ctx context.Context, spaceID coretypes.SpaceID) (space dal4trackus.TrackusSpaceEntry, err error) {
	var db dal.DB
	if db, err = facade.GetSneatDB(ctx); err != nil {
		return
	}
	space = dal4trackus.NewTrackusSpaceEntry(spaceID)
	if err = db.Get(ctx, space.Record); err != nil {
		return
	}
	return
}
