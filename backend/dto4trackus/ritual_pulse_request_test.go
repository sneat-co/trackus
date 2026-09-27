package dto4trackus

import (
	"testing"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

func TestSetRitualPulseModeRequest_Validate(t *testing.T) {
	t.Run("invalid_space_request", func(t *testing.T) {
		r := SetRitualPulseModeRequest{}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error on empty SpaceRequest")
		}
	})

	t.Run("unknown_ritual_type", func(t *testing.T) {
		r := SetRitualPulseModeRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   "unknown",
			Mode:         dbo4trackus.PulseModeOptional,
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error on unknown ritual type")
		}
	})

	t.Run("unknown_pulse_mode", func(t *testing.T) {
		r := SetRitualPulseModeRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeStandup,
			Mode:         "unknown_mode",
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error on unknown pulse mode")
		}
	})

	t.Run("valid", func(t *testing.T) {
		r := SetRitualPulseModeRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeStandup,
			Mode:         dbo4trackus.PulseModeOptional,
		}
		if err := r.Validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestPulseSessionRequest_validate(t *testing.T) {
	t.Run("empty_space_request", func(t *testing.T) {
		r := pulseSessionRequest{}
		if err := r.validate(); err == nil {
			t.Fatal("expected error on empty space request")
		}
	})

	t.Run("unknown_ritual_type", func(t *testing.T) {
		r := pulseSessionRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   "invalid",
			SessionID:    "session1",
		}
		if err := r.validate(); err == nil {
			t.Fatal("expected error on unknown ritual type")
		}
	})

	t.Run("empty_session_id", func(t *testing.T) {
		r := pulseSessionRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeRetro,
			SessionID:    "  ",
		}
		if err := r.validate(); err == nil {
			t.Fatal("expected error on empty sessionID")
		}
	})

	t.Run("untrimmed_session_id", func(t *testing.T) {
		r := pulseSessionRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeRetro,
			SessionID:    " session1 ",
		}
		if err := r.validate(); err == nil {
			t.Fatal("expected error on untrimmed sessionID")
		}
	})

	t.Run("valid", func(t *testing.T) {
		r := pulseSessionRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeRetro,
			SessionID:    "session1",
		}
		if err := r.validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestSubmitMoodPulseRequest_Validate(t *testing.T) {
	t.Run("invalid_session_request", func(t *testing.T) {
		r := SubmitMoodPulseRequest{}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error on invalid pulseSessionRequest")
		}
	})

	t.Run("invalid_mood_value", func(t *testing.T) {
		r := SubmitMoodPulseRequest{
			pulseSessionRequest: pulseSessionRequest{
				SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
				RitualType:   dbo4trackus.RitualTypeStandup,
				SessionID:    "sess1",
			},
			MoodValue: 99,
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error on invalid mood value")
		}
	})

	t.Run("valid", func(t *testing.T) {
		r := SubmitMoodPulseRequest{
			pulseSessionRequest: pulseSessionRequest{
				SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
				RitualType:   dbo4trackus.RitualTypeStandup,
				SessionID:    "sess1",
			},
			MoodValue: 3,
		}
		if err := r.Validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestGetMoodPulseAggregateRequest_Validate(t *testing.T) {
	r := GetMoodPulseAggregateRequest{
		pulseSessionRequest: pulseSessionRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeStandup,
			SessionID:    "sess1",
		},
	}
	if err := r.Validate(); err != nil {
		t.Fatalf("unexpected error: %v", err)
	}

	rInvalid := GetMoodPulseAggregateRequest{}
	if err := rInvalid.Validate(); err == nil {
		t.Fatal("expected error on invalid request")
	}
}

func TestGetMyMoodPulseRequest_Validate(t *testing.T) {
	r := GetMyMoodPulseRequest{
		pulseSessionRequest: pulseSessionRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
			RitualType:   dbo4trackus.RitualTypeStandup,
			SessionID:    "sess1",
		},
	}
	if err := r.Validate(); err != nil {
		t.Fatalf("unexpected error: %v", err)
	}

	rInvalid := GetMyMoodPulseRequest{}
	if err := rInvalid.Validate(); err == nil {
		t.Fatal("expected error on invalid request")
	}
}
