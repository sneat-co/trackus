// Copyright 2026 Sneat

package botapi

import (
	"context"
	"fmt"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
	"github.com/sneat-co/trackus/backend/unit"
	"github.com/strongo/random"
)

// trackerIDLength is arbitrary but comfortably collision-resistant for a
// per-space tracker namespace; it matches the length facade4trackus.AddTracker
// itself falls back to when no ID is supplied (see addTrackerTx).
const trackerIDLength = 5

// CreateTracker creates a non-standard tracker over facade4trackus.AddTracker,
// generating its ID here rather than leaving it to the facade so the ID is
// guaranteed to fall outside the '_'-prefixed standard-ID namespace
// (const4trackus.StandardIdPrefix / IsStandardTrackerID) — that namespace is
// reserved for the fixed set of standard trackers, including ones this
// package does not enumerate, so nothing outside const4trackus should ever
// mint an ID starting with '_'.
//
// The created tracker always tracks by contact (TrackBy = [TrackByContact]),
// matching what AddEntry always requests, so a measurement can be recorded
// against it immediately after creation.
func (Port) CreateTracker(ctx context.Context, userID string, request convo4trackus.CreateTrackerRequest) (convo4trackus.TrackerResult, error) {
	valueType, err := mapValueType(request.ValueType)
	if err != nil {
		return convo4trackus.TrackerResult{}, err
	}

	trackerID := newTrackerID()
	facadeRequest := facade4trackus.AddTrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: coretypes.SpaceID(request.SpaceID)},
		TrackerBase: dbo4trackus.TrackerBase{
			Title:   request.Title,
			TrackBy: []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			// convo4trackus.CreateTrackerRequest has no concept of a category, and
			// dbo4trackus.TrackerBase.Validate requires at least one. This
			// conversational capability's use case is personal fitness/health
			// measurements (see convo4trackus's createTrackerDef example: running
			// distance), so Fitness is the least-wrong default. Worth revisiting if
			// non-fitness trackers become a common conversational use case.
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
		WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
			UnitOfMeasure: unit.OfMeasure(request.Unit),
			ValueType:     valueType,
			NumberKind:    mapNumberKind(request.NumberKind),
		},
		TrackerID: trackerID,
	}

	if _, err = facade4trackus.AddTracker(contextWithUser(ctx, userID), facadeRequest); err != nil {
		return convo4trackus.TrackerResult{}, err
	}

	return convo4trackus.TrackerResult{
		TrackerID: trackerID,
		Title:     request.Title,
		Unit:      request.Unit,
	}, nil
}

var randomID = random.ID

// newTrackerID generates a tracker ID guaranteed not to collide with the
// '_'-prefixed standard-ID namespace.
func newTrackerID() string {
	id := randomID(trackerIDLength)
	// random.ID draws only from [a-zA-Z0-9] (github.com/strongo/random), so this
	// loop never actually runs; it exists so a future change to that charset
	// can't silently reopen the standard-ID collision this function guards
	// against.
	for len(id) > 0 && id[0] == const4trackus.StandardIdPrefix {
		id = randomID(trackerIDLength)
	}
	return id
}

func mapValueType(valueType convo4trackus.ValueType) (dbo4trackus.ValueType, error) {
	switch valueType {
	case convo4trackus.ValueTypeInt:
		return dbo4trackus.ValueTypeInt, nil
	case convo4trackus.ValueTypeFloat:
		return dbo4trackus.ValueTypeFloat, nil
	default:
		return "", fmt.Errorf("botapi: unsupported convo4trackus.ValueType: %q", valueType)
	}
}

// mapNumberKind defaults to summable, matching convo4trackus's own
// createTrackerDef doc: "Defaults to summable."
func mapNumberKind(numberKind convo4trackus.NumberKind) dbo4trackus.NumberKind {
	if numberKind == convo4trackus.NumberKindAbsolute {
		return dbo4trackus.NumberKindAbsolute
	}
	return dbo4trackus.NumberKindSummable
}
