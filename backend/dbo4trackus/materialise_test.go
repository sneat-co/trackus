package dbo4trackus

import (
	"strings"
	"testing"
)

func validBrief() *TrackerBrief {
	return &TrackerBrief{
		TrackerBase: TrackerBase{
			TrackBy:    []TrackBy{TrackByContact},
			Categories: []TrackerCategory{TrackerCategoryFitness},
		},
		WithTrackerEntryType: WithTrackerEntryType{
			ValueType:  ValueTypeInt,
			NumberKind: NumberKindSummable,
		},
	}
}

// The record and the brief must BOTH come out complete. Writing only the
// identity to the record — which is what the original code did — left a
// document that fails its own Validate and from which an int measurement is
// indistinguishable from a float.
func TestMaterialiseTrackerPopulatesRecordAndBrief(t *testing.T) {
	dbo := new(TrackerDbo)
	briefs, err := MaterialiseTracker("_push_ups", validBrief(), dbo, nil)
	if err != nil {
		t.Fatalf("MaterialiseTracker: %v", err)
	}

	if dbo.ValueType != ValueTypeInt {
		t.Errorf("record valueType = %q, want int — a stored number cannot be interpreted without it", dbo.ValueType)
	}
	if dbo.NumberKind != NumberKindSummable {
		t.Errorf("record numberKind = %q, want summable — a running total cannot be computed without it", dbo.NumberKind)
	}
	if dbo.Status != TrackerStatusActive {
		t.Errorf("record status = %q, want active", dbo.Status)
	}
	if err := dbo.Validate(); err != nil {
		t.Errorf("materialised record fails its own Validate: %v", err)
	}

	brief := briefs["_push_ups"]
	if brief == nil {
		t.Fatal("brief was not written to the space module map")
	}
	if brief.ValueType != dbo.ValueType || brief.NumberKind != dbo.NumberKind {
		t.Errorf("brief (%s/%s) disagrees with record (%s/%s) — the two writers have drifted again",
			brief.ValueType, brief.NumberKind, dbo.ValueType, dbo.NumberKind)
	}
}

// A nil map is the first-tracker-in-a-space case and must not panic.
func TestMaterialiseTrackerCreatesTheBriefMap(t *testing.T) {
	briefs, err := MaterialiseTracker("_push_ups", validBrief(), new(TrackerDbo), nil)
	if err != nil {
		t.Fatalf("MaterialiseTracker: %v", err)
	}
	if len(briefs) != 1 {
		t.Errorf("briefs = %v, want one entry", briefs)
	}
}

// An existing status must not be overwritten — re-materialising an archived
// tracker must not silently reactivate it.
func TestMaterialiseTrackerKeepsAnExistingStatus(t *testing.T) {
	dbo := &TrackerDbo{Status: TrackerStatusArchived}
	if _, err := MaterialiseTracker("_push_ups", validBrief(), dbo, nil); err != nil {
		t.Fatalf("MaterialiseTracker: %v", err)
	}
	if dbo.Status != TrackerStatusArchived {
		t.Errorf("status = %q, want the existing %q preserved", dbo.Status, TrackerStatusArchived)
	}
}

// The guard is the point of the function: an incomplete definition must fail
// LOUDLY here rather than be persisted and discovered by a data migration.
func TestMaterialiseTrackerRefusesToProduceAnInvalidRecord(t *testing.T) {
	incomplete := &TrackerBrief{TrackerBase: validBrief().TrackerBase} // no entry type
	dbo := new(TrackerDbo)
	_, err := MaterialiseTracker("_push_ups", incomplete, dbo, nil)
	if err == nil {
		t.Fatal("a brief with no value type must be refused, not written")
	}
	if !strings.Contains(err.Error(), "_push_ups") {
		t.Errorf("error should name the tracker, got: %v", err)
	}
}

func TestMaterialiseTrackerRejectsMissingArguments(t *testing.T) {
	for name, call := range map[string]func() error{
		"no tracker ID": func() error { _, err := MaterialiseTracker("", validBrief(), new(TrackerDbo), nil); return err },
		"no brief":      func() error { _, err := MaterialiseTracker("_push_ups", nil, new(TrackerDbo), nil); return err },
		"no record":     func() error { _, err := MaterialiseTracker("_push_ups", validBrief(), nil, nil); return err },
	} {
		if err := call(); err == nil {
			t.Errorf("%s: expected an error", name)
		}
	}
}
