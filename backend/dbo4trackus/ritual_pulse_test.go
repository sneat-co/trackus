package dbo4trackus

import "testing"

func TestIsKnownRitualType(t *testing.T) {
	for _, rt := range []RitualType{RitualTypeStandup, RitualTypeRetro} {
		if !IsKnownRitualType(rt) {
			t.Errorf("expected %q to be known", rt)
		}
	}
	if IsKnownRitualType("planning") {
		t.Error("expected unknown ritual type to be rejected")
	}
}

func TestIsKnownPulseMode(t *testing.T) {
	for _, m := range []PulseMode{PulseModeDisabled, PulseModeOptional, PulseModeRequired} {
		if !IsKnownPulseMode(m) {
			t.Errorf("expected %q to be known", m)
		}
	}
	if IsKnownPulseMode("paused") {
		t.Error("expected unknown pulse mode to be rejected")
	}
}

func TestRitualPulseConfig_EffectiveMode(t *testing.T) {
	t.Run("nil_modes_default_disabled", func(t *testing.T) {
		var c RitualPulseConfig
		if got := c.EffectiveMode(RitualTypeRetro); got != PulseModeDisabled {
			t.Errorf("expected default disabled, got %q", got)
		}
	})
	t.Run("empty_value_default_disabled", func(t *testing.T) {
		c := RitualPulseConfig{Modes: map[RitualType]PulseMode{RitualTypeRetro: ""}}
		if got := c.EffectiveMode(RitualTypeRetro); got != PulseModeDisabled {
			t.Errorf("expected default disabled, got %q", got)
		}
	})
	t.Run("configured_value", func(t *testing.T) {
		c := RitualPulseConfig{Modes: map[RitualType]PulseMode{RitualTypeRetro: PulseModeRequired}}
		if got := c.EffectiveMode(RitualTypeRetro); got != PulseModeRequired {
			t.Errorf("expected required, got %q", got)
		}
		if got := c.EffectiveMode(RitualTypeStandup); got != PulseModeDisabled {
			t.Errorf("expected default disabled for unconfigured type, got %q", got)
		}
	})
}

func TestRitualPulseConfig_Validate(t *testing.T) {
	t.Run("valid", func(t *testing.T) {
		c := RitualPulseConfig{Modes: map[RitualType]PulseMode{RitualTypeStandup: PulseModeOptional}}
		if err := c.Validate(); err != nil {
			t.Errorf("unexpected error: %v", err)
		}
	})
	t.Run("unknown_ritual_type", func(t *testing.T) {
		c := RitualPulseConfig{Modes: map[RitualType]PulseMode{"planning": PulseModeOptional}}
		if err := c.Validate(); err == nil {
			t.Error("expected error for unknown ritual type")
		}
	})
	t.Run("unknown_mode", func(t *testing.T) {
		c := RitualPulseConfig{Modes: map[RitualType]PulseMode{RitualTypeRetro: "paused"}}
		if err := c.Validate(); err == nil {
			t.Error("expected error for unknown mode")
		}
	})
}

func TestMoodScale(t *testing.T) {
	if IsValidMoodValue(0) || IsValidMoodValue(6) {
		t.Error("out-of-range mood values must be invalid")
	}
	for v := MoodMinValue; v <= MoodMaxValue; v++ {
		if !IsValidMoodValue(v) {
			t.Errorf("expected %d to be valid", v)
		}
		if MoodEmoji(v) == "" {
			t.Errorf("expected emoji for mood value %d", v)
		}
	}
	if MoodEmoji(99) != "" {
		t.Error("expected empty emoji for out-of-range value")
	}
}
