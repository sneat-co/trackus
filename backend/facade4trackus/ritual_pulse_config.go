package facade4trackus

import (
	"context"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

// knownRitualTypes lists the ritual types whose effective mode is always reported.
var knownRitualTypes = []dbo4trackus.RitualType{
	dbo4trackus.RitualTypeStandup,
	dbo4trackus.RitualTypeRetro,
}

// effectiveModes returns the effective mode for every known ritual type, defaulting to disabled.
func effectiveModes(config *dbo4trackus.RitualPulseConfig) map[dbo4trackus.RitualType]dbo4trackus.PulseMode {
	modes := make(map[dbo4trackus.RitualType]dbo4trackus.PulseMode, len(knownRitualTypes))
	for _, rt := range knownRitualTypes {
		if config == nil {
			modes[rt] = dbo4trackus.DefaultPulseMode
		} else {
			modes[rt] = config.EffectiveMode(rt)
		}
	}
	return modes
}

// GetRitualPulseConfig returns the effective pulse modes for a space (REQ three-mode-config).
func GetRitualPulseConfig(ctx context.Context, request dto4trackus.GetRitualPulseConfigRequest) (response dto4trackus.RitualPulseConfigResponse, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	var space dal4trackus.TrackusSpaceEntry
	if space, err = GetTrackusSpace(ctx, request.SpaceID); err != nil && !record.IsNotFound(err) {
		return
	}
	err = nil
	response.Modes = effectiveModes(space.Data.RitualPulse)
	return
}

// SetRitualPulseMode updates one ritual type's pulse mode for a space (REQ three-mode-config).
// Changing the mode takes effect on subsequent reads with no code change.
func SetRitualPulseMode(ctx facade.ContextWithUser, request dto4trackus.SetRitualPulseModeRequest) (response dto4trackus.RitualPulseConfigResponse, err error) {
	if err = request.Validate(); err != nil {
		return
	}
	err = runTrackusSpaceWorker(ctx, request.SpaceRequest,
		func(ctx facade.ContextWithUser, tx dal.ReadwriteTransaction, params *dal4trackus.TrackusSpaceWorkerParams) error {
			if err := params.GetRecords(ctx, tx); err != nil {
				return err
			}
			data := params.SpaceModuleEntry.Data
			if data.RitualPulse == nil {
				data.RitualPulse = &dbo4trackus.RitualPulseConfig{}
			}
			if data.RitualPulse.Modes == nil {
				data.RitualPulse.Modes = make(map[dbo4trackus.RitualType]dbo4trackus.PulseMode, 1)
			}
			data.RitualPulse.Modes[request.RitualType] = request.Mode
			// Persist the whole ritualPulse map/value — never a positional field path.
			params.AddSpaceModuleUpdates(update.ByFieldPath([]string{"ritualPulse"}, data.RitualPulse))
			response.Modes = effectiveModes(data.RitualPulse)
			return nil
		})
	if err != nil {
		return dto4trackus.RitualPulseConfigResponse{}, err
	}
	return response, nil
}
