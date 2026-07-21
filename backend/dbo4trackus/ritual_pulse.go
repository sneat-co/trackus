package dbo4trackus

import (
	"fmt"

	"github.com/strongo/validation"
)

// RitualType identifies a ritual session type that may carry a Moodometer mood-pulse step.
type RitualType string

const (
	// RitualTypeStandup is a daily standup / scrum session.
	RitualTypeStandup RitualType = "standup"
	// RitualTypeRetro is a retrospective session.
	RitualTypeRetro RitualType = "retro"
)

// IsKnownRitualType reports whether the ritual type is one this module supports.
func IsKnownRitualType(rt RitualType) bool {
	switch rt {
	case RitualTypeStandup, RitualTypeRetro:
		return true
	default:
		return false
	}
}

// PulseMode is one of the three per-space-per-ritual pulse modes.
type PulseMode string

const (
	// PulseModeDisabled means the pulse step is absent from the session. This is the default.
	PulseModeDisabled PulseMode = "disabled"
	// PulseModeOptional means the pulse step is presented and may be skipped.
	PulseModeOptional PulseMode = "optional"
	// PulseModeRequired means the participant cannot advance past the pulse until they submit.
	PulseModeRequired PulseMode = "required"
)

// DefaultPulseMode is the sane, non-intrusive default when no config exists (REQ three-mode-config).
const DefaultPulseMode = PulseModeDisabled

// IsKnownPulseMode reports whether the mode is one of the three supported modes.
func IsKnownPulseMode(m PulseMode) bool {
	switch m {
	case PulseModeDisabled, PulseModeOptional, PulseModeRequired:
		return true
	default:
		return false
	}
}

// RitualPulseConfig holds the per-ritual-type pulse mode for a space.
// Absent entries default to DefaultPulseMode (disabled).
type RitualPulseConfig struct {
	// Modes maps a ritual type to its pulse mode. A missing key means DefaultPulseMode.
	Modes map[RitualType]PulseMode `json:"modes,omitempty" firestore:"modes,omitempty"`
}

// EffectiveMode returns the configured mode for a ritual type, defaulting to disabled.
func (v RitualPulseConfig) EffectiveMode(rt RitualType) PulseMode {
	if v.Modes == nil {
		return DefaultPulseMode
	}
	if mode, ok := v.Modes[rt]; ok && mode != "" {
		return mode
	}
	return DefaultPulseMode
}

// Validate validates the ritual pulse config.
func (v RitualPulseConfig) Validate() error {
	for rt, mode := range v.Modes {
		if !IsKnownRitualType(rt) {
			return validation.NewErrBadRecordFieldValue(
				fmt.Sprintf("modes[%s]", rt), "unknown ritual type")
		}
		if !IsKnownPulseMode(mode) {
			return validation.NewErrBadRecordFieldValue(
				fmt.Sprintf("modes[%s]", rt), "unknown pulse mode: "+string(mode))
		}
	}
	return nil
}
