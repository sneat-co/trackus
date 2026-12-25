package actions4trackus_test

import (
	"context"
	"strings"
	"testing"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/convo/convollm/llmmock"
	"github.com/sneat-co/sneat-go-core/convo/convomodel"
	"github.com/sneat-co/sneat-go-core/convo/convoruntime"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/actions4trackus"
	"github.com/sneat-co/trackus/backend/botapi"
)

const testUserID = "user1"

// newRuntime builds the full loop for ONE fresh space: user text → declared
// rules → typed action → host handler → port → facade → dalgo2memory.
//
// Each test gets its own space, so that no test sees another's entries.
func newRuntime(t *testing.T, spaceID coretypes.SpaceID) (context.Context, *convoruntime.Runtime) {
	t.Helper()
	ctx := setupSpace(t, spaceID, testUserID)
	catalog := actions4trackus.Catalog()
	registry, err := convoruntime.NewRegistry(catalog)
	if err != nil {
		t.Fatalf("NewRegistry: %v", err)
	}
	llm := llmmock.NewClient(llmmock.WithCatalogRules(registry.Rules(nil), registry.RuleFuncs(nil)))
	runtime, err := convoruntime.NewWithRegistry(llm, registry)
	if err != nil {
		t.Fatalf("NewWithRegistry: %v", err)
	}
	return ctx, runtime
}

func ask(t *testing.T, ctx context.Context, runtime *convoruntime.Runtime, spaceID coretypes.SpaceID, text string) convomodel.Response {
	t.Helper()
	response, err := runtime.HandleText(ctx, convomodel.Request{
		UserID: testUserID, SpaceID: spaceID, Text: text,
	})
	if err != nil {
		t.Fatalf("HandleText(%q): %v", text, err)
	}
	return response
}

// The headline claim: a measurement lands in a space that has never used
// Trackus, with no setup step, because the facade materialises standard
// trackers on first entry.
func TestStandardTrackerEntryNeedsNoSetup(t *testing.T) {
	const spaceID = coretypes.SpaceID("spacenosetup")
	ctx, runtime := newRuntime(t, spaceID)

	response := ask(t, ctx, runtime, spaceID, "push-ups 20")
	if len(response.Executed) != 1 {
		t.Fatalf("expected one executed action, got %+v", response)
	}

	// Assert the STORED state, not just the reply text.
	tracker, err := botapi.NewPort().GetTracker(ctx, testUserID, string(spaceID), convo4trackus.PushUpsTrackerID)
	if err != nil {
		t.Fatalf("GetTracker: %v", err)
	}
	if len(tracker.Entries) != 1 {
		t.Fatalf("want exactly one stored entry, got %d: %+v", len(tracker.Entries), tracker.Entries)
	}
	if got := tracker.Entries[0].Value; got.Int != 20 {
		t.Errorf("stored value = %+v, want int 20", got)
	}
}

// Word order must not change the target tracker. Each phrasing runs in its own
// fresh space.
func TestPhrasingVariantsResolveToOneTracker(t *testing.T) {
	for _, tt := range []struct {
		name      string
		spaceID   coretypes.SpaceID
		text      string
		trackerID string
		want      int
		absent    string
	}{
		{"trailing number", "spacephrasinga", "push-ups 20", convo4trackus.PushUpsTrackerID, 20, convo4trackus.PullUpsTrackerID},
		{"leading number", "spacephrasingb", "20 push-ups", convo4trackus.PushUpsTrackerID, 20, convo4trackus.PullUpsTrackerID},
		{"pull-ups", "spacephrasingc", "10 pull-ups", convo4trackus.PullUpsTrackerID, 10, convo4trackus.PushUpsTrackerID},
	} {
		t.Run(tt.name, func(t *testing.T) {
			ctx, runtime := newRuntime(t, tt.spaceID)
			if response := ask(t, ctx, runtime, tt.spaceID, tt.text); len(response.Executed) != 1 {
				t.Fatalf("%q: expected one executed action, got %+v", tt.text, response)
			}
			port := botapi.NewPort()
			tracker, err := port.GetTracker(ctx, testUserID, string(tt.spaceID), tt.trackerID)
			if err != nil {
				t.Fatalf("GetTracker(%s): %v", tt.trackerID, err)
			}
			if len(tracker.Entries) != 1 || tracker.Entries[0].Value.Int != tt.want {
				t.Errorf("%q -> %s entries = %+v, want one entry of %d", tt.text, tt.trackerID, tracker.Entries, tt.want)
			}
			// The other tracker must not have been touched.
			other, err := port.GetTracker(ctx, testUserID, string(tt.spaceID), tt.absent)
			if err == nil && len(other.Entries) > 0 {
				t.Errorf("%q also wrote to %s: %+v", tt.text, tt.absent, other.Entries)
			}
		})
	}
}

// Punctuation and case must not defeat the interpretation.
func TestNormalizedPhrasings(t *testing.T) {
	const spaceID = coretypes.SpaceID("spacenormalized")
	ctx, runtime := newRuntime(t, spaceID)
	if response := ask(t, ctx, runtime, spaceID, "Push-ups: 20"); len(response.Executed) != 1 {
		t.Fatalf("expected one executed action, got %+v", response)
	}
	tracker, err := botapi.NewPort().GetTracker(ctx, testUserID, string(spaceID), convo4trackus.PushUpsTrackerID)
	if err != nil {
		t.Fatalf("GetTracker: %v", err)
	}
	if len(tracker.Entries) != 1 || tracker.Entries[0].Value.Int != 20 {
		t.Errorf("entries = %+v, want one entry of 20", tracker.Entries)
	}
}

// A tracker the standard set does not cover must be staged for confirmation,
// and must NOT exist until the user approves.
func TestUnknownTrackerIsConfirmedBeforeCreation(t *testing.T) {
	const spaceID = coretypes.SpaceID("spaceconfirmcreate")
	ctx, runtime := newRuntime(t, spaceID)

	response := ask(t, ctx, runtime, spaceID, "ran 10 km")
	if response.Pending == nil {
		t.Fatalf("expected a pending confirmation, got %+v", response)
	}
	if len(response.Executed) != 0 {
		t.Errorf("nothing may be executed before confirmation, got %+v", response.Executed)
	}
	prompt := strings.ToLower(response.Pending.Prompt)
	if !strings.Contains(prompt, "running") || !strings.Contains(prompt, "km") {
		t.Errorf("draft card should name the proposed tracker and unit, got %q", response.Pending.Prompt)
	}
}

func TestConfirmedCreationWritesTrackerAndEntry(t *testing.T) {
	const spaceID = coretypes.SpaceID("spaceconfirmyes")
	ctx, runtime := newRuntime(t, spaceID)

	staged := ask(t, ctx, runtime, spaceID, "ran 10 km")
	if staged.Pending == nil {
		t.Fatalf("expected a pending confirmation, got %+v", staged)
	}
	resolution, err := runtime.ResolvePending(ctx, convomodel.Request{
		UserID: testUserID, SpaceID: spaceID, Text: "yes",
	}, *staged.Pending, true)
	if err != nil {
		t.Fatalf("ResolvePending: %v", err)
	}
	if len(resolution.Executed) != 1 {
		t.Fatalf("confirmed creation should execute, got %+v", resolution)
	}

	trackerID, ok := resolution.Executed[0].Data.(convo4trackus.EntryResult)
	if !ok {
		t.Fatalf("expected an EntryResult, got %T", resolution.Executed[0].Data)
	}
	tracker, err := botapi.NewPort().GetTracker(ctx, testUserID, string(spaceID), trackerID.TrackerID)
	if err != nil {
		t.Fatalf("GetTracker(%s): %v", trackerID.TrackerID, err)
	}
	if len(tracker.Entries) != 1 {
		t.Fatalf("want one stored entry, got %+v", tracker.Entries)
	}
	if got := tracker.Entries[0].Value; got.Int != 10 && got.Float != 10 {
		t.Errorf("stored value = %+v, want 10", got)
	}
}

// Cancelling must leave the space exactly as it was.
func TestCancelledCreationWritesNothing(t *testing.T) {
	const spaceID = coretypes.SpaceID("spaceconfirmno")
	ctx, runtime := newRuntime(t, spaceID)

	staged := ask(t, ctx, runtime, spaceID, "ran 10 km")
	if staged.Pending == nil {
		t.Fatalf("expected a pending confirmation, got %+v", staged)
	}
	resolution, err := runtime.ResolvePending(ctx, convomodel.Request{
		UserID: testUserID, SpaceID: spaceID, Text: "no",
	}, *staged.Pending, false)
	if err != nil {
		t.Fatalf("ResolvePending: %v", err)
	}
	if len(resolution.Executed) != 0 {
		t.Errorf("cancelling must execute nothing, got %+v", resolution.Executed)
	}
	// No standard running tracker exists, and nothing custom should have been
	// created, so the space has no Trackus trackers at all.
	if _, err := botapi.NewPort().GetTracker(ctx, testUserID, string(spaceID), convo4trackus.MileageTrackerID); err == nil {
		t.Error("cancelling must not have created any tracker")
	}
}
