package facade4trackus

// seams.go defines package-level vars used as seams for testing.
// Tests override these vars to bypass the real DB runner.

import (
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

// runTrackusSpaceWorker is a seam for testing: replaces dal4trackus.RunTrackusSpaceWorker.
var runTrackusSpaceWorker = dal4trackus.RunTrackusSpaceWorker

// runTrackerWorker is a seam for testing: replaces dal4trackus.RunTrackerWorker.
var runTrackerWorker = dal4trackus.RunTrackerWorker

// runReadonlyTrackusSpaceWorker is a seam for testing: replaces dal4trackus.RunReadonlyTrackusSpaceWorker.
var runReadonlyTrackusSpaceWorker = dal4trackus.RunReadonlyTrackusSpaceWorker

// runSpaceItemWorker is a seam for testing: replaces dal4spaceus.RunSpaceItemWorker.
var runSpaceItemWorker = dal4spaceus.RunSpaceItemWorker[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]

// validateTrackerDbo is a seam for testing tracker validation in unshareTracker.
var validateTrackerDbo = func(t *dbo4trackus.TrackerDbo) error { return t.Validate() }
