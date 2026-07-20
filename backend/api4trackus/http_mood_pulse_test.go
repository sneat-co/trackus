package api4trackus

import (
	"encoding/json"
	"net/http"
	"testing"

	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func TestHttpSubmitMoodPulse(t *testing.T) {
	stubVerify(t)
	orig := submitMoodPulse
	t.Cleanup(func() { submitMoodPulse = orig })

	var captured dto4trackus.SubmitMoodPulseRequest
	submitMoodPulse = func(_ facade.ContextWithUser, req dto4trackus.SubmitMoodPulseRequest) (dto4trackus.SubmitMoodPulseResponse, error) {
		captured = req
		return dto4trackus.SubmitMoodPulseResponse{MoodValue: req.MoodValue, Submitted: true}, nil
	}

	w := doPost(t, httpSubmitMoodPulse, map[string]any{
		"spaceID": "space1", "ritualType": "retro", "sessionID": "2026-07-10", "moodValue": 4,
	})
	if w.Code != http.StatusCreated {
		t.Fatalf("expected 201, got %d: %s", w.Code, w.Body.String())
	}
	if captured.MoodValue != 4 || captured.SessionID != "2026-07-10" || string(captured.RitualType) != "retro" {
		t.Errorf("unexpected captured request: %+v", captured)
	}
	var resp dto4trackus.SubmitMoodPulseResponse
	if err := json.NewDecoder(w.Body).Decode(&resp); err != nil {
		t.Fatalf("decode: %v", err)
	}
	if !resp.Submitted || resp.MoodValue != 4 {
		t.Errorf("unexpected response: %+v", resp)
	}
}

func TestHttpGetMoodPulseAggregate(t *testing.T) {
	stubVerify(t)
	orig := getMoodPulseAggregate
	t.Cleanup(func() { getMoodPulseAggregate = orig })
	getMoodPulseAggregate = func(_ facade.ContextWithUser, _ dto4trackus.GetMoodPulseAggregateRequest) (dto4trackus.MoodPulseAggregateResponse, error) {
		return dto4trackus.MoodPulseAggregateResponse{
			SubmitterCount: 3,
			Distribution:   map[int]int{4: 2, 2: 1},
			Average:        3.33,
		}, nil
	}

	w := doPost(t, httpGetMoodPulseAggregate, map[string]any{
		"spaceID": "space1", "ritualType": "retro", "sessionID": "s1",
	})
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d: %s", w.Code, w.Body.String())
	}
	var resp dto4trackus.MoodPulseAggregateResponse
	if err := json.NewDecoder(w.Body).Decode(&resp); err != nil {
		t.Fatalf("decode: %v", err)
	}
	if resp.SubmitterCount != 3 {
		t.Errorf("unexpected aggregate: %+v", resp)
	}
}

func TestHttpGetMyMoodPulse(t *testing.T) {
	stubVerify(t)
	orig := getMyMoodPulse
	t.Cleanup(func() { getMyMoodPulse = orig })
	getMyMoodPulse = func(_ facade.ContextWithUser, _ dto4trackus.GetMyMoodPulseRequest) (dto4trackus.MyMoodPulseResponse, error) {
		return dto4trackus.MyMoodPulseResponse{Submitted: true, MoodValue: 5}, nil
	}

	w := doPost(t, httpGetMyMoodPulse, map[string]any{
		"spaceID": "space1", "ritualType": "standup", "sessionID": "s1",
	})
	if w.Code != http.StatusOK {
		t.Fatalf("expected 200, got %d: %s", w.Code, w.Body.String())
	}
	var resp dto4trackus.MyMoodPulseResponse
	if err := json.NewDecoder(w.Body).Decode(&resp); err != nil {
		t.Fatalf("decode: %v", err)
	}
	if !resp.Submitted || resp.MoodValue != 5 {
		t.Errorf("unexpected response: %+v", resp)
	}
}
