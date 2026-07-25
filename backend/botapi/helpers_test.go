package botapi

import (
	"testing"
	"time"

	"github.com/sneat-co/ext-trackus/backend/convo4trackus"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
)

// The port's pure mapping helpers, covered directly. Each of these is a place
// where a wrong answer is silent rather than loud: a mis-mapped value type
// stores an int measurement as a float, an unparseable date would otherwise
// become "now", and a generated tracker ID colliding with the standard-ID
// namespace would make a custom tracker look standard.

func TestParseOptionalDate(t *testing.T) {
	before := time.Now()
	now, err := parseOptionalDate("")
	if err != nil {
		t.Fatalf("empty date must mean now, got %v", err)
	}
	if now.Before(before.Add(-time.Minute)) {
		t.Errorf("empty date returned %v, expected roughly now", now)
	}

	parsed, err := parseOptionalDate("2026-07-25")
	if err != nil {
		t.Fatalf("parseOptionalDate(2026-07-25): %v", err)
	}
	if parsed.Year() != 2026 || parsed.Month() != time.July || parsed.Day() != 25 {
		t.Errorf("parsed = %v, want 2026-07-25", parsed)
	}

	// A malformed date must be an error, never a silent fallback to now — a
	// backdated entry landing on today is a wrong record, not a missing one.
	if _, err := parseOptionalDate("25/07/2026"); err == nil {
		t.Error("a malformed date must be rejected, not defaulted to now")
	}
	if _, err := parseOptionalDate("2026-13-45"); err == nil {
		t.Error("an out-of-range date must be rejected")
	}
}

func TestMapValueType(t *testing.T) {
	for in, want := range map[convo4trackus.ValueType]dbo4trackus.ValueType{
		convo4trackus.ValueTypeInt:   dbo4trackus.ValueTypeInt,
		convo4trackus.ValueTypeFloat: dbo4trackus.ValueTypeFloat,
	} {
		got, err := mapValueType(in)
		if err != nil {
			t.Errorf("mapValueType(%q): %v", in, err)
		}
		if got != want {
			t.Errorf("mapValueType(%q) = %q, want %q", in, got, want)
		}
	}
	// An unsupported type must fail loudly rather than defaulting: defaulting
	// would persist a tracker whose stored measurements cannot be interpreted.
	if _, err := mapValueType(convo4trackus.ValueType("money")); err == nil {
		t.Error("an unsupported value type must be rejected")
	}
	if _, err := mapValueType(""); err == nil {
		t.Error("an empty value type must be rejected")
	}
}

func TestMapNumberKind(t *testing.T) {
	if got := mapNumberKind(convo4trackus.NumberKindAbsolute); got != dbo4trackus.NumberKindAbsolute {
		t.Errorf("absolute mapped to %q", got)
	}
	// Anything else defaults to summable, matching convo4trackus's own
	// createTrackerDef documentation.
	for _, in := range []convo4trackus.NumberKind{convo4trackus.NumberKindSummable, "", "nonsense"} {
		if got := mapNumberKind(in); got != dbo4trackus.NumberKindSummable {
			t.Errorf("mapNumberKind(%q) = %q, want summable", in, got)
		}
	}
}

// A generated ID must never start with the standard-tracker prefix, or a custom
// tracker would be treated as a standard one by IsStandardTrackerID.
func TestNewTrackerIDNeverLooksStandard(t *testing.T) {
	for i := 0; i < 200; i++ {
		id := newTrackerID()
		if id == "" {
			t.Fatal("newTrackerID returned an empty ID")
		}
		if id[0] == const4trackus.StandardIdPrefix {
			t.Fatalf("generated ID %q collides with the standard-ID namespace", id)
		}
		if const4trackus.IsStandardTrackerID(id) {
			t.Fatalf("generated ID %q is recognised as standard", id)
		}
	}
}

func TestFormatWhen(t *testing.T) {
	stamped := dbo4trackus.TrackerPointBriefAndID{
		ID:    "1750000000000",
		Brief: dbo4trackus.TrackerPointBrief{TimeStamp: time.Date(2026, 7, 25, 9, 30, 0, 0, time.UTC)},
	}
	if got := formatWhen(stamped); got == "" {
		t.Error("a stamped entry must format to a non-empty time")
	}

	// With no timestamp the entry ID is the millisecond key, so it can still be
	// rendered — this is the shape every entry written before TimeStamp was
	// populated has.
	fromID := dbo4trackus.TrackerPointBriefAndID{ID: "1750000000000"}
	if got := formatWhen(fromID); got == "" {
		t.Error("an unstamped entry must fall back to its millisecond ID")
	}

	// Neither a timestamp nor a numeric ID leaves nothing to render, and an
	// empty string is better than a fabricated date.
	if got := formatWhen(dbo4trackus.TrackerPointBriefAndID{ID: "not-a-number"}); got != "" {
		t.Errorf("formatWhen with no usable time = %q, want empty", got)
	}
	if got := formatWhen(dbo4trackus.TrackerPointBriefAndID{}); got != "" {
		t.Errorf("formatWhen on an empty entry = %q, want empty", got)
	}
}
