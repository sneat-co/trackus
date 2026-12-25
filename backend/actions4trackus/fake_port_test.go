package actions4trackus_test

// A fake, in-memory convo4trackus.Port — no storage, no host, no Invitus —
// to reach catalog.go branches the botapi-backed integration suite in
// catalog_test.go cannot: an add_entry against an unknown custom tracker (the
// offer-to-create path), a generic port error propagated as-is, an absolute-
// kind tracker, the created-but-not-recorded wrapped error, and a tracker
// with no measurements yet. Mirrors the fakeService style already used by
// the Assetus and Contactus catalog tests, adapted
// to Trackus's Port interface instead of an injected application service.

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"testing"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/convo/convoruntime"
	"github.com/sneat-co/trackus/backend/actions4trackus"
)

var errFakeTrackerNotFound = errors.New("fake: tracker not found")

type fakeTracker struct {
	title, unit string
	entries     []convo4trackus.Entry
	total       float64
	summable    bool
}

type fakeTrackusPort struct {
	trackers map[string]*fakeTracker
	nextID   int

	// Set to force the next AddEntry/CreateTracker/GetTracker call to fail
	// with a plain (non-not-found) error, to exercise error propagation.
	addEntryErr error
	createErr   error
}

func newFakeTrackusPort() *fakeTrackusPort {
	return &fakeTrackusPort{trackers: map[string]*fakeTracker{}}
}

func (p *fakeTrackusPort) AddEntry(_ context.Context, _ string, req convo4trackus.AddEntryRequest) (convo4trackus.EntryResult, error) {
	if p.addEntryErr != nil {
		return convo4trackus.EntryResult{}, p.addEntryErr
	}
	tr, ok := p.trackers[req.TrackerID]
	if !ok {
		return convo4trackus.EntryResult{}, errFakeTrackerNotFound
	}
	tr.entries = append(tr.entries, convo4trackus.Entry{When: "now", Value: req.Value})
	if req.Value.IsFloat {
		tr.total += req.Value.Float
	} else {
		tr.total += float64(req.Value.Int)
	}
	return convo4trackus.EntryResult{
		TrackerID: req.TrackerID, TrackerTitle: tr.title, Unit: tr.unit,
		Total: tr.total, IsSummable: tr.summable,
	}, nil
}

func (p *fakeTrackusPort) CreateTracker(_ context.Context, _ string, req convo4trackus.CreateTrackerRequest) (convo4trackus.TrackerResult, error) {
	if p.createErr != nil {
		return convo4trackus.TrackerResult{}, p.createErr
	}
	p.nextID++
	id := fmt.Sprintf("custom-%d", p.nextID)
	p.trackers[id] = &fakeTracker{title: req.Title, unit: req.Unit, summable: req.NumberKind == convo4trackus.NumberKindSummable}
	return convo4trackus.TrackerResult{TrackerID: id, Title: req.Title, Unit: req.Unit}, nil
}

func (p *fakeTrackusPort) GetTracker(_ context.Context, _, _, trackerID string) (convo4trackus.Tracker, error) {
	tr, ok := p.trackers[trackerID]
	if !ok {
		return convo4trackus.Tracker{}, errFakeTrackerNotFound
	}
	return convo4trackus.Tracker{TrackerID: trackerID, Title: tr.title, Unit: tr.unit, Entries: tr.entries}, nil
}

func (p *fakeTrackusPort) IsTrackerNotFound(err error) bool {
	return errors.Is(err, errFakeTrackerNotFound)
}

func actionByID(t *testing.T, catalog convoruntime.Catalog, id string) convoruntime.BoundAction {
	t.Helper()
	for _, action := range catalog.Actions {
		if action.Def.ID == id {
			return action
		}
	}
	t.Fatalf("no bound action %s", id)
	return convoruntime.BoundAction{}
}

// An add_entry against a tracker ID the port does not know must offer to
// create one, not surface the raw not-found error — the same guarantee
// TestUnknownTrackerIsConfirmedBeforeCreation pins for the create path, here
// pinned directly for add_entry without depending on which rule reaches it.
func TestAddEntryOffersToCreateWhenTrackerUnknown(t *testing.T) {
	port := newFakeTrackusPort()
	catalog := actions4trackus.CatalogWithPort(port)
	execute := actionByID(t, catalog, "trackers.add_entry").NeutralExecute

	_, err := execute(context.Background(), "user1", "space1", map[string]any{"trackerID": "custom-mystery", "value": 5.0})
	if err == nil {
		t.Fatal("expected a clarification, got success")
	}
	if !strings.Contains(err.Error(), "don't have a tracker for that yet") {
		t.Errorf("error = %v, want the offer-to-create clarification", err)
	}
}

// Any OTHER add_entry error (not the not-found case) must propagate as-is,
// not be swallowed into the offer-to-create clarification.
func TestAddEntryPropagatesOtherErrors(t *testing.T) {
	port := newFakeTrackusPort()
	port.addEntryErr = errors.New("storage unavailable")
	catalog := actions4trackus.CatalogWithPort(port)
	execute := actionByID(t, catalog, "trackers.add_entry").NeutralExecute

	_, err := execute(context.Background(), "user1", "space1", map[string]any{"trackerID": convo4trackus.PushUpsTrackerID, "value": 5.0})
	if !errors.Is(err, port.addEntryErr) {
		t.Errorf("error = %v, want it to be the underlying storage error unchanged", err)
	}
}

// resolveCreate must refuse a blank title before ever describing a draft —
// the interpretation may have offered a value with no name attached.
func TestResolveCreateRequiresATitle(t *testing.T) {
	port := newFakeTrackusPort()
	catalog := actions4trackus.CatalogWithPort(port)
	resolve := actionByID(t, catalog, "trackers.create").NeutralResolve

	_, _, err := resolve(context.Background(), "user1", "space1", map[string]any{"value": 10.0})
	if err == nil {
		t.Fatal("expected a clarification for a missing title")
	}
	if !strings.Contains(err.Error(), "What should I call this tracker?") {
		t.Errorf("error = %v, want the missing-title clarification", err)
	}
}

// numberKind "absolute" (each measurement replaces the last, e.g. body fat %)
// must be threaded through to the port, not silently defaulted to summable.
func TestCreateTrackerPassesThroughAbsoluteNumberKind(t *testing.T) {
	port := newFakeTrackusPort()
	catalog := actions4trackus.CatalogWithPort(port)
	execute := actionByID(t, catalog, "trackers.create").NeutralExecute

	result, err := execute(context.Background(), "user1", "space1", map[string]any{
		"title": "Body Fat", "unit": "%", "value": 22.5, "numberKind": "absolute",
	})
	if err != nil {
		t.Fatalf("create absolute tracker: %v", err)
	}
	if !strings.Contains(result.Summary, "Body Fat") || !strings.Contains(result.Summary, "22.5") {
		t.Errorf("summary = %q, want it to mention the title and value", result.Summary)
	}
	if len(port.trackers) != 1 {
		t.Fatalf("want exactly one tracker created, got %d", len(port.trackers))
	}
	for _, tr := range port.trackers {
		if tr.summable {
			t.Error("numberKind=absolute must not be stored as summable")
		}
	}
}

// If the tracker is created but the first measurement then fails to record,
// the error must say so explicitly — a silent tracker-with-no-entry would be
// confusing, not a clean failure.
func TestCreateTrackerWrapsRecordFailureAfterCreation(t *testing.T) {
	port := newFakeTrackusPort()
	catalog := actions4trackus.CatalogWithPort(port)
	execute := actionByID(t, catalog, "trackers.create").NeutralExecute

	port.addEntryErr = errors.New("storage unavailable")
	_, err := execute(context.Background(), "user1", "space1", map[string]any{"title": "Running", "unit": "km", "value": 10.0})
	if err == nil {
		t.Fatal("expected an error when the post-create measurement fails")
	}
	if !strings.Contains(err.Error(), "was created but the measurement was not recorded") {
		t.Errorf("error = %v, want the created-but-not-recorded wrapper", err)
	}
}

// A tracker that exists but has no entries yet must read as "nothing yet",
// not render an empty list.
func TestViewTrackerReportsNoMeasurementsYet(t *testing.T) {
	port := newFakeTrackusPort()
	port.trackers["custom-1"] = &fakeTracker{title: "Meditation"}
	catalog := actions4trackus.CatalogWithPort(port)
	execute := actionByID(t, catalog, "trackers.view").NeutralExecute

	result, err := execute(context.Background(), "user1", "space1", map[string]any{"trackerID": "custom-1"})
	if err != nil {
		t.Fatalf("view empty tracker: %v", err)
	}
	if result.Summary != "No measurements recorded for Meditation yet." {
		t.Errorf("summary = %q, want the no-measurements message", result.Summary)
	}
}

// Rendering must handle both integer and fractional entries in the same
// tracker's history, formatted without a spurious ".00" on the whole number.
func TestViewTrackerRendersMixedIntAndFloatEntries(t *testing.T) {
	port := newFakeTrackusPort()
	port.trackers["custom-2"] = &fakeTracker{
		title: "Mixed", unit: "kg",
		entries: []convo4trackus.Entry{
			{When: "day1", Value: convo4trackus.IntValue(5)},
			{When: "day2", Value: convo4trackus.FloatValue(2.5)},
		},
	}
	catalog := actions4trackus.CatalogWithPort(port)
	execute := actionByID(t, catalog, "trackers.view").NeutralExecute

	result, err := execute(context.Background(), "user1", "space1", map[string]any{"trackerID": "custom-2"})
	if err != nil {
		t.Fatalf("view mixed tracker: %v", err)
	}
	for _, want := range []string{"Mixed:", "day1", "5 kg", "day2", "2.5 kg"} {
		if !strings.Contains(result.Summary, want) {
			t.Errorf("summary = %q, want it to contain %q", result.Summary, want)
		}
	}
}
