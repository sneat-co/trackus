package facade4trackus

import (
	"github.com/sneat-co/sneat-go-core/coretypes"
)

type SharedTrackerRequest struct {
	TrackerID     string              `json:"trackerID"`
	SourceSpaceID coretypes.SpaceID   `json:"sourceSpaceID"`
	TargetSpaceID coretypes.SpaceID   `json:"targetSpaceID"`
	EntityRef     coretypes.EntityRef `json:"entityRef"`
}
