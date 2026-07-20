package facade4trackus

// seams.go defines package-level vars used as seams for testing.
// Tests override these vars to bypass the real DB runner.

import (
	"github.com/sneat-co/trackus/backend/dal4trackus"
)

// runTrackusSpaceWorker is a seam for testing: replaces dal4trackus.RunTrackusSpaceWorker.
var runTrackusSpaceWorker = dal4trackus.RunTrackusSpaceWorker

// runTrackerWorker is a seam for testing: replaces dal4trackus.RunTrackerWorker.
var runTrackerWorker = dal4trackus.RunTrackerWorker

// runReadonlyTrackusSpaceWorker is a seam for testing: replaces dal4trackus.RunReadonlyTrackusSpaceWorker.
var runReadonlyTrackusSpaceWorker = dal4trackus.RunReadonlyTrackusSpaceWorker
