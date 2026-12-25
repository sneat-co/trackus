package actions4trackus

import (
	"context"
	"errors"
	"testing"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
)

type errorPort struct {
	convo4trackus.Port
	err error
}

func (e errorPort) CreateTracker(context.Context, string, convo4trackus.CreateTrackerRequest) (convo4trackus.TrackerResult, error) {
	return convo4trackus.TrackerResult{}, e.err
}

func (e errorPort) GetTracker(context.Context, string, string, string) (convo4trackus.Tracker, error) {
	return convo4trackus.Tracker{}, e.err
}

func (e errorPort) IsTrackerNotFound(err error) bool {
	return false
}

func TestCatalogInternalAdditionalCoverage(t *testing.T) {
	// 1. value with int (line 52)
	val := value(map[string]any{"value": 10})
	if val.Int != 10 || val.IsFloat {
		t.Fatalf("expected int 10, got: %#v", val)
	}

	// 2. value with default (line 54)
	val = value(map[string]any{"value": "not_a_number"})
	if val != (convo4trackus.Value{}) {
		t.Fatalf("expected zero Value, got: %#v", val)
	}

	// 3. summariseEntry with empty TrackerTitle and non-numeric value (lines 85 and 108)
	summary := summariseEntry(convo4trackus.EntryResult{TrackerTitle: ""}, map[string]any{"trackerID": "steps", "value": "some_text"})
	if summary != "Recorded some_text for steps." {
		t.Fatalf("unexpected summary: %q", summary)
	}

	// 4. createTracker CreateTracker error (line 153)
	errP := errorPort{err: errors.New("create error")}
	fn := createTracker(errP)
	_, err := fn(context.Background(), "u1", "s1", map[string]any{"title": "weight", "value": 75.5})
	if err == nil || err.Error() != "create error" {
		t.Fatalf("expected create error, got: %v", err)
	}

	// 5. viewTracker GetTracker generic error (line 188)
	vFn := viewTracker(errP)
	_, err = vFn(context.Background(), "u1", "s1", map[string]any{"trackerID": "t1"})
	if err == nil || err.Error() != "create error" {
		t.Fatalf("expected generic error from viewTracker, got: %v", err)
	}
}
