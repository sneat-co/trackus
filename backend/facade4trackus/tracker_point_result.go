package facade4trackus

import (
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

type TrackerPointResult struct {
	Space        dbo4spaceus.SpaceEntry
	Point        dbo4trackus.TrackerPointBriefAndID
	Tracker      dal4trackus.TrackerEntry
	TrackusSpace dal4trackus.TrackusSpaceEntry
}
