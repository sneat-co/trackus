package facade4trackus

import (
	"context"
	"testing"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func TestEffectiveModes(t *testing.T) {
	t.Run("nil_config_all_disabled", func(t *testing.T) {
		modes := effectiveModes(nil)
		if len(modes) != 2 {
			t.Fatalf("expected 2 modes, got %d", len(modes))
		}
		for rt, m := range modes {
			if m != dbo4trackus.PulseModeDisabled {
				t.Errorf("expected disabled for %q, got %q", rt, m)
			}
		}
	})
	t.Run("configured", func(t *testing.T) {
		cfg := &dbo4trackus.RitualPulseConfig{
			Modes: map[dbo4trackus.RitualType]dbo4trackus.PulseMode{
				dbo4trackus.RitualTypeRetro: dbo4trackus.PulseModeRequired,
			},
		}
		modes := effectiveModes(cfg)
		if modes[dbo4trackus.RitualTypeRetro] != dbo4trackus.PulseModeRequired {
			t.Errorf("expected retro required, got %q", modes[dbo4trackus.RitualTypeRetro])
		}
		if modes[dbo4trackus.RitualTypeStandup] != dbo4trackus.PulseModeDisabled {
			t.Errorf("expected standup disabled, got %q", modes[dbo4trackus.RitualTypeStandup])
		}
	})
}

func TestSetRitualPulseModeValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	_, err := SetRitualPulseMode(userCtx, dto4trackus.SetRitualPulseModeRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestGetRitualPulseConfigValidation(t *testing.T) {
	_, err := GetRitualPulseConfig(context.Background(), dto4trackus.GetRitualPulseConfigRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
}

func TestSetRitualPulseMode_UpsertsAndReports(t *testing.T) {
	orig := runTrackusSpaceWorker
	t.Cleanup(func() { runTrackusSpaceWorker = orig })

	var captured *dbo4trackus.TrackusSpaceDbo
	runTrackusSpaceWorker = func(ctx facade.ContextWithUser, request dto4spaceus.SpaceRequest, worker dal4trackus.TrackusModuleWorker) error {
		params := buildTrackusSpaceWorkerParams(request.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
		if err := worker(ctx, minimalTx{}, params); err != nil {
			return err
		}
		captured = params.SpaceModuleEntry.Data
		return nil
	}

	userCtx := newTestUserCtx(context.Background(), "user1")
	resp, err := SetRitualPulseMode(userCtx, dto4trackus.SetRitualPulseModeRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		RitualType:   dbo4trackus.RitualTypeRetro,
		Mode:         dbo4trackus.PulseModeRequired,
	})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if resp.Modes[dbo4trackus.RitualTypeRetro] != dbo4trackus.PulseModeRequired {
		t.Errorf("expected retro required in response, got %q", resp.Modes[dbo4trackus.RitualTypeRetro])
	}
	if captured == nil || captured.RitualPulse == nil ||
		captured.RitualPulse.Modes[dbo4trackus.RitualTypeRetro] != dbo4trackus.PulseModeRequired {
		t.Errorf("expected persisted config to hold retro=required, got %+v", captured)
	}
}

func TestGetRitualPulseConfig_DBError(t *testing.T) {
	testContext := context.Background()
	testContext = facade.WithSneatDBProvider(testContext, func(_ context.Context) (dal.DB, error) { return nil, errTest })

	_, err := GetRitualPulseConfig(func() context.Context {
		return testContext
	}(), dto4trackus.GetRitualPulseConfigRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
	})
	if err == nil {
		t.Error("expected error when DB unavailable")
	}
}
