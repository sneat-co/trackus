package dbo4trackus

import (
	"fmt"
	"sort"
	"strconv"
	"strings"
	"time"

	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/unit"
	"github.com/strongo/validation"
)

type WithTrackerEntryType struct {
	// Currency code for money, 'C' for degrees Celsius, 'F' for degrees Fahrenheit, 'm'/'ft' for length, 'kg'/'lb' for weight, etc.
	UnitOfMeasure unit.OfMeasure `json:"unitOfMeasure,omitempty" firestore:"unitOfMeasure,omitempty"`

	ValueType  ValueType  `json:"valueType,omitempty" firestore:"valueType,omitempty"`
	NumberKind NumberKind `json:"numberKind" firestore:"numberKind"`
	//
	Precision int `json:"precision,omitempty" firestore:"precision,omitempty"`
	//
	MinValue float64 `json:"min,omitempty" firestore:"min,omitempty"`
	MaxValue float64 `json:"max,omitempty" firestore:"max,omitempty"`
	//
	MinCount int `json:"minCount,omitempty" firestore:"minCount,omitempty"`
	MaxCount int `json:"maxCount,omitempty" firestore:"maxCount,omitempty"`
	//
}

// Validate returns error if an entry type is not valid
func (v WithTrackerEntryType) Validate() error {
	switch v.ValueType {
	case "":
		return validation.NewErrRecordIsMissingRequiredField("valueType")
	case ValueTypeInt, ValueTypeFloat, ValueTypeMoney, ValueTypeIntegers, ValueTypeFloats:
		switch v.NumberKind {
		case "":
			return validation.NewErrRecordIsMissingRequiredField("numberKind")
		case NumberKindSummable, NumberKindAbsolute:
			// OK
		}
	case ValueTypeString, ValueTypeBoolean:
		if v.NumberKind != "" {
			return validation.NewErrBadRecordFieldValue("numberKind", "unexpected value for valueType: "+string(v.ValueType))
		}
	default:
		return validation.NewErrBadRecordFieldValue("valueType", "unknown value: "+string(v.ValueType))
	}
	if v.MinValue > v.MaxValue {
		if v.MaxValue == 0 {
			return validation.NewErrBadRecordFieldValue("min", "must be less than max")
		} else {
			return validation.NewErrBadRecordFieldValue("max", "must be greater than min")
		}
	}
	if v.MinCount > v.MaxCount {
		if v.MaxCount == 0 {
			return validation.NewErrBadRecordFieldValue("minCount", "must be less than maxCount")
		} else {
			return validation.NewErrBadRecordFieldValue("maxCount", "must be greater than minCount")
		}
	}
	if strings.TrimSpace(string(v.UnitOfMeasure)) != string(v.UnitOfMeasure) {
		return validation.NewErrBadRecordFieldValue("unit", "leading/trailing spaces are not allowed")
	}
	if v.Precision < 0 {
		return validation.NewErrBadRecordFieldValue("precision", "must be positive")
	} else if v.Precision != 0 && v.ValueType != ValueTypeFloat && v.ValueType != ValueTypeFloats {
		return validation.NewErrBadRecordFieldValue("precision", "is only allowed for valueType=float|floats")
	}
	return nil
}

type WithTrackerEntryBriefs struct {
	WithTrackerEntryType

	// Entries {'contact:c1': {string(time.UnixMilli): {entry}}
	Entries map[string]map[string]TrackerPointBrief `json:"entries,omitempty" firestore:"entries,omitempty"`
}

// TrimEntriesToMaxCount - TODO: requires proper test
func (v *WithTrackerEntryBriefs) TrimEntriesToMaxCount(entityRef coretypes.EntityRef, maxCount int) (removedIDs []string, err error) {
	var entries []TrackerPointBriefAndID
	if entries, err = v.GetEntriesOrderedByTimeStamp(entityRef); err != nil {
		return
	}
	trimCount := len(entries) - maxCount
	if trimCount <= 0 {
		return
	}
	removedIDs = make([]string, 0, trimCount)
	for _, entry := range entries[:trimCount] {
		removedIDs = append(removedIDs, entry.ID)
	}
	entries = entries[trimCount:]
	entriesMap := make(map[string]TrackerPointBrief, len(entries))
	v.Entries[string(entityRef)] = entriesMap
	for _, entry := range entries {
		entriesMap[entry.ID] = entry.Brief
	}
	return
}

func (v *WithTrackerEntryBriefs) GetLastEntryTime(entityRef coretypes.EntityRef) (lastEntryTime time.Time) {
	for _, brief := range v.Entries[string(entityRef)] {
		if brief.TimeStamp.After(lastEntryTime) {
			lastEntryTime = brief.TimeStamp
		}
	}
	return
}

func (v *WithTrackerEntryBriefs) GetEntriesOrderedByTimeStamp(entityRef coretypes.EntityRef) (entries []TrackerPointBriefAndID, err error) {
	entries = v.GetEntries(entityRef)
	err = SortEntryBriefsByTimeStamp(entries)
	return
}

// AddEntry adds an entry using the legacy Unix-millisecond storage key.
//
// Deprecated: new write paths should call AddEntryWithID with an opaque,
// collision-resistant ID. This wrapper remains for source compatibility with
// callers that still rely on the old method.
func (v *WithTrackerEntryBriefs) AddEntry(entityRef coretypes.EntityRef, createdAt time.Time, entryBrief TrackerPointBrief) update.Update {
	return v.AddEntryWithID(entityRef, strconv.FormatInt(createdAt.UnixMilli(), 10), createdAt, entryBrief)
}

// AddEntryWithID adds or replaces an entry under entryID.
//
// Reusing an entryID intentionally overwrites the same map item. That makes a
// retried caller request idempotent: it cannot create a duplicate entry.
func (v *WithTrackerEntryBriefs) AddEntryWithID(
	entityRef coretypes.EntityRef,
	entryID string,
	createdAt time.Time,
	entryBrief TrackerPointBrief,
) update.Update {
	if createdAt.IsZero() {
		panic("createdAt is zero")
	}
	if entryID == "" {
		panic("entryID is empty")
	}
	//if v.FirstEntryTime == nil || entryBrief.ID.Before(*v.FirstEntryTime) {
	//	v.FirstEntryTime = &entryBrief.ID
	//}
	//if v.LastEntryTime == nil || entryBrief.ID.After(*v.LastEntryTime) {
	//	v.LastEntryTime = &entryBrief.ID
	//}
	if v.Entries == nil {
		v.Entries = make(map[string]map[string]TrackerPointBrief)
	}

	var ok bool
	var entries map[string]TrackerPointBrief
	if entries, ok = v.Entries[string(entityRef)]; !ok {
		entries = map[string]TrackerPointBrief{entryID: entryBrief}
	} else {
		entries[entryID] = entryBrief
	}
	v.Entries[string(entityRef)] = entries
	fieldPath := []string{"entries", string(entityRef), entryID}
	return update.ByFieldPath(fieldPath, entryBrief)
}

type TrackerPointBriefAndID struct {
	ID    string
	Brief TrackerPointBrief
}

func (v *WithTrackerEntryBriefs) GetEntries(ref coretypes.EntityRef) (entries []TrackerPointBriefAndID) {
	entityEntries := v.Entries[string(ref)]
	if len(entityEntries) == 0 {
		return
	}
	entries = make([]TrackerPointBriefAndID, 0, len(entityEntries))
	for id, brief := range entityEntries {
		entries = append(entries, TrackerPointBriefAndID{ID: id, Brief: brief})
	}
	return
}

// SortEntryBriefsByTimeStamp sorts by timestamp
func SortEntryBriefsByTimeStamp(entries []TrackerPointBriefAndID) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = r.(error)
		}
	}()
	getTime := func(k int) (t time.Time) {
		t = entries[k].Brief.TimeStamp
		if t.IsZero() {
			ms, e := strconv.ParseInt(entries[k].ID, 10, 64)
			if e != nil {
				panic(fmt.Errorf("failed to parse entry ID as int at index %d: %w", k, e))
			}
			t = time.UnixMilli(ms)
		}
		return
	}
	sort.Slice(entries, func(i, j int) bool {
		iTS := getTime(i)
		jTS := getTime(j)
		return iTS.Before(jTS)
	})
	return err
}

type Day struct { // Naming could be better
	ID              string
	EntriesByEntity map[string][]TrackerPointBrief
}

func (v Day) Date() time.Time {
	date, _ := time.Parse(time.DateOnly, v.ID)
	return date
}

func getDateID(t time.Time) string {
	return t.Format(time.DateOnly)
}

func (v *WithTrackerEntryBriefs) GetEntriesByDayAndEntity(maxNumberOfDays int) (days []Day) {
	if len(v.Entries) == 0 {
		return
	}
	entriesByDataAndEntity := make(map[string]map[string][]TrackerPointBrief)

	for entityRef, entries := range v.Entries {
		if len(entries) == 0 {
			continue
		}

		for _, entry := range entries {
			dateID := getDateID(entry.TimeStamp)
			entriesByEntity, hasDate := entriesByDataAndEntity[dateID]
			if !hasDate {
				entriesByEntity = make(map[string][]TrackerPointBrief)
				entriesByDataAndEntity[dateID] = entriesByEntity
			}
			entriesByEntity[entityRef] = append(entriesByEntity[entityRef], entry)
		}
	}

	for dateID, entriesByEntity := range entriesByDataAndEntity {
		day := Day{
			ID:              dateID,
			EntriesByEntity: entriesByEntity,
		}
		days = append(days, day)
	}
	sort.Slice(days, func(i, j int) bool {
		return days[i].ID < days[j].ID
	})

	if count := len(days); count > maxNumberOfDays {
		days = days[count-maxNumberOfDays-1:]
	}

	return days
}

// Validate returns error if entries are not valid
func (v *WithTrackerEntryBriefs) Validate() error {
	if err := v.WithTrackerEntryType.Validate(); err != nil {
		return err
	}

	for trackBy, entries := range v.Entries {
		if trackBy == "" {
			return validation.NewErrBadRecordFieldValue("entries", "has empty key string")
		}
		for id, entry := range entries {
			if entry.IntValue != 0 && v.ValueType != ValueTypeInt {
				return validation.NewErrBadRecordFieldValue(
					fmt.Sprintf("entries.%s.%s", trackBy, id),
					string(v.ValueType)+"tracker got unexpected int value")
			}
			if entry.StringValue != "" && v.ValueType != ValueTypeString {
				return validation.NewErrBadRecordFieldValue(
					fmt.Sprintf("entries.%s.%s", trackBy, id),
					string(v.ValueType)+" tracker got unexpected string value")
			}
			if entry.BoolValue && v.ValueType != ValueTypeBoolean {
				return validation.NewErrBadRecordFieldValue(
					fmt.Sprintf("entries.%s.%s", trackBy, id),
					string(v.ValueType)+" tracker got unexpected boolean value")
			}
			if entry.MoneyValue != 0 && v.ValueType != ValueTypeMoney {
				return validation.NewErrBadRecordFieldValue(
					fmt.Sprintf("entries.%s.%s", trackBy, id),
					string(v.ValueType)+" tracker got unexpected money value")
			}
			if len(entry.IntegersValue) > 0 && v.ValueType != ValueTypeIntegers {
				return validation.NewErrBadRecordFieldValue(
					fmt.Sprintf("entries.%s.%s", trackBy, id),
					string(v.ValueType)+" tracker got unexpected integers value")
			}
			if len(entry.FloatsValue) > 0 && v.ValueType != ValueTypeFloats {
				return validation.NewErrBadRecordFieldValue(
					fmt.Sprintf("entries.%s.%s", trackBy, id),
					string(v.ValueType)+" tracker got unexpected floats value")
			}
			//if id > 0 && entry.ID.Before(entries[id-1].ID) {
			//	return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s", trackBy, id), "time is before previous entry")
			//}
			if err := entry.Validate(); err != nil {
				return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s", trackBy, id), err.Error())
			}
			if v.MinValue != 0 || v.MaxValue != 0 {
				outOfRange := func(value float64) string {
					return fmt.Sprintf("%g is out of range (min=%g,max=%g)", value, v.MinValue, v.MaxValue)
				}
				switch v.ValueType {
				case ValueTypeInt:
					if entry.IntValue < int(v.MinValue) || entry.IntValue > int(v.MaxValue) {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s.intValue", trackBy, id), outOfRange(float64(entry.IntValue)))
					}
				case ValueTypeFloat:
					if entry.FloatValue < v.MinValue || entry.FloatValue > v.MaxValue {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s.floatValue", trackBy, id), outOfRange(entry.FloatValue))
					}
				case ValueTypeIntegers:
					for j, iv := range entry.IntegersValue {
						if iv < int(v.MinValue) || iv > int(v.MaxValue) {
							return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s.integersValue[%d]", trackBy, id, j), outOfRange(float64(iv)))
						}
					}
				case ValueTypeFloats:
					for j, fv := range entry.FloatsValue {
						if fv < v.MinValue || fv > v.MaxValue {
							return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s.floatsValue[%d]", trackBy, id, j), outOfRange(fv))
						}
					}
				case ValueTypeMoney:
					if value := entry.MoneyValue.AsFloat64(); value < v.MinValue || value > v.MaxValue {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s.moneyValue", trackBy, id), outOfRange(value))
					}
				case ValueTypeString:
					if l := len(entry.StringValue); l < int(v.MinValue) || l > int(v.MaxValue) {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("entries.%s.%s.stringValue", trackBy, id), outOfRange(float64(l)))
					}
				}
			}
			if v.MinCount != 0 || v.MaxCount != 0 {
				switch v.ValueType {
				case ValueTypeIntegers:
					if l := len(entry.IntegersValue); l < v.MinCount || l > v.MaxCount {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("len(entries.%s.%s.integersValue)", trackBy, id), fmt.Sprintf("%d is out of range (min=%d,max=%d)", l, v.MinCount, v.MaxCount))
					}
				case ValueTypeFloats:
					if l := len(entry.FloatsValue); l < v.MinCount || l > v.MaxCount {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("len(entries.%s.%s.floatsValue)", trackBy, id), fmt.Sprintf("%d is out of range (min=%d,max=%d)", l, v.MinCount, v.MaxCount))
					}
				case ValueTypeString:
					if l := len(entry.StringValue); l < v.MinCount || l > v.MaxCount {
						return validation.NewErrBadRecordFieldValue(fmt.Sprintf("len(entries.%s.%s.stringValue)", trackBy, id), fmt.Sprintf("%d is out of range (min=%d,max=%d)", l, v.MinCount, v.MaxCount))
					}
				}
			}
		}
	}

	return nil
}
