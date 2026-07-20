package dto4trackus

import (
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/strongo/validation"
)

type TrackerRequest struct {
	dto4spaceus.SpaceRequest
	TrackerID string `json:"trackerID"`
}

func (v TrackerRequest) Validate() error {
	if err := v.SpaceRequest.Validate(); err != nil {
		return err
	}
	if v.TrackerID == "" {
		return validation.NewErrRecordIsMissingRequiredField("trackerID")
	}
	return nil
}
