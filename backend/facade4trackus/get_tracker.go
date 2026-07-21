package facade4trackus

import (
	"context"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
)

func GetTracker(ctx context.Context, spaceID coretypes.SpaceID, trackerID string) (tracker dal4trackus.TrackerEntry, err error) {
	var db dal.DB
	if db, err = facade.GetSneatDB(ctx); err != nil {
		return
	}
	tracker = dal4trackus.NewTrackerEntry(spaceID, trackerID)
	if err = db.Get(ctx, tracker.Record); err != nil {
		return
	}
	return
}
