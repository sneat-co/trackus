package dto4trackus

import (
	"fmt"
	"strings"
	"time"
	"unicode"

	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/strongo/validation"
)

const maxEntryIDLength = 200

// ValidateEntryID validates an opaque tracker-entry identifier.
//
// Entry IDs used to be Unix-millisecond strings. They are now deliberately
// opaque so callers can supply stable idempotency keys and the server can
// generate collision-resistant IDs. Keep this validation independent of the
// legacy numeric representation.
func ValidateEntryID(entryID string) error {
	if entryID == "" {
		return fmt.Errorf("must not be empty")
	}
	if strings.TrimSpace(entryID) != entryID {
		return fmt.Errorf("leading/trailing spaces are not allowed")
	}
	if len(entryID) > maxEntryIDLength {
		return fmt.Errorf("must not exceed %d bytes", maxEntryIDLength)
	}
	for _, r := range entryID {
		if unicode.IsControl(r) {
			return fmt.Errorf("control characters are not allowed")
		}
	}
	return nil
}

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
			if err := ValidateEntryID(pointID); err != nil {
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
