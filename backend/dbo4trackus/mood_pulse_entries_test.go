package dbo4trackus

import (
	"testing"

	"github.com/sneat-co/sneat-go-core/coretypes"
)

func TestUpsertAndGetSessionEntry(t *testing.T) {
	var w WithTrackerEntryBriefs
	ref := coretypes.NewEntityRef("contact", "c1")

	upd := w.UpsertSessionEntry(ref, "session-1", TrackerPointBrief{IntValue: 4})
	if upd == nil {
		t.Fatal("expected an update")
	}
	brief, ok := w.GetSessionEntry(ref, "session-1")
	if !ok || brief.IntValue != 4 {
		t.Fatalf("expected value 4, got %+v ok=%v", brief, ok)
	}

	// Resubmit upserts (overwrites), does not append.
	w.UpsertSessionEntry(ref, "session-1", TrackerPointBrief{IntValue: 2})
	brief, _ = w.GetSessionEntry(ref, "session-1")
	if brief.IntValue != 2 {
		t.Errorf("expected upsert to overwrite to 2, got %d", brief.IntValue)
	}
	if got := len(w.Entries[string(ref)]); got != 1 {
		t.Errorf("expected 1 entry after upsert, got %d", got)
	}

	// Missing session.
	if _, ok := w.GetSessionEntry(ref, "nope"); ok {
		t.Error("expected not found for missing session")
	}
	if _, ok := w.GetSessionEntry(coretypes.NewEntityRef("contact", "cX"), "session-1"); ok {
		t.Error("expected not found for missing entity")
	}
}

func TestCollectSessionEntries(t *testing.T) {
	var w WithTrackerEntryBriefs
	w.UpsertSessionEntry(coretypes.NewEntityRef("contact", "c1"), "s1", TrackerPointBrief{IntValue: 5})
	w.UpsertSessionEntry(coretypes.NewEntityRef("contact", "c2"), "s1", TrackerPointBrief{IntValue: 3})
	w.UpsertSessionEntry(coretypes.NewEntityRef("contact", "c1"), "s2", TrackerPointBrief{IntValue: 1})

	got := w.CollectSessionEntries("s1")
	if len(got) != 2 {
		t.Fatalf("expected 2 entries for s1, got %d", len(got))
	}
	sum := 0
	for _, b := range got {
		sum += b.IntValue
	}
	if sum != 8 {
		t.Errorf("expected sum 8 across s1 participants, got %d", sum)
	}
	if len(w.CollectSessionEntries("none")) != 0 {
		t.Error("expected no entries for unknown session")
	}
}
