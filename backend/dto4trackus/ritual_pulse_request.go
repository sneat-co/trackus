package dto4trackus

import (
	"strings"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/strongo/validation"
)

// GetRitualPulseConfigRequest asks for the effective pulse modes of a space.
type GetRitualPulseConfigRequest struct {
	dto4spaceus.SpaceRequest
}

// SetRitualPulseModeRequest updates one ritual type's pulse mode for a space (REQ three-mode-config).
type SetRitualPulseModeRequest struct {
	dto4spaceus.SpaceRequest
	RitualType dbo4trackus.RitualType `json:"ritualType"`
	Mode       dbo4trackus.PulseMode  `json:"mode"`
}

// Validate validates the request.
func (v SetRitualPulseModeRequest) Validate() error {
	if err := v.SpaceRequest.Validate(); err != nil {
		return err
	}
	if !dbo4trackus.IsKnownRitualType(v.RitualType) {
		return validation.NewErrBadRequestFieldValue("ritualType", "unknown ritual type: "+string(v.RitualType))
	}
	if !dbo4trackus.IsKnownPulseMode(v.Mode) {
		return validation.NewErrBadRequestFieldValue("mode", "unknown pulse mode: "+string(v.Mode))
	}
	return nil
}

// RitualPulseConfigResponse returns the effective mode per ritual type.
type RitualPulseConfigResponse struct {
	Modes map[dbo4trackus.RitualType]dbo4trackus.PulseMode `json:"modes"`
}

// pulseSessionRequest is the common shape for pulse submit/read requests.
type pulseSessionRequest struct {
	dto4spaceus.SpaceRequest
	RitualType dbo4trackus.RitualType `json:"ritualType"`
	SessionID  string                 `json:"sessionID"`
}

func (v pulseSessionRequest) validate() error {
	if err := v.Validate(); err != nil {
		return err
	}
	if !dbo4trackus.IsKnownRitualType(v.RitualType) {
		return validation.NewErrBadRequestFieldValue("ritualType", "unknown ritual type: "+string(v.RitualType))
	}
	if strings.TrimSpace(v.SessionID) == "" {
		return validation.NewErrRequestIsMissingRequiredField("sessionID")
	}
	if strings.TrimSpace(v.SessionID) != v.SessionID {
		return validation.NewErrBadRequestFieldValue("sessionID", "leading/trailing spaces are not allowed")
	}
	return nil
}

// SubmitMoodPulseRequest records/updates the caller's mood pulse for a session (REQ pulse-step-over-trackus).
type SubmitMoodPulseRequest struct {
	pulseSessionRequest
	MoodValue int `json:"moodValue"`
}

// Validate validates the request.
func (v SubmitMoodPulseRequest) Validate() error {
	if err := v.validate(); err != nil {
		return err
	}
	if !dbo4trackus.IsValidMoodValue(v.MoodValue) {
		return validation.NewErrBadRequestFieldValue("moodValue", "must be within the mood scale")
	}
	return nil
}

// GetMoodPulseAggregateRequest reads the anonymous aggregate for a session (REQ aggregate-anonymous-read).
type GetMoodPulseAggregateRequest struct {
	pulseSessionRequest
}

// Validate validates the request.
func (v GetMoodPulseAggregateRequest) Validate() error {
	return v.validate()
}

// GetMyMoodPulseRequest reads the caller's own submitted pulse for a session (supports REQ required-gates-individual-only).
type GetMyMoodPulseRequest struct {
	pulseSessionRequest
}

// Validate validates the request.
func (v GetMyMoodPulseRequest) Validate() error {
	return v.validate()
}
