package dbo4trackus

import (
	"strings"
	"time"

	"github.com/strongo/decimal"
	"github.com/strongo/strongoapp/with"
	"github.com/strongo/validation"
)

// TrackerPointDbo is a single tracker record
type TrackerPointDbo struct {
	TrackerPointBrief
	with.CreatedFields
}

func (v *TrackerPointDbo) Validate() error {
	if err := v.TrackerPointBrief.Validate(); err != nil {
		return err
	}
	if err := v.CreatedFields.Validate(); err != nil {
		return err
	}
	return nil
}

type TrackerPointBrief struct {
	// TimeStamp is a time of the record.
	// Equal to the `createdAt` by default but can be overridden by the user.
	// Should not be used as a key as user can assign the same timestamp to 2 different entries.
	TimeStamp time.Time `json:"ts,omitempty" firestore:"ts,omitempty"`

	// TimeValue is not a time of creation but one of the possible values.
	TimeValue     time.Time           `json:"t,omitempty" firestore:"t,omitempty"`
	IntValue      int                 `json:"i,omitempty" firestore:"i,omitempty"`
	FloatValue    float64             `json:"f,omitempty" firestore:"f,omitempty"`
	StringValue   string              `json:"s,omitempty" firestore:"s,omitempty"`
	BoolValue     bool                `json:"b,omitempty" firestore:"b,omitempty"`
	MoneyValue    decimal.Decimal64p2 `json:"m,omitempty" firestore:"m,omitempty"`
	IntegersValue []int               `json:"I,omitempty" firestore:"I,omitempty"`
	FloatsValue   []float64           `json:"F,omitempty" firestore:"F,omitempty"`

	//
	Note string `json:"n,omitempty" firestore:"n,omitempty"`
}

func (v TrackerPointBrief) Validate() error {
	if v.IntValue == 0 &&
		v.FloatValue == 0 &&
		v.MoneyValue == 0 &&
		v.StringValue == "" &&
		!v.BoolValue &&
		len(v.IntegersValue) == 0 &&
		len(v.FloatsValue) == 0 &&
		v.TimeValue.IsZero() {
		return validation.NewErrRecordIsMissingRequiredField("intValue|textValue|boolValue|moneyValue|timeValue")
	}
	if v.StringValue != "" && strings.TrimSpace(v.StringValue) != v.StringValue {
		return validation.NewErrBadRecordFieldValue("stringValue", "leading/trailing spaces are not allowed")
	}
	if strings.TrimSpace(v.Note) != v.Note {
		return validation.NewErrBadRecordFieldValue("note", "leading/trailing spaces are not allowed")
	}
	return nil
}
