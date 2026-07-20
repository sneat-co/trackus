package unit

import (
	"testing"
)

func TestIsISOUnitOfMeasure(t *testing.T) {
	tests := []struct {
		name     string
		unit     OfMeasure
		expected bool
	}{
		// ISO units - should return true
		{"Celsius", DegreesCelsius, true},
		{"Kelvin", Kelvin, true},
		{"Meter", Meter, true},
		{"Centimeter", Centimeter, true},
		{"Millimeter", Millimeter, true},
		{"Kilometer", Kilometer, true},
		{"Decimeter", Decimeter, true},
		{"Micrometer", Micrometer, true},
		{"Nanometer", Nanometer, true},
		{"Gram", Gram, true},
		{"Kilogram", Kilogram, true},
		{"Milligram", Milligram, true},
		{"Microgram", Microgram, true},
		{"Tonne", Tonne, true},
		{"Liter", Liter, true},
		{"Deciliter", Deciliter, true},
		{"Milliliter", Milliliter, true},
		{"Centiliter", Centiliter, true},
		{"CubicMeter", CubicMeter, true},
		{"Hour", Hour, true},
		{"Minute", Minute, true},
		{"Second", Second, true},
		{"Millisecond", Millisecond, true},
		{"Microsecond", Microsecond, true},
		{"Nanosecond", Nanosecond, true},
		{"Day", Day, true},
		{"SquareMeter", SquareMeter, true},
		{"SquareKilometer", SquareKilometer, true},
		{"Hectare", Hectare, true},
		{"Are", Are, true},
		{"Pascal", Pascal, true},
		{"Kilopascal", Kilopascal, true},
		{"Bar", Bar, true},
		{"Millibar", Millibar, true},
		{"Joule", Joule, true},
		{"Kilojoule", Kilojoule, true},
		{"Watt", Watt, true},
		{"Kilowatt", Kilowatt, true},
		{"Volt", Volt, true},
		{"Ampere", Ampere, true},
		{"Ohm", Ohm, true},
		{"Hertz", Hertz, true},
		{"Kilohertz", Kilohertz, true},
		{"Megahertz", Megahertz, true},
		{"Gigahertz", Gigahertz, true},

		// Non-ISO units - should return false
		{"Fahrenheit", DegreesFahrenheit, false},
		{"Inch", Inch, false},
		{"Foot", Foot, false},
		{"Yard", Yard, false},
		{"Mile", Mile, false},
		{"Pound", Pound, false},
		{"Ounce", Ounce, false},
		{"Karat", Karat, false},
		{"Gallon", Gallon, false},
		{"Quart", Quart, false},
		{"Pint", Pint, false},
		{"FluidOunce", FluidOunce, false},
		{"Week", Week, false},
		{"Month", Month, false},
		{"Year", Year, false},
		{"Acre", Acre, false},
		{"SquareFoot", SquareFoot, false},
		{"SquareInch", SquareInch, false},
		{"SquareMile", SquareMile, false},
		{"PoundPerSquareInch", PoundPerSquareInch, false},
		{"Count", Count, false},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			result := IsISOUnitOfMeasure(test.unit)
			if result != test.expected {
				t.Errorf("IsISOUnitOfMeasure(%s) = %v, expected %v", test.unit, result, test.expected)
			}
		})
	}
}

func TestIsWellKnownUnitOfMeasure(t *testing.T) {
	tests := []struct {
		name     string
		unit     OfMeasure
		expected bool
	}{
		// Well-known units - should return true
		{"Count", Count, true},
		{"Celsius", DegreesCelsius, true},
		{"Fahrenheit", DegreesFahrenheit, true},
		{"Kelvin", Kelvin, true},
		{"Meter", Meter, true},
		{"Centimeter", Centimeter, true},
		{"Millimeter", Millimeter, true},
		{"Kilometer", Kilometer, true},
		{"Decimeter", Decimeter, true},
		{"Inch", Inch, true},
		{"Foot", Foot, true},
		{"Yard", Yard, true},
		{"Mile", Mile, true},
		{"Gram", Gram, true},
		{"Kilogram", Kilogram, true},
		{"Milligram", Milligram, true},
		{"Tonne", Tonne, true},
		{"Pound", Pound, true},
		{"Ounce", Ounce, true},
		{"Karat", Karat, true},
		{"Liter", Liter, true},
		{"Milliliter", Milliliter, true},
		{"Deciliter", Deciliter, true},
		{"CubicMeter", CubicMeter, true},
		{"Gallon", Gallon, true},
		{"Quart", Quart, true},
		{"Pint", Pint, true},
		{"FluidOunce", FluidOunce, true},
		{"Hour", Hour, true},
		{"Minute", Minute, true},
		{"Second", Second, true},
		{"Millisecond", Millisecond, true},
		{"Day", Day, true},
		{"Week", Week, true},
		{"Month", Month, true},
		{"Year", Year, true},
		{"SquareMeter", SquareMeter, true},
		{"SquareKilometer", SquareKilometer, true},
		{"Hectare", Hectare, true},
		{"Acre", Acre, true},
		{"SquareFoot", SquareFoot, true},
		{"SquareMile", SquareMile, true},
		{"Pascal", Pascal, true},
		{"Kilopascal", Kilopascal, true},
		{"Bar", Bar, true},
		{"PoundPerSquareInch", PoundPerSquareInch, true},
		{"Joule", Joule, true},
		{"Kilojoule", Kilojoule, true},
		{"Watt", Watt, true},
		{"Kilowatt", Kilowatt, true},
		{"Volt", Volt, true},
		{"Ampere", Ampere, true},
		{"Ohm", Ohm, true},
		{"Hertz", Hertz, true},
		{"Kilohertz", Kilohertz, true},
		{"Megahertz", Megahertz, true},
		{"Gigahertz", Gigahertz, true},

		// Less common units - should return false
		{"Micrometer", Micrometer, false},
		{"Nanometer", Nanometer, false},
		{"Microgram", Microgram, false},
		{"Centiliter", Centiliter, false},
		{"Microsecond", Microsecond, false},
		{"Nanosecond", Nanosecond, false},
		{"Are", Are, false},
		{"SquareInch", SquareInch, false},
		{"Millibar", Millibar, false},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			result := IsWellKnownUnitOfMeasure(test.unit)
			if result != test.expected {
				t.Errorf("IsWellKnownUnitOfMeasure(%s) = %v, expected %v", test.unit, result, test.expected)
			}
		})
	}
}

// Test that all ISO units are also considered well-known
func TestISOUnitsAreWellKnown(t *testing.T) {
	// Test a subset of ISO units to ensure they're also considered well-known
	isoUnits := []OfMeasure{
		DegreesCelsius, Kelvin,
		Meter, Centimeter, Millimeter, Kilometer,
		Gram, Kilogram,
		Liter, Deciliter,
		Hour, Minute, Second,
		Pascal, Joule, Watt,
		Volt, Ampere, Ohm,
		Hertz,
	}

	for _, unit := range isoUnits {
		if !IsISOUnitOfMeasure(unit) {
			t.Errorf("Unit %s should be an ISO unit", unit)
		}

		// Check if the unit is also considered well-known
		if !IsWellKnownUnitOfMeasure(unit) {
			t.Errorf("ISO unit %s should also be considered well-known", unit)
		}
	}
}

func TestGetUnitsByCategory(t *testing.T) {
	tests := []struct {
		name     string
		category Category
		wantLen  int
		wantNil  bool
	}{
		{"Temperature", CategoryTemperature, 3, false},
		{"Length", CategoryLength, 11, false},
		{"Mass", CategoryMass, 8, false},
		{"Volume", CategoryVolume, 9, false},
		{"Time", CategoryTime, 10, false},
		{"Area", CategoryArea, 8, false},
		{"Pressure", CategoryPressure, 5, false},
		{"Energy", CategoryEnergy, 2, false},
		{"Power", CategoryPower, 2, false},
		{"Electric", CategoryElectric, 3, false},
		{"Frequency", CategoryFrequency, 4, false},
		{"Generic", CategoryGeneric, 1, false},
		{"Invalid", Category("invalid"), 0, true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := GetUnitsByCategory(tt.category)

			if tt.wantNil {
				if got != nil {
					t.Errorf("GetUnitsByCategory(%v) = %v, want nil", tt.category, got)
				}
				return
			}

			if got == nil {
				t.Errorf("GetUnitsByCategory(%v) = nil, want non-nil", tt.category)
				return
			}

			if len(got) != tt.wantLen {
				t.Errorf("GetUnitsByCategory(%v) returned %d units, want %d", tt.category, len(got), tt.wantLen)
			}

			// Test that the returned slice is a copy by modifying it
			if len(got) > 0 {
				originalFirst := got[0]
				got[0] = "modified"

				// Get the units again and verify the original wasn't modified
				gotAgain := GetUnitsByCategory(tt.category)
				if gotAgain[0] != originalFirst {
					t.Errorf("GetUnitsByCategory(%v) returned a slice that modified the original map", tt.category)
				}
			}
		})
	}
}

func TestGetISOUnitsByCategory(t *testing.T) {
	tests := []struct {
		name     string
		category Category
		wantLen  int
		wantNil  bool
	}{
		{"Temperature", CategoryTemperature, 2, false}, // Celsius, Kelvin
		{"Length", CategoryLength, 7, false},           // Meter, Millimeter, Centimeter, Kilometer, Decimeter, Micrometer, Nanometer
		{"Mass", CategoryMass, 5, false},               // Gram, Kilogram, Milligram, Microgram, Tonne
		{"Volume", CategoryVolume, 5, false},           // Liter, Milliliter, Deciliter, Centiliter, CubicMeter
		{"Time", CategoryTime, 7, false},               // Hour, Minute, Second, Millisecond, Microsecond, Nanosecond, Day
		{"Area", CategoryArea, 4, false},               // SquareMeter, SquareKilometer, Hectare, Are
		{"Pressure", CategoryPressure, 4, false},       // Pascal, Kilopascal, Bar, Millibar
		{"Energy", CategoryEnergy, 2, false},           // Joule, Kilojoule
		{"Power", CategoryPower, 2, false},             // Watt, Kilowatt
		{"Electric", CategoryElectric, 3, false},       // Volt, Ampere, Ohm
		{"Frequency", CategoryFrequency, 4, false},     // Hertz, Kilohertz, Megahertz, Gigahertz
		{"Generic", CategoryGeneric, 0, false},         // No ISO units in Generic category
		{"Invalid", Category("invalid"), 0, true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := GetISOUnitsByCategory(tt.category)

			if tt.wantNil {
				if got != nil {
					t.Errorf("GetISOUnitsByCategory(%v) = %v, want nil", tt.category, got)
				}
				return
			}

			if got == nil && !tt.wantNil {
				t.Errorf("GetISOUnitsByCategory(%v) = nil, want non-nil", tt.category)
				return
			}

			if len(got) != tt.wantLen {
				t.Errorf("GetISOUnitsByCategory(%v) returned %d units, want %d", tt.category, len(got), tt.wantLen)
			}

			// Verify all returned units are ISO units
			for _, unit := range got {
				if !IsISOUnitOfMeasure(unit) {
					t.Errorf("GetISOUnitsByCategory(%v) returned non-ISO unit: %s", tt.category, unit)
				}
			}

			// Test that the returned slice is a copy by modifying it
			if len(got) > 0 {
				originalFirst := got[0]
				got[0] = "modified"

				// Get the units again and verify the original wasn't modified
				gotAgain := GetISOUnitsByCategory(tt.category)
				if len(gotAgain) > 0 && gotAgain[0] != originalFirst {
					t.Errorf("GetISOUnitsByCategory(%v) returned a slice that modified the original map", tt.category)
				}
			}
		})
	}
}
