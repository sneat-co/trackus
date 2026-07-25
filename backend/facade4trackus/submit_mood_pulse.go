package facade4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

// moodPulseTrackerID returns the standard tracker ID that holds pulses for a ritual type.
func moodPulseTrackerID(rt dbo4trackus.RitualType) string {
	return const4trackus.MoodPulseTrackerIDByRitualType[string(rt)]
}

// resolveCallerContactID loads the contactus space in the transaction and maps the caller's
// user ID to their contact ID, enforcing space membership.
func resolveCallerContactID(ctx context.Context, tx dal.ReadwriteTransaction, spaceID coretypes.SpaceID, userID string) (string, error) {
	if userID == "" {
		return "", fmt.Errorf("%w: authentication is required", facade.ErrUnauthorized)
	}
	contactID, err := contactIDByUser(ctx, tx, spaceID, userID)
	if err != nil {
		return "", fmt.Errorf("resolve caller contact: %w", err)
	}
	if contactID == "" {
		return "", fmt.Errorf("%w: user is not a member of the space", facade.ErrUnauthorized)
	}
	return contactID, nil
}

// SubmitMoodPulse records or upserts the caller's mood pulse for a ritual session as a
// Tracker Point through the trackus engine (REQ pulse-step-over-trackus). One point per
// participant per session; resubmit overwrites. Rejected when the ritual type's mode is disabled.
func SubmitMoodPulse(ctx facade.ContextWithUser, request dto4trackus.SubmitMoodPulseRequest) (response dto4trackus.SubmitMoodPulseResponse, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	trackerRequest := newMoodPulseTrackerRequest(request.SpaceID, request.RitualType)
	err = runTrackerWorker(ctx, trackerRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackerWorkerParams) error {
			resp, err := submitMoodPulseTx(ctx, request, tx, params)
			response = resp
			return err
		})
	if err != nil {
		return dto4trackus.SubmitMoodPulseResponse{}, err
	}
	return response, nil
}

func submitMoodPulseTx(
	ctx context.Context,
	request dto4trackus.SubmitMoodPulseRequest,
	tx dal.ReadwriteTransaction,
	params *dal4trackus.TrackerWorkerParams,
) (response dto4trackus.SubmitMoodPulseResponse, err error) {
	// Config gate: reject when the ritual type's pulse mode is disabled (REQ three-mode-config).
	if err = params.GetRecords(ctx, tx); err != nil {
		return
	}
	if mode := effectiveModeFromModule(params.SpaceModuleEntry.Data, request.RitualType); mode == dbo4trackus.PulseModeDisabled {
		err = fmt.Errorf("%w: mood pulse is disabled for ritual type %q in this space",
			facade.ErrBadRequest, request.RitualType)
		return
	}

	// Auto-create the standard mood-pulse tracker on first submission.
	if !params.Tracker.Record.Exists() {
		trackerBrief := GetStandardTrackerBrief(params.Tracker.ID)
		params.Tracker.Data.TrackerBase = trackerBrief.TrackerBase
		params.Tracker.Data.WithTrackerEntryType = trackerBrief.WithTrackerEntryType
		params.Tracker.Data.Status = dbo4trackus.TrackerStatusActive
		params.Tracker.Record.MarkAsChanged()
		if params.SpaceModuleEntry.Data.Trackers == nil {
			params.SpaceModuleEntry.Data.Trackers = make(map[string]*dbo4trackus.TrackerBrief, 1)
		}
		params.SpaceModuleEntry.Data.Trackers[params.Tracker.ID] = trackerBrief
		params.SpaceModuleEntry.Record.MarkAsChanged()
	}

	contactID, err := resolveCallerContactID(ctx, tx, request.SpaceID, params.UserID())
	if err != nil {
		return
	}

	entityRef := coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), contactID)
	brief := dbo4trackus.TrackerPointBrief{
		IntValue:  request.MoodValue,
		TimeStamp: params.Started,
	}
	trackerUpdate := params.Tracker.Data.UpsertSessionEntry(entityRef, request.SessionID, brief)
	params.TrackerUpdates = append(params.TrackerUpdates, trackerUpdate)
	params.Tracker.Record.MarkAsChanged()

	response.MoodValue = request.MoodValue
	response.Submitted = true
	return response, nil
}

// effectiveModeFromModule reads the effective pulse mode from a loaded trackus space module record.
func effectiveModeFromModule(data *dbo4trackus.TrackusSpaceDbo, rt dbo4trackus.RitualType) dbo4trackus.PulseMode {
	if data == nil || data.RitualPulse == nil {
		return dbo4trackus.DefaultPulseMode
	}
	return data.RitualPulse.EffectiveMode(rt)
}
