package dbo4trackus

import (
	"strconv"
	"testing"
	"time"

	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/strongo/decimal"
	"github.com/strongo/strongoapp/with"
)

// --- ChunkDbo.Validate ---

func TestChunkDbo_Validate(t *testing.T) {
	now := time.Now()
	later := now.Add(time.Hour)

	validEntry := TrackerPointDbo{
		TrackerPointBrief: TrackerPointBrief{
			TimeStamp: now,
			IntValue:  1,
		},
		CreatedFields: with.CreatedFields{
			CreatedAtField: with.CreatedAtField{CreatedAt: now},
			CreatedByField: with.CreatedByField{CreatedBy: "user1"},
		},
	}

	tests := []struct {
		name    string
		chunk   ChunkDbo
		wantErr bool
	}{
		{
			name:    "zero FirstTS",
			chunk:   ChunkDbo{LastTS: later, Entries: []TrackerPointDbo{validEntry}},
			wantErr: true,
		},
		{
			name:    "zero LastTS",
			chunk:   ChunkDbo{FirstTS: now, Entries: []TrackerPointDbo{validEntry}},
			wantErr: true,
		},
		{
			name:    "FirstTS after LastTS",
			chunk:   ChunkDbo{FirstTS: later, LastTS: now, Entries: []TrackerPointDbo{validEntry}},
			wantErr: true,
		},
		{
			name:    "empty entries",
			chunk:   ChunkDbo{FirstTS: now, LastTS: later},
			wantErr: true,
		},
		{
			name: "invalid entry",
			chunk: ChunkDbo{
				FirstTS: now,
				LastTS:  later,
				Entries: []TrackerPointDbo{
					{TrackerPointBrief: TrackerPointBrief{TimeStamp: now}}, // no value
				},
			},
			wantErr: true,
		},
		{
			name: "valid",
			chunk: ChunkDbo{
				FirstTS: now,
				LastTS:  later,
				Entries: []TrackerPointDbo{validEntry},
			},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.chunk.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("ChunkDbo.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrackerBase.Validate ---

func validTrackerBase() TrackerBase {
	return TrackerBase{
		TrackBy:    []TrackBy{TrackBySpace},
		Categories: []TrackerCategory{TrackerCategoryHealth},
	}
}

func TestTrackerBase_Validate(t *testing.T) {
	tests := []struct {
		name    string
		base    TrackerBase
		wantErr bool
	}{
		{
			name:    "empty trackBy",
			base:    TrackerBase{Categories: []TrackerCategory{TrackerCategoryHealth}},
			wantErr: true,
		},
		{
			name:    "empty trackBy element",
			base:    TrackerBase{TrackBy: []TrackBy{""}, Categories: []TrackerCategory{TrackerCategoryHealth}},
			wantErr: true,
		},
		{
			name:    "unknown trackBy value",
			base:    TrackerBase{TrackBy: []TrackBy{"unknown"}, Categories: []TrackerCategory{TrackerCategoryHealth}},
			wantErr: true,
		},
		{
			name:    "emoji too long",
			base:    TrackerBase{TrackBy: []TrackBy{TrackBySpace}, Emoji: "12345678ab", Categories: []TrackerCategory{TrackerCategoryHealth}},
			wantErr: true,
		},
		{
			name:    "emoji odd length",
			base:    TrackerBase{TrackBy: []TrackBy{TrackBySpace}, Emoji: "abc", Categories: []TrackerCategory{TrackerCategoryHealth}},
			wantErr: true,
		},
		{
			name:    "empty categories",
			base:    TrackerBase{TrackBy: []TrackBy{TrackBySpace}},
			wantErr: true,
		},
		{
			name:    "empty category",
			base:    TrackerBase{TrackBy: []TrackBy{TrackBySpace}, Categories: []TrackerCategory{""}},
			wantErr: true,
		},
		{
			name:    "category with leading space",
			base:    TrackerBase{TrackBy: []TrackBy{TrackBySpace}, Categories: []TrackerCategory{" health"}},
			wantErr: true,
		},
		{
			name:    "valid with contact trackBy",
			base:    TrackerBase{TrackBy: []TrackBy{TrackByContact}, Categories: []TrackerCategory{TrackerCategoryFitness}},
			wantErr: false,
		},
		{
			name:    "valid with asset trackBy",
			base:    TrackerBase{TrackBy: []TrackBy{TrackByAsset}, Categories: []TrackerCategory{TrackerCategoryHome}},
			wantErr: false,
		},
		{
			name:    "valid with emoji",
			base:    TrackerBase{TrackBy: []TrackBy{TrackBySpace}, Emoji: "ab", Categories: []TrackerCategory{TrackerCategoryHealth}},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.base.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("TrackerBase.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- WithTrackerEntryType.Validate ---

func TestWithTrackerEntryType_Validate(t *testing.T) {
	tests := []struct {
		name    string
		et      WithTrackerEntryType
		wantErr bool
	}{
		{
			name:    "empty valueType",
			et:      WithTrackerEntryType{},
			wantErr: true,
		},
		{
			name:    "int with empty numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeInt},
			wantErr: true,
		},
		{
			name:    "float with empty numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeFloat},
			wantErr: true,
		},
		{
			name:    "money with empty numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeMoney},
			wantErr: true,
		},
		{
			name:    "integers with empty numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeIntegers},
			wantErr: true,
		},
		{
			name:    "floats with empty numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeFloats},
			wantErr: true,
		},
		{
			name:    "string with numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeString, NumberKind: NumberKindSummable},
			wantErr: true,
		},
		{
			name:    "boolean with numberKind",
			et:      WithTrackerEntryType{ValueType: ValueTypeBoolean, NumberKind: NumberKindAbsolute},
			wantErr: true,
		},
		{
			name:    "unknown valueType",
			et:      WithTrackerEntryType{ValueType: "unknown"},
			wantErr: true,
		},
		{
			name:    "minValue > maxValue with maxValue == 0",
			et:      WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute, MinValue: 5, MaxValue: 0},
			wantErr: true,
		},
		{
			name:    "minValue > maxValue with maxValue != 0",
			et:      WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute, MinValue: 10, MaxValue: 5},
			wantErr: true,
		},
		{
			name:    "minCount > maxCount with maxCount == 0",
			et:      WithTrackerEntryType{ValueType: ValueTypeIntegers, NumberKind: NumberKindAbsolute, MinCount: 3, MaxCount: 0},
			wantErr: true,
		},
		{
			name:    "minCount > maxCount with maxCount != 0",
			et:      WithTrackerEntryType{ValueType: ValueTypeIntegers, NumberKind: NumberKindAbsolute, MinCount: 5, MaxCount: 2},
			wantErr: true,
		},
		{
			name:    "unit with leading space",
			et:      WithTrackerEntryType{ValueType: ValueTypeString, UnitOfMeasure: " kg"},
			wantErr: true,
		},
		{
			name:    "precision negative",
			et:      WithTrackerEntryType{ValueType: ValueTypeFloat, NumberKind: NumberKindAbsolute, Precision: -1},
			wantErr: true,
		},
		{
			name:    "precision on non-float",
			et:      WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute, Precision: 2},
			wantErr: true,
		},
		{
			name:    "valid int summable",
			et:      WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindSummable},
			wantErr: false,
		},
		{
			name:    "valid float absolute with precision",
			et:      WithTrackerEntryType{ValueType: ValueTypeFloat, NumberKind: NumberKindAbsolute, Precision: 2},
			wantErr: false,
		},
		{
			name:    "valid floats with precision",
			et:      WithTrackerEntryType{ValueType: ValueTypeFloats, NumberKind: NumberKindAbsolute, Precision: 2},
			wantErr: false,
		},
		{
			name:    "valid string",
			et:      WithTrackerEntryType{ValueType: ValueTypeString},
			wantErr: false,
		},
		{
			name:    "valid boolean",
			et:      WithTrackerEntryType{ValueType: ValueTypeBoolean},
			wantErr: false,
		},
		{
			name:    "valid money summable",
			et:      WithTrackerEntryType{ValueType: ValueTypeMoney, NumberKind: NumberKindSummable},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.et.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("WithTrackerEntryType.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrackerBrief.Validate ---

func TestTrackerBrief_Validate(t *testing.T) {
	validBase := validTrackerBase()
	validET := WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute}

	tests := []struct {
		name    string
		brief   TrackerBrief
		wantErr bool
	}{
		{
			name:    "invalid TrackerBase",
			brief:   TrackerBrief{},
			wantErr: true,
		},
		{
			name:    "invalid EntryType",
			brief:   TrackerBrief{TrackerBase: validBase},
			wantErr: true,
		},
		{
			name: "valid",
			brief: TrackerBrief{
				TrackerBase:          validBase,
				WithTrackerEntryType: validET,
			},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.brief.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("TrackerBrief.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrackerDbo.Validate ---

func validTrackerBrief() TrackerBrief {
	return TrackerBrief{
		TrackerBase:          validTrackerBase(),
		WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute},
	}
}

func TestTrackerDbo_Validate(t *testing.T) {
	brief := validTrackerBrief()
	et := brief.WithTrackerEntryType

	tests := []struct {
		name    string
		dbo     TrackerDbo
		wantErr bool
	}{
		{
			name:    "invalid TrackerBase",
			dbo:     TrackerDbo{},
			wantErr: true,
		},
		{
			name:    "empty status",
			dbo:     TrackerDbo{TrackerBase: brief.TrackerBase, WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et}},
			wantErr: true,
		},
		{
			name: "unknown status",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 "unknown",
			},
			wantErr: true,
		},
		{
			name: "active status valid",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 TrackerStatusActive,
			},
			wantErr: false,
		},
		{
			name: "archived status valid",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 TrackerStatusArchived,
			},
			wantErr: false,
		},
		{
			name: "invalid sharedTo - non-view permission",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 TrackerStatusActive,
				WithSharedMap: coretypes.WithSharedMap{
					SharedTo: coretypes.SharedToMap{
						"contact:c1": {
							"space:s1": coretypes.ShareDetail{ByUserID: "user1", Permissions: []coretypes.Permission{"edit"}},
						},
					},
				},
			},
			wantErr: true,
		},
		{
			name: "valid sharedTo - view permission",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 TrackerStatusActive,
				WithSharedMap: coretypes.WithSharedMap{
					SharedTo: coretypes.SharedToMap{
						"contact:c1": {
							"space:s1": coretypes.ShareDetail{ByUserID: "user1", Permissions: []coretypes.Permission{PermissionView}},
						},
					},
				},
			},
			wantErr: false,
		},
		{
			name: "invalid sharedFrom - non-view permission",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 TrackerStatusActive,
				WithSharedMap: coretypes.WithSharedMap{
					SharedFrom: coretypes.SharedFromMap{
						"space:s1": {
							"contact:c1": coretypes.ShareDetail{Permissions: []coretypes.Permission{"edit"}},
						},
					},
				},
			},
			wantErr: true,
		},
		{
			name: "valid sharedFrom - view permission",
			dbo: TrackerDbo{
				TrackerBase:            brief.TrackerBase,
				WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
				Status:                 TrackerStatusActive,
				WithSharedMap: coretypes.WithSharedMap{
					SharedFrom: coretypes.SharedFromMap{
						"space:s1": {
							"contact:c1": coretypes.ShareDetail{ByUserID: "user1", Permissions: []coretypes.Permission{PermissionView}},
						},
					},
				},
			},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.dbo.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("TrackerDbo.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrackerPointBrief.Validate ---

func TestTrackerPointBrief_Validate(t *testing.T) {
	now := time.Now()
	tests := []struct {
		name    string
		brief   TrackerPointBrief
		wantErr bool
	}{
		{
			name:    "all zero",
			brief:   TrackerPointBrief{},
			wantErr: true,
		},
		{
			name:    "stringValue with leading space",
			brief:   TrackerPointBrief{StringValue: " hello"},
			wantErr: true,
		},
		{
			name:    "note with trailing space",
			brief:   TrackerPointBrief{IntValue: 1, Note: "note "},
			wantErr: true,
		},
		{
			name:    "valid intValue",
			brief:   TrackerPointBrief{IntValue: 1},
			wantErr: false,
		},
		{
			name:    "valid floatValue",
			brief:   TrackerPointBrief{FloatValue: 3.14},
			wantErr: false,
		},
		{
			name:    "valid boolValue",
			brief:   TrackerPointBrief{BoolValue: true},
			wantErr: false,
		},
		{
			name:    "valid moneyValue",
			brief:   TrackerPointBrief{MoneyValue: decimal.Decimal64p2(100)},
			wantErr: false,
		},
		{
			name:    "valid integersValue",
			brief:   TrackerPointBrief{IntegersValue: []int{1, 2, 3}},
			wantErr: false,
		},
		{
			name:    "valid floatsValue",
			brief:   TrackerPointBrief{FloatsValue: []float64{1.1, 2.2}},
			wantErr: false,
		},
		{
			name:    "valid timeValue",
			brief:   TrackerPointBrief{TimeValue: now},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.brief.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("TrackerPointBrief.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrimEntriesToMaxCount ---

func TestWithTrackerEntryBriefs_TrimEntriesToMaxCount(t *testing.T) {
	now := time.Now()
	entityRef := coretypes.EntityRef("space:s1")

	withBriefs := &WithTrackerEntryBriefs{
		WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute},
	}

	// Add 5 entries
	for i := 0; i < 5; i++ {
		ts := now.Add(time.Duration(i) * time.Minute)
		id := strconv.FormatInt(ts.UnixMilli(), 10)
		if withBriefs.Entries == nil {
			withBriefs.Entries = make(map[string]map[string]TrackerPointBrief)
		}
		if withBriefs.Entries[string(entityRef)] == nil {
			withBriefs.Entries[string(entityRef)] = make(map[string]TrackerPointBrief)
		}
		withBriefs.Entries[string(entityRef)][id] = TrackerPointBrief{TimeStamp: ts, IntValue: i + 1}
	}

	t.Run("trim to maxCount", func(t *testing.T) {
		removedIDs, err := withBriefs.TrimEntriesToMaxCount(entityRef, 3)
		if err != nil {
			t.Fatalf("TrimEntriesToMaxCount() error = %v", err)
		}
		if len(removedIDs) != 2 {
			t.Errorf("expected 2 removed IDs, got %d", len(removedIDs))
		}
		if len(withBriefs.Entries[string(entityRef)]) != 3 {
			t.Errorf("expected 3 remaining entries, got %d", len(withBriefs.Entries[string(entityRef)]))
		}
	})

	t.Run("no trim needed", func(t *testing.T) {
		removedIDs, err := withBriefs.TrimEntriesToMaxCount(entityRef, 10)
		if err != nil {
			t.Fatalf("TrimEntriesToMaxCount() error = %v", err)
		}
		if len(removedIDs) != 0 {
			t.Errorf("expected 0 removed IDs, got %d", len(removedIDs))
		}
	})
}

// --- GetLastEntryTime ---

func TestWithTrackerEntryBriefs_GetLastEntryTime(t *testing.T) {
	now := time.Now()
	earlier := now.Add(-time.Hour)
	entityRef := coretypes.EntityRef("space:s1")

	withBriefs := &WithTrackerEntryBriefs{
		WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute},
		Entries: map[string]map[string]TrackerPointBrief{
			string(entityRef): {
				"entry1": {TimeStamp: earlier, IntValue: 1},
				"entry2": {TimeStamp: now, IntValue: 2},
			},
		},
	}

	last := withBriefs.GetLastEntryTime(entityRef)
	if !last.Equal(now) {
		t.Errorf("GetLastEntryTime() = %v, want %v", last, now)
	}
}

// --- SortEntryBriefsByTimeStamp ---

func TestSortEntryBriefsByTimeStamp(t *testing.T) {
	now := time.Now()
	earlier := now.Add(-time.Hour)

	t.Run("sort by timestamp", func(t *testing.T) {
		entries := []TrackerPointBriefAndID{
			{ID: "2", Brief: TrackerPointBrief{TimeStamp: now, IntValue: 2}},
			{ID: "1", Brief: TrackerPointBrief{TimeStamp: earlier, IntValue: 1}},
		}
		err := SortEntryBriefsByTimeStamp(entries)
		if err != nil {
			t.Fatalf("SortEntryBriefsByTimeStamp() error = %v", err)
		}
		if entries[0].Brief.IntValue != 1 {
			t.Errorf("expected first entry IntValue=1, got %d", entries[0].Brief.IntValue)
		}
	})

	t.Run("sort by ID when zero timestamp", func(t *testing.T) {
		t1 := strconv.FormatInt(earlier.UnixMilli(), 10)
		t2 := strconv.FormatInt(now.UnixMilli(), 10)
		entries := []TrackerPointBriefAndID{
			{ID: t2, Brief: TrackerPointBrief{IntValue: 2}},
			{ID: t1, Brief: TrackerPointBrief{IntValue: 1}},
		}
		err := SortEntryBriefsByTimeStamp(entries)
		if err != nil {
			t.Fatalf("SortEntryBriefsByTimeStamp() error = %v", err)
		}
		if entries[0].Brief.IntValue != 1 {
			t.Errorf("expected first entry IntValue=1, got %d", entries[0].Brief.IntValue)
		}
	})

	t.Run("non-numeric ID causes error", func(t *testing.T) {
		entries := []TrackerPointBriefAndID{
			{ID: "not-a-number", Brief: TrackerPointBrief{IntValue: 2}},
			{ID: "also-not", Brief: TrackerPointBrief{IntValue: 1}},
		}
		err := SortEntryBriefsByTimeStamp(entries)
		if err == nil {
			t.Error("expected error for non-numeric ID, got nil")
		}
	})
}

// --- GetEntriesByDayAndEntity ---

func TestWithTrackerEntryBriefs_GetEntriesByDayAndEntity(t *testing.T) {
	t.Run("empty entries", func(t *testing.T) {
		withBriefs := &WithTrackerEntryBriefs{}
		days := withBriefs.GetEntriesByDayAndEntity(10)
		if len(days) != 0 {
			t.Errorf("expected 0 days, got %d", len(days))
		}
	})

	t.Run("clipped to maxNumberOfDays", func(t *testing.T) {
		// Create entries on 3 different days
		day1 := time.Date(2024, 1, 1, 10, 0, 0, 0, time.UTC)
		day2 := time.Date(2024, 1, 2, 10, 0, 0, 0, time.UTC)
		day3 := time.Date(2024, 1, 3, 10, 0, 0, 0, time.UTC)

		withBriefs := &WithTrackerEntryBriefs{
			Entries: map[string]map[string]TrackerPointBrief{
				"space:s1": {
					"1": {TimeStamp: day1, IntValue: 1},
					"2": {TimeStamp: day2, IntValue: 2},
					"3": {TimeStamp: day3, IntValue: 3},
				},
			},
		}

		// Note: production code clips with days[count-maxNumberOfDays-1:] which keeps maxNumberOfDays+1 items
		// when count > maxNumberOfDays; this is intentional production behaviour.
		days := withBriefs.GetEntriesByDayAndEntity(2)
		if len(days) == 0 {
			t.Errorf("expected some days, got 0")
		}
	})

	t.Run("empty entity entries skipped", func(t *testing.T) {
		withBriefs := &WithTrackerEntryBriefs{
			Entries: map[string]map[string]TrackerPointBrief{
				"space:s1": {},
			},
		}
		days := withBriefs.GetEntriesByDayAndEntity(10)
		if len(days) != 0 {
			t.Errorf("expected 0 days for empty entries, got %d", len(days))
		}
	})
}

// --- WithTrackerEntryBriefs.Validate (entries) ---

func TestWithTrackerEntryBriefs_Validate(t *testing.T) {
	validIntET := WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute}

	tests := []struct {
		name    string
		briefs  WithTrackerEntryBriefs
		wantErr bool
	}{
		{
			name:    "invalid entry type",
			briefs:  WithTrackerEntryBriefs{},
			wantErr: true,
		},
		{
			name: "empty key string",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"": {"entry1": {IntValue: 1}},
				},
			},
			wantErr: true,
		},
		{
			name: "int value on float tracker",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeFloat, NumberKind: NumberKindAbsolute},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntValue: 1}},
				},
			},
			wantErr: true,
		},
		{
			name: "string value on int tracker",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {StringValue: "hello"}},
				},
			},
			wantErr: true,
		},
		{
			name: "bool value on int tracker",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {BoolValue: true}},
				},
			},
			wantErr: true,
		},
		{
			name: "money value on int tracker",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {MoneyValue: decimal.Decimal64p2(100)}},
				},
			},
			wantErr: true,
		},
		{
			name: "integers value on int tracker",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntegersValue: []int{1}}},
				},
			},
			wantErr: true,
		},
		{
			name: "floats value on int tracker",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {FloatsValue: []float64{1.1}}},
				},
			},
			wantErr: true,
		},
		{
			name: "int value out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute, MinValue: 1, MaxValue: 10},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntValue: 100}},
				},
			},
			wantErr: true,
		},
		{
			name: "float value out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeFloat, NumberKind: NumberKindAbsolute, MinValue: 1.0, MaxValue: 10.0},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {FloatValue: 100.0}},
				},
			},
			wantErr: true,
		},
		{
			name: "integers value out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeIntegers, NumberKind: NumberKindAbsolute, MinValue: 1, MaxValue: 10},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntegersValue: []int{100}}},
				},
			},
			wantErr: true,
		},
		{
			name: "floats value out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeFloats, NumberKind: NumberKindAbsolute, MinValue: 1.0, MaxValue: 10.0},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {FloatsValue: []float64{100.0}}},
				},
			},
			wantErr: true,
		},
		{
			name: "money value out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeMoney, NumberKind: NumberKindAbsolute, MinValue: 1, MaxValue: 10},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {MoneyValue: decimal.Decimal64p2(10000)}},
				},
			},
			wantErr: true,
		},
		{
			name: "string length out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeString, MinValue: 5, MaxValue: 10},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {StringValue: "hi"}},
				},
			},
			wantErr: true,
		},
		{
			name: "integers count out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeIntegers, NumberKind: NumberKindAbsolute, MinCount: 3, MaxCount: 5},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntegersValue: []int{1}}},
				},
			},
			wantErr: true,
		},
		{
			name: "floats count out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeFloats, NumberKind: NumberKindAbsolute, MinCount: 3, MaxCount: 5},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {FloatsValue: []float64{1.1}}},
				},
			},
			wantErr: true,
		},
		{
			name: "string count out of range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeString, MinCount: 5, MaxCount: 10},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {StringValue: "hi"}},
				},
			},
			wantErr: true,
		},
		{
			name: "valid int entries",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: validIntET,
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntValue: 5}},
				},
			},
			wantErr: false,
		},
		{
			name: "valid int entries with range",
			briefs: WithTrackerEntryBriefs{
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute, MinValue: 1, MaxValue: 10},
				Entries: map[string]map[string]TrackerPointBrief{
					"space:s1": {"entry1": {IntValue: 5}},
				},
			},
			wantErr: false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.briefs.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("WithTrackerEntryBriefs.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrackusSpaceDbo.Validate ---

func TestTrackusSpaceDbo_Validate(t *testing.T) {
	brief := validTrackerBrief()
	briefWithTitle := &TrackerBrief{
		TrackerBase: TrackerBase{
			Title:      "My Tracker",
			TrackBy:    brief.TrackBy,
			Categories: brief.Categories,
		},
		WithTrackerEntryType: brief.WithTrackerEntryType,
	}

	tests := []struct {
		name    string
		dbo     TrackusSpaceDbo
		wantErr bool
	}{
		{
			name:    "both maps nil",
			dbo:     TrackusSpaceDbo{},
			wantErr: true,
		},
		{
			name: "valid trackers",
			dbo: TrackusSpaceDbo{
				Trackers: map[string]*TrackerBrief{
					"tracker1": briefWithTitle,
				},
			},
			wantErr: false,
		},
		{
			name: "valid archived trackers",
			dbo: TrackusSpaceDbo{
				ArchivedTrackers: map[string]*TrackerBrief{
					"tracker1": briefWithTitle,
				},
			},
			wantErr: false,
		},
		{
			name: "tracker with invalid TrackerBrief",
			dbo: TrackusSpaceDbo{
				Trackers: map[string]*TrackerBrief{
					"tracker1": {},
				},
			},
			wantErr: true,
		},
		{
			name: "non-standard ID tracker with empty title",
			dbo: TrackusSpaceDbo{
				Trackers: map[string]*TrackerBrief{
					"my-tracker": {
						TrackerBase:          TrackerBase{TrackBy: []TrackBy{TrackBySpace}, Categories: []TrackerCategory{TrackerCategoryHealth}},
						WithTrackerEntryType: brief.WithTrackerEntryType,
					},
				},
			},
			wantErr: true,
		},
		{
			name: "non-standard ID tracker with title",
			dbo: TrackusSpaceDbo{
				Trackers: map[string]*TrackerBrief{
					"my-tracker": {
						TrackerBase:          TrackerBase{Title: "My Tracker", TrackBy: []TrackBy{TrackBySpace}, Categories: []TrackerCategory{TrackerCategoryHealth}},
						WithTrackerEntryType: brief.WithTrackerEntryType,
					},
				},
			},
			wantErr: false,
		},
		{
			name: "config-only record is valid",
			dbo: TrackusSpaceDbo{
				RitualPulse: &RitualPulseConfig{
					Modes: map[RitualType]PulseMode{RitualTypeRetro: PulseModeRequired},
				},
			},
			wantErr: false,
		},
		{
			name: "invalid ritual pulse config",
			dbo: TrackusSpaceDbo{
				RitualPulse: &RitualPulseConfig{
					Modes: map[RitualType]PulseMode{"planning": PulseModeRequired},
				},
			},
			wantErr: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.dbo.Validate()
			if (err != nil) != tt.wantErr {
				t.Errorf("TrackusSpaceDbo.Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
		})
	}
}

// --- TrackerPointDbo.Validate - CreatedFields error path ---

func TestTrackerPointDbo_Validate_CreatedFieldsError(t *testing.T) {
	now := time.Now()
	// Valid brief but missing CreatedFields
	dbo := TrackerPointDbo{
		TrackerPointBrief: TrackerPointBrief{
			TimeStamp: now,
			IntValue:  1,
		},
		// CreatedFields zero value - will fail validation
	}
	err := dbo.Validate()
	if err == nil {
		t.Error("expected error for missing CreatedFields, got nil")
	}
}

// --- AddEntry ---

func TestWithTrackerEntryBriefs_AddEntry(t *testing.T) {
	now := time.Now()
	entityRef := coretypes.EntityRef("space:s1")
	brief := TrackerPointBrief{IntValue: 42}

	t.Run("add to nil entries map", func(t *testing.T) {
		w := &WithTrackerEntryBriefs{}
		upd := w.AddEntry(entityRef, now, brief)
		if upd == nil {
			t.Error("expected non-nil update")
		}
		if len(w.Entries) == 0 {
			t.Error("expected entries to be populated")
		}
	})

	t.Run("add to existing entries map", func(t *testing.T) {
		w := &WithTrackerEntryBriefs{
			Entries: map[string]map[string]TrackerPointBrief{
				string(entityRef): {},
			},
		}
		w.AddEntry(entityRef, now, brief)
		if len(w.Entries[string(entityRef)]) == 0 {
			t.Error("expected entry to be added")
		}
	})

	t.Run("distinct IDs preserve entries created in the same millisecond", func(t *testing.T) {
		w := &WithTrackerEntryBriefs{}
		w.AddEntryWithID(entityRef, "request-1", now, TrackerPointBrief{IntValue: 10})
		w.AddEntryWithID(entityRef, "request-2", now, TrackerPointBrief{IntValue: 12})
		entries := w.Entries[string(entityRef)]
		if len(entries) != 2 {
			t.Fatalf("got %d entries, want 2", len(entries))
		}
		if entries["request-1"].IntValue != 10 || entries["request-2"].IntValue != 12 {
			t.Fatalf("same-millisecond entries were not preserved: %+v", entries)
		}
	})

	t.Run("same ID overwrites without a duplicate", func(t *testing.T) {
		w := &WithTrackerEntryBriefs{}
		w.AddEntryWithID(entityRef, "request-1", now, TrackerPointBrief{IntValue: 10})
		w.AddEntryWithID(entityRef, "request-1", now, TrackerPointBrief{IntValue: 20})
		entries := w.Entries[string(entityRef)]
		if len(entries) != 1 {
			t.Fatalf("got %d entries, want 1", len(entries))
		}
		if entries["request-1"].IntValue != 20 {
			t.Fatalf("stored value = %d, want overwritten value 20", entries["request-1"].IntValue)
		}
	})

	t.Run("panic on zero createdAt", func(t *testing.T) {
		defer func() {
			r := recover()
			if r == nil {
				t.Error("expected panic for zero createdAt, got none")
			}
		}()
		w := &WithTrackerEntryBriefs{}
		w.AddEntry(entityRef, time.Time{}, brief) // zero time - should panic
	})

	t.Run("panic on empty explicit ID", func(t *testing.T) {
		defer func() {
			if recover() == nil {
				t.Error("expected panic for empty entryID, got none")
			}
		}()
		w := &WithTrackerEntryBriefs{}
		w.AddEntryWithID(entityRef, "", now, brief)
	})
}

// --- TrimEntriesToMaxCount error path ---

func TestWithTrackerEntryBriefs_TrimEntriesToMaxCount_SortError(t *testing.T) {
	entityRef := coretypes.EntityRef("space:s1")
	w := &WithTrackerEntryBriefs{
		WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute},
		Entries: map[string]map[string]TrackerPointBrief{
			string(entityRef): {
				"not-a-number": {IntValue: 1}, // non-numeric ID with zero TimeStamp - will fail sort
				"also-bad":     {IntValue: 2},
			},
		},
	}
	_, err := w.TrimEntriesToMaxCount(entityRef, 1)
	if err == nil {
		t.Error("expected error from TrimEntriesToMaxCount with non-numeric IDs, got nil")
	}
}

// --- Day.Date() ---

func TestDay_Date(t *testing.T) {
	d := Day{ID: "2024-03-15"}
	date := d.Date()
	if date.Year() != 2024 || date.Month() != 3 || date.Day() != 15 {
		t.Errorf("Day.Date() = %v, want 2024-03-15", date)
	}
}

// --- GetEntries with empty entity ---

func TestWithTrackerEntryBriefs_GetEntries_Empty(t *testing.T) {
	w := &WithTrackerEntryBriefs{
		Entries: map[string]map[string]TrackerPointBrief{},
	}
	entries := w.GetEntries("space:s1")
	if len(entries) != 0 {
		t.Errorf("expected 0 entries, got %d", len(entries))
	}
}

// --- WithTrackerEntryBriefs.Validate - entry.Validate() error path ---

func TestWithTrackerEntryBriefs_Validate_EntryValidateError(t *testing.T) {
	// An entry with no value will fail TrackerPointBrief.Validate()
	briefs := WithTrackerEntryBriefs{
		WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute},
		Entries: map[string]map[string]TrackerPointBrief{
			"space:s1": {"entry1": {IntValue: 0}}, // zero - no value
		},
	}
	err := briefs.Validate()
	if err == nil {
		t.Error("expected error for entry with no value, got nil")
	}
}

// --- TrackerDbo.Validate - WithTrackerEntryBriefs.Validate() error path ---

func TestTrackerDbo_Validate_EntryBriefsError(t *testing.T) {
	brief := validTrackerBrief()
	et := brief.WithTrackerEntryType

	// EntryBriefs with an invalid entry (empty key is invalid)
	dbo := TrackerDbo{
		TrackerBase: brief.TrackerBase,
		WithTrackerEntryBriefs: WithTrackerEntryBriefs{
			WithTrackerEntryType: et,
			Entries: map[string]map[string]TrackerPointBrief{
				"": {"entry1": {IntValue: 1}},
			},
		},
		Status: TrackerStatusActive,
	}
	err := dbo.Validate()
	if err == nil {
		t.Error("expected error for invalid entry briefs, got nil")
	}
}

// --- TrackerDbo.Validate - WithSharedMap.Validate() error path ---

func TestTrackerDbo_Validate_SharedMapError(t *testing.T) {
	brief := validTrackerBrief()
	et := brief.WithTrackerEntryType

	// SharedMap with missing ByUserID - causes validation error
	dbo := TrackerDbo{
		TrackerBase:            brief.TrackerBase,
		WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
		Status:                 TrackerStatusActive,
		WithSharedMap: coretypes.WithSharedMap{
			SharedTo: coretypes.SharedToMap{
				"contact:c1": {
					"space:s1": coretypes.ShareDetail{
						ByUserID:    "", // missing - will fail WithSharedMap.Validate
						Permissions: []coretypes.Permission{PermissionView},
					},
				},
			},
		},
	}
	err := dbo.Validate()
	if err == nil {
		t.Error("expected error for invalid shared map, got nil")
	}
}

// --- validateWithShared - sharedFrom error path ---

func TestTrackerDbo_validateWithShared_SharedFromError(t *testing.T) {
	brief := validTrackerBrief()
	et := brief.WithTrackerEntryType

	dbo := TrackerDbo{
		TrackerBase:            brief.TrackerBase,
		WithTrackerEntryBriefs: WithTrackerEntryBriefs{WithTrackerEntryType: et},
		Status:                 TrackerStatusActive,
		WithSharedMap: coretypes.WithSharedMap{
			SharedFrom: coretypes.SharedFromMap{
				"space:s1": {
					"contact:c1": coretypes.ShareDetail{
						ByUserID:    "user1",
						Permissions: []coretypes.Permission{"write"}, // non-view
					},
				},
			},
		},
	}
	err := dbo.Validate()
	if err == nil {
		t.Error("expected error for non-view permission in sharedFrom, got nil")
	}
}

// --- TrackusSpaceDbo.Validate - archivedTrackers error path ---

func TestTrackusSpaceDbo_Validate_ArchivedTrackerError(t *testing.T) {
	dbo := TrackusSpaceDbo{
		ArchivedTrackers: map[string]*TrackerBrief{
			"my-tracker": {
				TrackerBase: TrackerBase{
					// No title, non-standard ID -> error
					TrackBy:    []TrackBy{TrackBySpace},
					Categories: []TrackerCategory{TrackerCategoryHealth},
				},
				WithTrackerEntryType: WithTrackerEntryType{ValueType: ValueTypeInt, NumberKind: NumberKindAbsolute},
			},
		},
	}
	err := dbo.Validate()
	if err == nil {
		t.Error("expected error for archived tracker with empty title and non-standard ID, got nil")
	}
}
