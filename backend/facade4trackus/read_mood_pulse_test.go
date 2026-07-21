package facade4trackus

import (
	"context"
	"testing"

	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func TestBuildAggregate(t *testing.T) {
	t.Run("empty", func(t *testing.T) {
		agg := buildAggregate(nil)
		if agg.SubmitterCount != 0 || agg.Average != 0 || len(agg.Distribution) != 0 {
			t.Errorf("expected empty aggregate, got %+v", agg)
		}
	})
	t.Run("distribution_and_average", func(t *testing.T) {
		briefs := []dbo4trackus.TrackerPointBrief{
			{IntValue: 5}, {IntValue: 3}, {IntValue: 5}, {IntValue: 1},
		}
		agg := buildAggregate(briefs)
		if agg.SubmitterCount != 4 {
			t.Errorf("expected 4 submitters, got %d", agg.SubmitterCount)
		}
		if agg.Distribution[5] != 2 || agg.Distribution[3] != 1 || agg.Distribution[1] != 1 {
			t.Errorf("unexpected distribution: %+v", agg.Distribution)
		}
		if agg.Average != (5+3+5+1)/4.0 {
			t.Errorf("expected average 3.5, got %v", agg.Average)
		}
	})
}

func TestReadPulseValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	if _, err := GetMoodPulseAggregate(userCtx, dto4trackus.GetMoodPulseAggregateRequest{}); err == nil {
		t.Error("expected validation error for empty aggregate request")
	}
	if _, err := GetMyMoodPulse(userCtx, dto4trackus.GetMyMoodPulseRequest{}); err == nil {
		t.Error("expected validation error for empty my-pulse request")
	}
}

func TestGetMoodPulseAggregate_ReadsTracker(t *testing.T) {
	orig := runReadonlyTrackusSpaceWorker
	t.Cleanup(func() { runReadonlyTrackusSpaceWorker = orig })
	runReadonlyTrackusSpaceWorker = fakeReadonlyWorkerWithTracker(t, func(tracker *dbo4trackus.TrackerDbo) {
		tracker.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": {"sess-1": {IntValue: 4}},
			"contact:c2": {"sess-1": {IntValue: 2}},
			"contact:c3": {"other": {IntValue: 5}},
		}
	})

	req := dto4trackus.GetMoodPulseAggregateRequest{}
	req.SpaceID = pointTestSpaceID
	req.RitualType = dbo4trackus.RitualTypeRetro
	req.SessionID = "sess-1"

	userCtx := newTestUserCtx(context.Background(), "user1")
	resp, err := GetMoodPulseAggregate(userCtx, req)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if resp.SubmitterCount != 2 {
		t.Errorf("expected 2 submitters for sess-1, got %d", resp.SubmitterCount)
	}
	if resp.Average != 3.0 {
		t.Errorf("expected average 3.0, got %v", resp.Average)
	}
}

func TestGetMyMoodPulse_ReadsCallersOwnValue(t *testing.T) {
	orig := runReadonlyTrackusSpaceWorker
	t.Cleanup(func() { runReadonlyTrackusSpaceWorker = orig })
	runReadonlyTrackusSpaceWorker = fakeReadonlyWorkerWithTracker(t, func(tracker *dbo4trackus.TrackerDbo) {
		tracker.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": {"sess-1": {IntValue: 5}},
			"contact:c2": {"sess-1": {IntValue: 1}},
		}
	})

	req := dto4trackus.GetMyMoodPulseRequest{}
	req.SpaceID = pointTestSpaceID
	req.RitualType = dbo4trackus.RitualTypeRetro
	req.SessionID = "sess-1"

	userCtx := newTestUserCtx(context.Background(), "user1")
	resp, err := GetMyMoodPulse(userCtx, req)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	// The fake maps user1 → contact c1, whose recorded value is 5.
	if !resp.Submitted || resp.MoodValue != 5 {
		t.Errorf("expected submitted=true value=5, got %+v", resp)
	}
}
