package dbo4trackus

// Moodometer mood scale.
//
// trackus had no pre-existing mood scale, so the pulse uses a 1..5 integer scale
// with emoji labels (the Moodometer brand default). The value is stored as the
// IntValue of a Tracker Point.
const (
	// MoodMinValue is the lowest (most negative) mood value.
	MoodMinValue = 1
	// MoodMaxValue is the highest (most positive) mood value.
	MoodMaxValue = 5
)

// MoodEmojis maps each mood scale value to its emoji label (index 0 unused).
var MoodEmojis = map[int]string{
	1: "😞",
	2: "😕",
	3: "😐",
	4: "🙂",
	5: "😄",
}

// IsValidMoodValue reports whether v is within the supported mood scale.
func IsValidMoodValue(v int) bool {
	return v >= MoodMinValue && v <= MoodMaxValue
}

// MoodEmoji returns the emoji label for a mood value, or "" if out of range.
func MoodEmoji(v int) string {
	return MoodEmojis[v]
}
