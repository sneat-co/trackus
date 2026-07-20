package const4trackus

import "testing"

func TestIsStandardTrackerID(t *testing.T) {
	tests := []struct {
		name       string
		trackerIDs []string
		want       bool
	}{
		{
			name:       "StandardTrackerIDs",
			trackerIDs: standardTrackerIDs,
			want:       true,
		},
		{
			name:       "NonStandardTrackerIDs",
			trackerIDs: []string{"abc", "123"},
			want:       false,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			for _, trackerID := range tt.trackerIDs {
				t.Run(trackerID, func(t *testing.T) {
					if got := IsStandardTrackerID(trackerID); got != tt.want {
						t.Errorf("IsStandardTrackerID() = %v, want %v", got, true)
					}
				})
			}
		})
	}
}

func TestGetStandardTrackerTitle(t *testing.T) {
	tests := []struct {
		trackerID string
		want      string
	}{
		{PushUpsTrackerID, "PUSH UPS"},
		{"my_tracker", "MY TRACKER"},
		{"noprefix", "NOPREFIX"},
	}
	for _, tt := range tests {
		t.Run(tt.trackerID, func(t *testing.T) {
			got := GetStandardTrackerTitle(tt.trackerID)
			if got != tt.want {
				t.Errorf("GetStandardTrackerTitle(%q) = %q, want %q", tt.trackerID, got, tt.want)
			}
		})
	}
}

func TestGetStandardTrackerEmoji(t *testing.T) {
	tests := []struct {
		name       string
		trackerIDs []string
	}{
		{
			name:       "standardTrackers",
			trackerIDs: standardTrackerIDs,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			for _, trackerID := range tt.trackerIDs {
				t.Run(trackerID, func(t *testing.T) {
					if got := GetStandardTrackerEmoji(trackerID); got == "" {
						t.Errorf("GetStandardTrackerEmoji() = missing standard tracker emoji")
					} else if len(got) > 8 {
						t.Errorf("GetStandardTrackerEmoji() = len(%v)==%d, want emoji with at most 2 characters", got, len(got))
					} else if len(got)%2 != 0 {
						t.Errorf("GetStandardTrackerEmoji() = len(%v)==%d, want emoji with even number of characters", got, len(got))
					}
				})
			}
		})
	}
}
