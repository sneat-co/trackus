package dto4trackus

import (
	"fmt"
	"strconv"
	"time"

	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/strongo/validation"
)

type DeleteTrackerPointsRequest struct {
	TrackerRequest
	EntityRef coretypes.EntityRef `json:"entityRef"` // If empty string remove for all targets
	Date      string              `json:"date,omitempty"`
	PointIDs  []string            `json:"pointIDs,omitempty"`
}

func (v DeleteTrackerPointsRequest) Validate() error {
	if err := v.TrackerRequest.Validate(); err != nil {
		return err
	}
	if v.Date == "" && len(v.PointIDs) == 0 && v.EntityRef == "" {
		return validation.NewErrRecordIsMissingRequiredField("date|timeStamp|targetKey")
	}
	if v.Date != "" {
		if _, err := time.Parse("2006-01-02", v.Date); err != nil {
			return err
		}
	}
	if len(v.PointIDs) > 0 {
		for i, pointID := range v.PointIDs {
			if _, err := strconv.ParseInt(pointID, 10, 64); err != nil {
				return validation.NewErrBadRequestFieldValue(fmt.Sprintf("pointIDs[%d]", i), err.Error())
			}
		}
		if v.Date != "" {
			return validation.NewErrBadRecordFieldValue("date", "date and pointID are mutually exclusive")
		}
	}
	if v.EntityRef != "" {
		var targetKey = coretypes.EntityRef(v.EntityRef)
		if err := targetKey.Validate(); err != nil {
			return validation.NewErrBadRecordFieldValue("targetKey", err.Error())
		}
	}
	return nil
}
