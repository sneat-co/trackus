package dbo4trackus

import (
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/coretypes"
)

// UpsertSessionEntry records or overwrites a single tracker point keyed by a caller-supplied
// entry ID (e.g. a ritual session ID) rather than by timestamp. This gives one point per
// (entity, session) with resubmit-upserts semantics — used by the Moodometer pulse.
//
// It persists the whole point value at entries[entityRef][entryID] (never a positional
// array-index field path), returning the update to apply.
func (v *WithTrackerEntryBriefs) UpsertSessionEntry(entityRef coretypes.EntityRef, entryID string, brief TrackerPointBrief) update.Update {
	if v.Entries == nil {
		v.Entries = make(map[string]map[string]TrackerPointBrief)
	}
	entries, ok := v.Entries[string(entityRef)]
	if !ok {
		entries = make(map[string]TrackerPointBrief, 1)
		v.Entries[string(entityRef)] = entries
	}
	entries[entryID] = brief
	return update.ByFieldPath([]string{"entries", string(entityRef), entryID}, brief)
}

// GetSessionEntry returns the point recorded for a given entity and entry ID, if any.
func (v *WithTrackerEntryBriefs) GetSessionEntry(entityRef coretypes.EntityRef, entryID string) (brief TrackerPointBrief, ok bool) {
	entries := v.Entries[string(entityRef)]
	if entries == nil {
		return TrackerPointBrief{}, false
	}
	brief, ok = entries[entryID]
	return
}

// CollectSessionEntries returns every point recorded under the given entry ID across all
// entities (participants). Used to build an anonymous per-session aggregate — the returned
// slice carries values only, no entity/participant identities.
func (v *WithTrackerEntryBriefs) CollectSessionEntries(entryID string) (briefs []TrackerPointBrief) {
	for _, entries := range v.Entries {
		if brief, ok := entries[entryID]; ok {
			briefs = append(briefs, brief)
		}
	}
	return briefs
}
