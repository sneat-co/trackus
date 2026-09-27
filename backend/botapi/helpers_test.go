package botapi

import (
	"errors"
	"fmt"
	"testing"
	"time"

	"github.com/dal-go/record"
	"github.com/strongo/validation"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/coretypes"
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

// IsTrackerNotFound must recognise BOTH ways Trackus can say "no such tracker".
// Matching only AddEntry's validation rejection left the friendly
// tracker-not-found branch of a READ unreachable: GetTracker propagates a plain
// record miss, so callers surfaced a raw storage error instead of the
// clarification they had written.
func TestIsTrackerNotFoundCoversBothPaths(t *testing.T) {
	port := NewPort()

	// (1) the write path's validation rejection
	writeErr := validation.NewErrBadRequestFieldValue("trackerID", "requested tracker does not exist, ID=_nope")
	if !port.IsTrackerNotFound(writeErr) {
		t.Error("AddEntry's rejection must be recognised")
	}

	// (2) the read path's plain record miss
	if !port.IsTrackerNotFound(record.ErrRecordNotFound) {
		t.Error("GetTracker's record-not-found must be recognised")
	}
	if !port.IsTrackerNotFound(fmt.Errorf("get tracker: %w", record.ErrRecordNotFound)) {
		t.Error("a wrapped record-not-found must be recognised")
	}

	// Neither an unrelated error nor a DIFFERENT field's validation error may
	// be mistaken for a missing tracker.
	for name, err := range map[string]error{
		"nil":            nil,
		"unrelated":      errors.New("boom"),
		"other field":    validation.NewErrBadRequestFieldValue("spaceID", "bad"),
		"missing record": validation.NewErrRecordIsMissingRequiredField("trackerID"),
	} {
		if port.IsTrackerNotFound(err) {
			t.Errorf("%s must not be read as a missing tracker", name)
		}
	}
}

func TestNewTrackerID_StandardPrefixRetry(t *testing.T) {
	orig := randomID
	defer func() { randomID = orig }()
	calls := 0
	randomID = func(length int) string {
		calls++
		if calls == 1 {
			return string(const4trackus.StandardIdPrefix) + "abcd"
		}
		return "clean"
	}
	got := newTrackerID()
	if got != "clean" {
		t.Fatalf("expected 'clean', got %q", got)
	}
	if calls != 2 {
		t.Fatalf("expected 2 calls, got %d", calls)
	}
}

func TestSumContactEntries(t *testing.T) {
	if got := sumContactEntries(nil, ""); got != 0 {
		t.Errorf("sumContactEntries with empty contactID = %v, want 0", got)
	}

	entityRef := string(coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), "c1"))
	entries := map[string]map[string]dbo4trackus.TrackerPointBrief{
		entityRef: {
			"p1": {FloatValue: 1.5},
			"p2": {IntValue: 3},
		},
	}
	if got := sumContactEntries(entries, "c1"); got != 4.5 {
		t.Errorf("sumContactEntries = %v, want 4.5", got)
	}
}

func TestCallerEntries(t *testing.T) {
	if got := callerEntries(nil, dbo4trackus.ValueTypeInt, ""); got != nil {
		t.Errorf("callerEntries with empty contactID = %v, want nil", got)
	}

	data := &dbo4trackus.TrackerDbo{}
	data.Entries = make(map[string]map[string]dbo4trackus.TrackerPointBrief)
	entityRef := string(coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), "c1"))
	data.Entries[entityRef] = make(map[string]dbo4trackus.TrackerPointBrief)
	for i := 0; i < 25; i++ {
		data.Entries[entityRef][fmt.Sprintf("%d", 1750000000000+i)] = dbo4trackus.TrackerPointBrief{
			FloatValue: float64(i),
		}
	}
	entries := callerEntries(data, dbo4trackus.ValueTypeFloat, "c1")
	if len(entries) != maxRecentEntries {
		t.Errorf("len(callerEntries) = %d, want %d", len(entries), maxRecentEntries)
	}
}

