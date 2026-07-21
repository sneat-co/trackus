package const4trackus

import (
	"slices"
	"strings"
)

const StandardIdPrefix = '_'

const (
	PushUpsTrackerID         = "_push_ups"
	PullUpsTrackerID         = "_pull_ups"
	SquatsTrackerID          = "_squats"
	JumpingJacksTrackerID    = "_jumping_jacks"
	FuelVolumeTrackerID      = "_fuel_volume"
	FuelCostTrackerID        = "_fuel_cost"
	MileageTrackerID         = "_mileage"
	HeightTrackerID          = "_height"
	WidthTrackerID           = "_width"
	WeightTrackerID          = "_weight"
	BloodPressureTrackerID   = "_blood_pressure"
	BodyTemperatureTrackerID = "_body_temperature"
	SpendingTrackerID        = "_spending"
	TestIntTrackerID         = "_test_int"

	// MoodPulseStandupTrackerID is the standard tracker holding standup Moodometer pulses.
	MoodPulseStandupTrackerID = "_mood_pulse_standup"
	// MoodPulseRetroTrackerID is the standard tracker holding retro Moodometer pulses.
	MoodPulseRetroTrackerID = "_mood_pulse_retro"
)

// MoodPulseTrackerIDByRitualType maps a ritual type to the standard mood-pulse tracker ID.
// Kept as string keys to avoid importing dbo4trackus (would create an import cycle).
var MoodPulseTrackerIDByRitualType = map[string]string{
	"standup": MoodPulseStandupTrackerID,
	"retro":   MoodPulseRetroTrackerID,
}

var standardTrackerEmojis = map[string]string{
	PushUpsTrackerID:          "💪",
	PullUpsTrackerID:          "💪",
	SquatsTrackerID:           "🦵",
	JumpingJacksTrackerID:     "🦵",
	FuelVolumeTrackerID:       "⛽️",
	FuelCostTrackerID:         "💰",
	MileageTrackerID:          "🚗",
	HeightTrackerID:           "📏",
	WidthTrackerID:            "📏",
	WeightTrackerID:           "⚖️",
	BloodPressureTrackerID:    "🔴🔵",
	SpendingTrackerID:         "💸",
	TestIntTrackerID:          "🧪",
	MoodPulseStandupTrackerID: "🎭",
	MoodPulseRetroTrackerID:   "🎭",
}

var standardTrackerIDs = []string{
	PushUpsTrackerID,
	PullUpsTrackerID,
	SquatsTrackerID,
	JumpingJacksTrackerID,
	FuelVolumeTrackerID,
	FuelCostTrackerID,
	MileageTrackerID,
	HeightTrackerID,
	WidthTrackerID,
	BloodPressureTrackerID,
	WeightTrackerID,
	SpendingTrackerID,
	TestIntTrackerID,
	MoodPulseStandupTrackerID,
	MoodPulseRetroTrackerID,
}

func IsStandardTrackerID(trackerID string) bool {
	if len(trackerID) == 0 || trackerID[0] != StandardIdPrefix {
		return false
	}
	return slices.Contains(standardTrackerIDs, trackerID)
}

func GetStandardTrackerEmoji(trackerID string) string {
	return standardTrackerEmojis[trackerID]
}

func GetStandardTrackerTitle(trackerID string) string {
	if trackerID[0] == StandardIdPrefix {
		trackerID = trackerID[1:]
	}
	return strings.ToTitle(strings.ReplaceAll(trackerID, "_", " "))
}
