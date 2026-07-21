package dbo4trackus

import (
	"fmt"

	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/strongo/validation"
)

const (
	TrackerStatusActive   = "active"
	TrackerStatusArchived = "archived"
)

// TrackerDbo is a database object for Tracker
type TrackerDbo struct {
	TrackerBase
	WithTrackerEntryBriefs
	Status string `json:"status" firestore:"status"`
	coretypes.WithSharedMap
	PromptText string `json:"promptText,omitempty" firestore:"promptText,omitempty"`
}

// Validate validates TrackerDbo
func (v TrackerDbo) Validate() error {
	if err := v.TrackerBase.Validate(); err != nil {
		return err
	}
	switch v.Status {
	case TrackerStatusActive, TrackerStatusArchived:
	// OK:
	case "":
		return validation.NewErrRecordIsMissingRequiredField("status")
	default:
		return validation.NewErrBadRecordFieldValue("status", fmt.Sprintf("unexpected value: %s", v.Status))
	}
	if err := v.WithTrackerEntryBriefs.Validate(); err != nil {
		return err
	}
	if err := v.WithSharedMap.Validate(); err != nil {
		return err
	}
	if err := v.validateWithShared(); err != nil {
		return err
	}
	return nil
}

func (v TrackerDbo) validateWithShared() error {
	validateSharedFromMap := func(fieldName string, shared coretypes.SharedFromMap) error {
		for spaceID, entities := range shared {
			for entityRef, shareDetail := range entities {
				for i, p := range shareDetail.Permissions {
					if p != PermissionView {
						return validation.NewErrBadRecordFieldValue(
							fmt.Sprintf("%s.%s.%s.%d", fieldName, spaceID, entityRef, i),
							fmt.Sprintf("a tracker can be shared with only %s permission, got: %s", PermissionView, p))
					}
				}
			}
		}
		return nil
	}
	validateSharedToMap := func(fieldName string, shared coretypes.SharedToMap) error {
		for entityRef, spaces := range shared {
			for spaceID, shareDetail := range spaces {
				for i, p := range shareDetail.Permissions {
					if p != PermissionView {
						return validation.NewErrBadRecordFieldValue(
							fmt.Sprintf("%s.%s.%s.%d", fieldName, entityRef, spaceID, i),
							fmt.Sprintf("a tracker can be shared with only %s permission, got: %s", PermissionView, p))
					}
				}
			}
		}
		return nil
	}
	if err := validateSharedToMap("sharedTo", v.SharedTo); err != nil {
		return err
	}
	if err := validateSharedFromMap("sharedFrom", v.SharedFrom); err != nil {
		return err
	}
	return nil
}
