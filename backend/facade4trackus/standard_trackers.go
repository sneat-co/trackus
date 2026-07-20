package facade4trackus

import (
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

func getStandardTrackerBrief(id string) *dbo4trackus.TrackerBrief {
	switch id {
	case const4trackus.PushUpsTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.PullUpsTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.SquatsTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.JumpingJacksTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.WeightTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness, dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeFloat,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		}
	case const4trackus.WidthTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeFloat,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		}
	case const4trackus.HeightTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeFloat,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		}
	case const4trackus.BodyTemperatureTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		}
	case const4trackus.BloodPressureTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeIntegers,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		}
	case const4trackus.MileageTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByAsset},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindAbsolute,
			},
		}
	case const4trackus.FuelVolumeTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeFloat,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.FuelCostTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHealth},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeMoney,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.SpendingTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace, dbo4trackus.TrackByContact, dbo4trackus.TrackBySpace},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryHome},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeMoney,
				NumberKind: dbo4trackus.NumberKindSummable,
			},
		}
	case const4trackus.MoodPulseStandupTrackerID, const4trackus.MoodPulseRetroTrackerID:
		return &dbo4trackus.TrackerBrief{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
				Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryRitual},
			},
			WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
				ValueType:  dbo4trackus.ValueTypeInt,
				NumberKind: dbo4trackus.NumberKindAbsolute,
				MinValue:   dbo4trackus.MoodMinValue,
				MaxValue:   dbo4trackus.MoodMaxValue,
			},
		}
	default:
		return nil
	}
}
