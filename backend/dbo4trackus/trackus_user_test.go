//go:build !single_file_test

// This test file should be run as part of the package, not individually.
// Use: go test -v ./src/modules/trackus/dbo4trackus/
// NOT: go test -v ./src/modules/trackus/dbo4trackus/trackus_user_test.go

package dbo4trackus

import (
	"testing"

	"github.com/dal-go/record"
	"github.com/sneat-co/trackus/backend/const4trackus"
)

func TestNewTrackusUserKey(t *testing.T) {
	type args struct {
		userID string
	}
	tests := []struct {
		name string
		args args
		want *record.Key
	}{
		{
			name: "basic",
			args: args{userID: "user1"},
			want: record.NewKeyWithParentAndID(record.NewKeyWithID("users", "user1"), "ext", const4trackus.ExtensionID),
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NewTrackusUserKey(tt.args.userID)
			if got == nil {
				t.Errorf("NewTrackusUserKey() = nil, want %v", tt.want)
				return
			} else if got.String() != tt.want.String() {
				t.Errorf("NewTrackusUserKey() = %v, want %v", got, tt.want)
			}
		})
	}

	t.Run("empty_user_id_panics", func(t *testing.T) {
		defer func() {
			if r := recover(); r == nil {
				t.Errorf("NewTrackusUserKey(\"\") did not panic")
			}
		}()
		NewTrackusUserKey("")
	})
}

func TestNewTrackusUserEntry(t *testing.T) {
	type args struct {
		userID string
	}
	tests := []struct {
		name string
		args args
	}{
		{
			name: "basic",
			args: args{userID: "user1"},
		},
		// Note: Empty userID is not supported by dbo4userus.NewUserKey as it panics with "userID is empty value"
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			entry := NewTrackusUserEntry(tt.args.userID)

			// Test 1: Check if entry is not nil
			if entry == nil {
				t.Errorf("NewTrackusUserEntry() returned nil")
				return
			}

			// Test 2: Check if the ID matches the input userID
			if entry.ID != tt.args.userID {
				t.Errorf("NewTrackusUserEntry().ID = %v, want %v", entry.ID, tt.args.userID)
			}

			// Test 3: Check if the key is correctly constructed
			expectedKey := NewTrackusUserKey(tt.args.userID)
			if entry.Key.String() != expectedKey.String() {
				t.Errorf("NewTrackusUserEntry().Key = %v, want %v", entry.Key, expectedKey)
			}

			// Test 4: Check if Data is initialized and not nil
			if entry.Data == nil {
				t.Errorf("NewTrackusUserEntry().Data is nil")
			}

			// Test 5: Check if PreferredUnitsOfMeasure is initialized as empty map
			if len(entry.Data.PreferredUnitsOfMeasure) != 0 {
				t.Errorf("NewTrackusUserEntry().Data.PreferredUnitsOfMeasure should be nil or empty, got %v", entry.Data.PreferredUnitsOfMeasure)
			}
		})
	}
}
