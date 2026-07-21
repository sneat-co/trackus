package facade4trackus

import (
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func ArchiveTracker(ctx facade.ContextWithUser, request dto4trackus.TrackerRequest) (err error) {
	if err = request.Validate(); err != nil {
		return
	}
	return runTrackerWorker(ctx, request, archiveTrackerTx)
}

func archiveTrackerTx(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) (err error) {
	if err = params.GetRecords(ctx, tx); err != nil {
		return
	}
	if trackusSpaceErr := params.SpaceModuleEntry.Record.Error(); trackusSpaceErr != nil && !record.IsNotFound(trackusSpaceErr) {
		return fmt.Errorf("failed to get trackus space record: %w", trackusSpaceErr)
	}
	if params.SpaceModuleEntry.Record.Exists() || const4trackus.IsStandardTrackerID(params.Tracker.ID) {
		trackerBrief, isActiveTracker := params.SpaceModuleEntry.Data.Trackers[params.Tracker.ID]
		if isActiveTracker {
			// Make the changes to the trackus space record to remove brief of the tracker
			delete(params.SpaceModuleEntry.Data.Trackers, params.Tracker.ID)

			// Signal to the tx worker we've changed the record data
			params.SpaceModuleEntry.Record.MarkAsChanged()

			// Add updates to the list of updates to be applied to existing record
			params.SpaceModuleUpdates = append(params.SpaceModuleUpdates,
				update.DeleteByFieldPath("trackers", params.Tracker.ID))
		}
		_, isArchivedTracker := params.SpaceModuleEntry.Data.ArchivedTrackers[params.Tracker.ID]
		if !isArchivedTracker {
			if trackerBrief == nil && const4trackus.IsStandardTrackerID(params.Tracker.ID) {
				if trackerBrief = getStandardTrackerBrief(params.Tracker.ID); trackerBrief == nil {
					err = fmt.Errorf("failed to get standard tracker brief for ID=%s", params.Tracker.ID)
					return err
				}
			}
			if trackerBrief != nil {
				// Make the changes to the trackus space record to add brief of the tracker to the archived trackers
				if params.SpaceModuleEntry.Data.ArchivedTrackers == nil {
					params.SpaceModuleEntry.Data.ArchivedTrackers = make(map[string]*dbo4trackus.TrackerBrief, 1)
				}
				params.SpaceModuleEntry.Data.ArchivedTrackers[params.Tracker.ID] = trackerBrief

				// Signal to the tx worker we've changed the record data
				params.SpaceModuleEntry.Record.MarkAsChanged()

				// Add updates to the list of updates to be applied to existing record
				params.SpaceModuleUpdates = append(params.SpaceModuleUpdates,
					update.ByFieldPath([]string{"archivedTrackers", params.Tracker.ID}, trackerBrief))
			}
		}
	}
	if params.Tracker.Record.Exists() && params.Tracker.Data.Status != dbo4trackus.TrackerStatusArchived {
		// Make the changes to the tracker record
		params.Tracker.Data.Status = dbo4trackus.TrackerStatusArchived

		// Signal to the tx worker we've changed the record data
		params.Tracker.Record.MarkAsChanged()

		// Add updates to the list of updates to be applied to existing record
		params.TrackerUpdates = append(params.TrackerUpdates,
			update.ByFieldName("status", params.Tracker.Data.Status))
	}
	return err
}
