// Copyright 2026 Sneat

package migrations

import (
	"testing"

	"github.com/dal-go/record"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
)

// spaceIDFromTrackerKey walks a Tracker key's parent chain
// (/spaces/{spaceID}/ext/trackus/trackers/{trackerID}). A key that does not
// carry that chain must yield "" rather than a wrong space ID: repairing a
// record under the wrong space would be worse than skipping it.
func TestSpaceIDFromTrackerKey(t *testing.T) {
	// Built through the same constructor production uses, so this test tracks
	// the real key shape rather than a hand-assembled guess at it.
	if got := spaceIDFromTrackerKey(dal4trackus.NewTrackerKey("space1", "tracker1")); got != "space1" {
		t.Errorf("spaceIDFromTrackerKey(real tracker key) = %q, want space1", got)
	}

	// A collection key with only one ancestor has no /spaces level to read.
	shallow := record.NewKeyWithParentAndID(
		record.NewKeyWithID("ext", "trackus"),
		const4trackus.TrackersCollection, "tracker1",
	)
	if got := spaceIDFromTrackerKey(shallow); got != "" {
		t.Errorf("spaceIDFromTrackerKey(no space ancestor) = %q, want empty", got)
	}

	// No parent at all.
	orphan := record.NewKeyWithID(const4trackus.TrackersCollection, "tracker1")
	if got := spaceIDFromTrackerKey(orphan); got != "" {
		t.Errorf("spaceIDFromTrackerKey(orphan) = %q, want empty", got)
	}
}
