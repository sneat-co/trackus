package actions4trackus_test

// trackers.view was entirely unexercised (0% before these tests): the
// existing suite only ever recorded measurements. These pin the read path —
// rendering recorded entries, an empty tracker, and refusing an unknown
// tracker — the counterpart to catalog_test.go's write-path coverage.

import (
	"strings"
	"testing"

	"github.com/sneat-co/sneat-go-core/convo/convoruntime"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/actions4trackus"
)

// "how many push-ups have I done?" is the declared trigger for trackers.view
// on the standard push-ups tracker (see ext-trackus's convo4trackus.Rules).
func TestViewTrackerRendersRecordedEntries(t *testing.T) {
	const spaceID = coretypes.SpaceID("spaceviewpushups")
	ctx, runtime := newRuntime(t, spaceID)

	if response := ask(t, ctx, runtime, spaceID, "push-ups 20"); len(response.Executed) != 1 {
		t.Fatalf("seed entry: expected one executed action, got %+v", response)
	}

	response := ask(t, ctx, runtime, spaceID, "how many push-ups have i done?")
	if len(response.Executed) != 1 {
		t.Fatalf("expected one executed action, got %+v", response)
	}
	summary := response.Executed[0].Summary
	if !strings.Contains(summary, "20") {
		t.Errorf("view summary = %q, want it to mention the recorded value 20", summary)
	}
}

// A tracker the caller has never recorded against propagates GetTracker's
// error as-is. viewTracker's port.IsTrackerNotFound(err) check exists to turn
// this into a friendly clarification, but botapi.Port.IsTrackerNotFound only
// recognises the specific validation.ErrBadFieldValue{Field:"trackerID"}
// AddEntry produces for an unknown tracker; GetTracker's not-found is a plain
// dalgo record-not-found, which that check does not match. So today this
// falls through to the raw error, not the clarification — pinning the actual
// behaviour rather than the one the code comment nearby seems to intend.
// This bypasses HandleText (no declared rule offers an arbitrary trackerID)
// and calls the bound handler directly, the same seam
// Listus's own catalog test uses to reach a handler no
// rule can address.
func TestViewTrackerReportsUnknownTracker(t *testing.T) {
	const spaceID = coretypes.SpaceID("spaceviewunknown")
	ctx := setupSpace(t, spaceID, testUserID)

	catalog := actions4trackus.Catalog()
	var execute convoruntime.NeutralActionFunc
	for _, action := range catalog.Actions {
		if action.Def.ID == "trackers.view" {
			execute = action.NeutralExecute
		}
	}
	if execute == nil {
		t.Fatal("trackers.view has no bound handler")
	}

	_, err := execute(ctx, testUserID, string(spaceID), map[string]any{"trackerID": "not_a_real_tracker"})
	if err == nil {
		t.Fatal("expected an error for an unknown tracker, got success")
	}
	// The message must identify WHICH tracker is missing, but in readable form:
	// a tracker ID is an internal identifier and must not reach a user verbatim.
	if !strings.Contains(err.Error(), "not a real tracker") {
		t.Errorf("error = %v, want it to name the missing tracker readably", err)
	}
	if strings.Contains(err.Error(), "not_a_real_tracker") {
		t.Errorf("error = %v, must not leak the raw tracker ID to the user", err)
	}
}

// A fractional measurement (body weight) must render without trailing zeros
// and must not be coerced to an int the way a whole number is.
func TestWeightEntryRecordsAndRendersFloat(t *testing.T) {
	const spaceID = coretypes.SpaceID("spaceweightfloat")
	ctx, runtime := newRuntime(t, spaceID)

	response := ask(t, ctx, runtime, spaceID, "my weight is 80.5")
	if len(response.Executed) != 1 {
		t.Fatalf("expected one executed action, got %+v", response)
	}
	if !strings.Contains(response.Executed[0].Summary, "80.5") {
		t.Errorf("summary = %q, want it to mention 80.5", response.Executed[0].Summary)
	}
}
