package unit

type OfMeasure string

// Category represents a category of measurement
type Category string

const ( // Categories of measurement
	CategoryTemperature Category = "temperature"
	CategoryLength      Category = "length"
	CategoryMass        Category = "mass"
	CategoryVolume      Category = "volume"
	CategoryTime        Category = "time"
	CategoryArea        Category = "area"
	CategoryPressure    Category = "pressure"
	CategoryEnergy      Category = "energy"
	CategoryPower       Category = "power"
	CategoryElectric    Category = "electric"
	CategoryFrequency   Category = "frequency"
	CategoryGeneric     Category = "generic"
)

const (
	Count OfMeasure = "count"

	// Temperature
	DegreesCelsius    OfMeasure = "C"
	DegreesFahrenheit OfMeasure = "F"
	Kelvin            OfMeasure = "K"

	// Length
	Meter      OfMeasure = "meter"
	Millimeter OfMeasure = "millimeter"
	Centimeter OfMeasure = "centimeter"
	Kilometer  OfMeasure = "kilometer"
	Decimeter  OfMeasure = "decimeter"
	Micrometer OfMeasure = "micrometer"
	Nanometer  OfMeasure = "nanometer"

	// Non-SI length units
	Inch OfMeasure = "inch"
	Foot OfMeasure = "foot"
	Yard OfMeasure = "yard"
	Mile OfMeasure = "mile"

	// Mass
	Gram      OfMeasure = "gram"
	Kilogram  OfMeasure = "kilogram"
	Milligram OfMeasure = "milligram"
	Microgram OfMeasure = "microgram"
	Tonne     OfMeasure = "tonne"

	// Non-SI mass units
	Pound OfMeasure = "pound"
	Ounce OfMeasure = "ounce"
	Karat OfMeasure = "karat"

	// Volume
	Liter      OfMeasure = "liter"
	Milliliter OfMeasure = "milliliter"
	Deciliter  OfMeasure = "deciliter"
	Centiliter OfMeasure = "centiliter"
	CubicMeter OfMeasure = "cubic meter"

	// Non-SI volume units
	Gallon     OfMeasure = "gallon"
	Quart      OfMeasure = "quart"
	Pint       OfMeasure = "pint"
	FluidOunce OfMeasure = "fluid ounce"

	// Time
	Hour        OfMeasure = "hour"
	Minute      OfMeasure = "minute"
	Second      OfMeasure = "second"
	Millisecond OfMeasure = "millisecond"
	Microsecond OfMeasure = "microsecond"
	Nanosecond  OfMeasure = "nanosecond"
	Day         OfMeasure = "day"
	Week        OfMeasure = "week"
	Month       OfMeasure = "month"
	Year        OfMeasure = "year"

	// Area
	SquareMeter     OfMeasure = "square meter"
	SquareKilometer OfMeasure = "square kilometer"
	Hectare         OfMeasure = "hectare"
	Are             OfMeasure = "are"

	// Non-SI area units
	Acre       OfMeasure = "acre"
	SquareFoot OfMeasure = "square foot"
	SquareInch OfMeasure = "square inch"
	SquareMile OfMeasure = "square mile"

	// Pressure
	Pascal     OfMeasure = "pascal"
	Kilopascal OfMeasure = "kilopascal"
	Bar        OfMeasure = "bar"
	Millibar   OfMeasure = "millibar"

	// Non-SI pressure units
	PoundPerSquareInch OfMeasure = "psi"

	// Energy
	Joule     OfMeasure = "joule"
	Kilojoule OfMeasure = "kilojoule"

	// Power
	Watt     OfMeasure = "watt"
	Kilowatt OfMeasure = "kilowatt"

	// Electric
	Volt   OfMeasure = "volt"
	Ampere OfMeasure = "ampere"
	Ohm    OfMeasure = "ohm"

	// Frequency
	Hertz     OfMeasure = "hertz"
	Kilohertz OfMeasure = "kilohertz"
	Megahertz OfMeasure = "megahertz"
	Gigahertz OfMeasure = "gigahertz"
)

func IsISOUnitOfMeasure(v OfMeasure) bool {
	switch v {
	case
		// Temperature
		DegreesCelsius, Kelvin,

		// Length
		Meter, Centimeter, Millimeter, Kilometer, Decimeter, Micrometer, Nanometer,

		// Mass
		Gram, Kilogram, Milligram, Microgram, Tonne,

		// Volume
		Liter, Deciliter, Milliliter, Centiliter, CubicMeter,

		// Time
		Hour, Minute, Second, Millisecond, Microsecond, Nanosecond, Day,

		// Area
		SquareMeter, SquareKilometer, Hectare, Are,

		// Pressure
		Pascal, Kilopascal, Bar, Millibar,

		// Energy
		Joule, Kilojoule,

		// Power
		Watt, Kilowatt,

		// Electric
		Volt, Ampere, Ohm,

		// Frequency
		Hertz, Kilohertz, Megahertz, Gigahertz:

		return true
	}
	return false
}

// unitsByCategory groups units of measurement by their category
var unitsByCategory = map[Category][]OfMeasure{
	CategoryGeneric: {
		Count,
	},
	CategoryTemperature: {
		DegreesCelsius, DegreesFahrenheit, Kelvin,
	},
	CategoryLength: {
		Meter, Millimeter, Centimeter, Kilometer, Decimeter, Micrometer, Nanometer,
		Inch, Foot, Yard, Mile,
	},
	CategoryMass: {
		Gram, Kilogram, Milligram, Microgram, Tonne,
		Pound, Ounce, Karat,
	},
	CategoryVolume: {
		Liter, Milliliter, Deciliter, Centiliter, CubicMeter,
		Gallon, Quart, Pint, FluidOunce,
	},
	CategoryTime: {
		Hour, Minute, Second, Millisecond, Microsecond, Nanosecond,
		Day, Week, Month, Year,
	},
	CategoryArea: {
		SquareMeter, SquareKilometer, Hectare, Are,
		Acre, SquareFoot, SquareInch, SquareMile,
	},
	CategoryPressure: {
		Pascal, Kilopascal, Bar, Millibar,
		PoundPerSquareInch,
	},
	CategoryEnergy: {
		Joule, Kilojoule,
	},
	CategoryPower: {
		Watt, Kilowatt,
	},
	CategoryElectric: {
		Volt, Ampere, Ohm,
	},
	CategoryFrequency: {
		Hertz, Kilohertz, Megahertz, Gigahertz,
	},
}

// GetUnitsByCategory returns a copy of all units for the specified category
func GetUnitsByCategory(category Category) []OfMeasure {
	units, exists := unitsByCategory[category]
	if !exists {
		return nil
	}

	// Return a copy of the slice to prevent modification of the original
	result := make([]OfMeasure, len(units))
	copy(result, units)
	return result
}

// GetISOUnitsByCategory returns a copy of ISO units for the specified category
func GetISOUnitsByCategory(category Category) []OfMeasure {
	allUnits := GetUnitsByCategory(category)
	if allUnits == nil {
		return nil
	}

	// Filter ISO units
	var isoUnits []OfMeasure
	for _, unit := range allUnits {
		if IsISOUnitOfMeasure(unit) {
			isoUnits = append(isoUnits, unit)
		}
	}

	// Return an empty slice instead of nil if no ISO units found
	if isoUnits == nil {
		return []OfMeasure{}
	}

	return isoUnits
}

func IsWellKnownUnitOfMeasure(v OfMeasure) bool {
	switch v {
	case
		// Generic
		Count,

		// Temperature
		DegreesCelsius, DegreesFahrenheit, Kelvin,

		// Length
		Meter, Centimeter, Millimeter, Kilometer, Decimeter,
		Inch, Foot, Yard, Mile,

		// Mass
		Gram, Kilogram, Milligram, Tonne,
		Pound, Ounce, Karat,

		// Volume
		Liter, Milliliter, Deciliter, CubicMeter,
		Gallon, Quart, Pint, FluidOunce,

		// Time
		Hour, Minute, Second, Millisecond,
		Day, Week, Month, Year,

		// Area
		SquareMeter, SquareKilometer, Hectare,
		Acre, SquareFoot, SquareMile,

		// Pressure
		Pascal, Kilopascal, Bar,
		PoundPerSquareInch,

		// Energy
		Joule, Kilojoule,

		// Power
		Watt, Kilowatt,

		// Electric
		Volt, Ampere, Ohm,

		// Frequency
		Hertz, Kilohertz, Megahertz, Gigahertz:

		return true
	}
	return false
}
