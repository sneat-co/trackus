package facade4trackus

import (
	"testing"

	"github.com/sneat-co/trackus/backend/const4trackus"
)

func TestGetStandardTrackerBrief(t *testing.T) {
	standardIDs := []string{
		const4trackus.PushUpsTrackerID,
		const4trackus.PullUpsTrackerID,
		const4trackus.SquatsTrackerID,
		const4trackus.JumpingJacksTrackerID,
		const4trackus.WeightTrackerID,
		const4trackus.WidthTrackerID,
		const4trackus.HeightTrackerID,
		const4trackus.BodyTemperatureTrackerID,
		const4trackus.BloodPressureTrackerID,
		const4trackus.MileageTrackerID,
		const4trackus.FuelVolumeTrackerID,
		const4trackus.FuelCostTrackerID,
		const4trackus.SpendingTrackerID,
	}
	for _, id := range standardIDs {
		t.Run(id, func(t *testing.T) {
			brief := getStandardTrackerBrief(id)
			if brief == nil {
				t.Errorf("getStandardTrackerBrief(%q) returned nil", id)
				return
			}
			if brief.ValueType == "" {
				t.Errorf("getStandardTrackerBrief(%q) returned brief with empty ValueType", id)
			}
		})
	}

	t.Run("unknown_id_returns_nil", func(t *testing.T) {
		brief := getStandardTrackerBrief("unknown_tracker_id")
		if brief != nil {
			t.Errorf("getStandardTrackerBrief(unknown) expected nil, got %v", brief)
		}
	})
}
