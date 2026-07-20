package dbo4trackus

import (
	"fmt"
	"strings"

	"github.com/strongo/validation"
)

type TrackBy string

const (
	TrackBySpace   TrackBy = "space"
	TrackByContact TrackBy = "contact"
	TrackByAsset   TrackBy = "asset"
)

type TrackerBase struct {
	Title      string            `json:"title,omitempty" firestore:"title,omitempty"`
	Emoji      string            `json:"emoji,omitempty" firestore:"emoji,omitempty"`
	TrackBy    []TrackBy         `json:"trackBy" firestore:"trackBy"`
	Categories []TrackerCategory `json:"categories" firestore:"categories"`
}

func (v TrackerBase) Validate() error {
	if len(v.TrackBy) == 0 {
		return validation.NewErrRecordIsMissingRequiredField("trackBy")
	}
	for i, trackBy := range v.TrackBy {
		switch trackBy {
		case "":
			return validation.NewErrRecordIsMissingRequiredField(fmt.Sprintf("trackBy[%d]", i))
		case TrackBySpace, TrackByContact, TrackByAsset: // OK
		default:
			return validation.NewErrBadRecordFieldValue(fmt.Sprintf("trackBy[%d]", i), "unsupported value")
		}
	}
	if v.Emoji != "" && len(v.Emoji) > 8 {
		return validation.NewErrBadRecordFieldValue("emoji", "must be empty or at most 8 characters")
	}
	if len(v.Emoji)%2 != 0 {
		return validation.NewErrBadRecordFieldValue("emoji", "must be empty or have even number of characters")
	}
	if len(v.Categories) == 0 {
		return validation.NewErrRecordIsMissingRequiredField("category")
	}
	for i, category := range v.Categories {
		if category == "" {
			return validation.NewErrBadRecordFieldValue(fmt.Sprintf("categories[%d]", i), "empty value")
		} else if strings.TrimSpace(string(category)) != string(category) {
			return validation.NewErrBadRecordFieldValue(fmt.Sprintf("categories[%d]", i), "value has leading or trailing spaces")
		}
	}
	return nil
}
