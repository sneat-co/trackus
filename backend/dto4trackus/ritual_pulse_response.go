package dto4trackus

// SubmitMoodPulseResponse confirms a recorded pulse.
type SubmitMoodPulseResponse struct {
	// MoodValue echoes the recorded value.
	MoodValue int `json:"moodValue"`
	// Submitted is always true in the success response (the caller now has a pulse for the session).
	Submitted bool `json:"submitted"`
}

// MoodPulseAggregateResponse is the anonymous roll-up for a session (REQ aggregate-anonymous-read).
// It carries NO participant identities.
type MoodPulseAggregateResponse struct {
	// SubmitterCount is the number of distinct participants who submitted a pulse for the session.
	SubmitterCount int `json:"submitterCount"`
	// Distribution maps each mood scale value to the number of submissions with that value.
	Distribution map[int]int `json:"distribution"`
	// Average is the mean mood value, or 0 when there are no submissions.
	Average float64 `json:"average"`
}

// MyMoodPulseResponse reports whether the caller has submitted and, if so, their value.
type MyMoodPulseResponse struct {
	// Submitted reports whether the caller has a pulse recorded for the session.
	Submitted bool `json:"submitted"`
	// MoodValue is the caller's submitted value, or 0 when Submitted is false.
	MoodValue int `json:"moodValue"`
}
