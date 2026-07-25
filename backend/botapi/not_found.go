// Copyright 2026 Sneat

package botapi

import (
	"errors"

	"github.com/strongo/validation"
)

// IsTrackerNotFound reports whether err is facade4trackus.AddTrackerPoint's
// "requested tracker does not exist" rejection.
//
// That error is produced in add_tracker_entry.go's addTrackerPointTx as:
//
//	validation.NewErrBadRequestFieldValue("trackerID", "requested tracker does not exist, ID="+request.TrackerID)
//
// which returns a validation.ErrBadFieldValue{Field: "trackerID"} wrapping
// the package's bad-*request*-field-value sentinel. It is matched by field
// name plus request-vs-record kind rather than by the message text, because
// that is the only other axis available on this error type and it is
// sufficient to disambiguate: the only other "trackerID" field error in this
// module is dto4trackus.TrackerRequest.Validate's "missing required field"
// (confirmed by grep across facade4trackus and dto4trackus), which is a
// bad-*record*-field-value error — same Field, different kind — and so
// fails the IsBadRequestError check below. Substring-matching the message
// was considered and rejected: it would also match that missing-field error
// if its wording ever changed to mention "trackerID" more directly, and it
// breaks silently on any upstream wording change instead of failing loudly.
func (Port) IsTrackerNotFound(err error) bool {
	var fieldErr validation.ErrBadFieldValue
	return errors.As(err, &fieldErr) && fieldErr.Field == "trackerID" && validation.IsBadRequestError(err)
}
