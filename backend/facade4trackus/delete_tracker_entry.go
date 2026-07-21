package facade4trackus

import (
	"context"
	"slices"
	"strconv"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/coretypes"

	"github.com/sneat-co/sneat-go-core/facade"

	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func DeleteTrackerPoints(ctx facade.ContextWithUser, request dto4trackus.DeleteTrackerPointsRequest) (err error) {
	if err = request.Validate(); err != nil {
		return
	}
	return runTrackerWorker(ctx, request.TrackerRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (err error) {
			return deleteTrackerEntryTx(ctx, tx, request, params)
		},
	)
}

func deleteTrackerEntryTx(ctx context.Context, tx dal.ReadwriteTransaction, request dto4trackus.DeleteTrackerPointsRequest, params *dal4trackus.TrackerWorkerParams) (err error) {
	if err = params.GetRecords(ctx, tx); err != nil {
		return err
	}
	keepEntryBrief := func(id string, v dbo4trackus.TrackerPointBrief) bool {
		if slices.Contains(request.PointIDs, id) {
			return false
		}
		if v.TimeStamp.IsZero() {
			var ms int64
			if ms, err = strconv.ParseInt(id, 10, 64); err != nil {
				return true
			}
			v.TimeStamp = time.UnixMilli(ms)
		}
		if request.Date != "" && v.TimeStamp.Format("2006-01-02") == request.Date {
			return false
		}
		return true
	}
	deleteForEntity := func(entityRef coretypes.EntityRef) (err error) {
		if params.Tracker.Record.Exists() {
			if entries, ok := params.Tracker.Data.Entries[string(entityRef)]; ok {
				var removedCount int
				for id, entry := range entries {
					if !keepEntryBrief(id, entry) {
						delete(entries, id)
						params.TrackerUpdates = append(params.TrackerUpdates,
							update.DeleteByFieldPath("entries", string(entityRef), id))
						removedCount++
					}
				}
				if removedCount > 0 {
					params.Tracker.Record.MarkAsChanged()
				}
			}
		}
		return
	}

	if request.EntityRef != "" && len(request.PointIDs) == 0 {
		if request.Date == "" {
			if _, ok := params.Tracker.Data.Entries[string(request.EntityRef)]; ok {
				delete(params.Tracker.Data.Entries, string(request.EntityRef))
				params.TrackerUpdates = append(params.TrackerUpdates, update.DeleteByFieldPath("entries", string(request.EntityRef)))
				params.Tracker.Record.MarkAsChanged()
			}
		} else if err = deleteForEntity(request.EntityRef); err != nil {
			return
		}
	} else if request.EntityRef == "" && len(request.PointIDs) == 0 {
		for entityRef := range params.Tracker.Data.Entries {
			if err = deleteForEntity(coretypes.EntityRef(entityRef)); err != nil {
				return
			}
		}
	} else if err = deleteForEntity(request.EntityRef); err != nil {
		return
	}

	return nil
}
