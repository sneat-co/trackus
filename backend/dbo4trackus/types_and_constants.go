package dbo4trackus

type TrackerCategory string

const (
	TrackerCategoryFitness TrackerCategory = "fitness"
	TrackerCategoryHealth  TrackerCategory = "health"
	TrackerCategoryHome    TrackerCategory = "home"
	TrackerCategoryVehicle TrackerCategory = "vehicle"
	TrackerCategoryTest    TrackerCategory = "test"
	TrackerCategoryRitual  TrackerCategory = "ritual"
)

type ValueType string

const (
	ValueTypeInt      ValueType = "int"
	ValueTypeFloat    ValueType = "float"
	ValueTypeString   ValueType = "string"
	ValueTypeBoolean  ValueType = "boolean"
	ValueTypeMoney    ValueType = "money"
	ValueTypeIntegers ValueType = "integers"
	ValueTypeFloats   ValueType = "floats"
)

type NumberKind string

const (
	NumberKindSummable NumberKind = "summable"
	NumberKindAbsolute NumberKind = "absolute"
)
