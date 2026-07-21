package facade4trackus

import (
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

// newMoodPulseTrackerRequest builds the TrackerRequest addressing the standard mood-pulse
// tracker for a ritual type.
func newMoodPulseTrackerRequest(spaceID coretypes.SpaceID, rt dbo4trackus.RitualType) dto4trackus.TrackerRequest {
	return dto4trackus.TrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: spaceID},
		TrackerID:    moodPulseTrackerID(rt),
	}
}
