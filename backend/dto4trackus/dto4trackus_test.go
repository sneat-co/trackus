package dto4trackus

import (
	"strings"
	"testing"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
)

func validTrackerRequest() TrackerRequest {
	return TrackerRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		TrackerID:    "tracker1",
	}
}

func TestTrackerRequest_Validate(t *testing.T) {
	t.Run("empty_SpaceRequest_propagated_error", func(t *testing.T) {
		r := TrackerRequest{}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for empty SpaceRequest")
		}
	})
	t.Run("empty_TrackerID", func(t *testing.T) {
		r := TrackerRequest{
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "space1"},
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for empty TrackerID")
		}
	})
	t.Run("valid", func(t *testing.T) {
		r := validTrackerRequest()
		if err := r.Validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestDeleteTrackerPointsRequest_Validate(t *testing.T) {
	t.Run("TrackerRequest_error_propagated", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error")
		}
	})

	t.Run("all_fields_missing", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for missing date|pointIDs|entityRef")
		}
	})

	t.Run("invalid_date_format", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			Date:           "not-a-date",
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for invalid date format")
		}
	})

	t.Run("invalid_pointID_with_surrounding_spaces", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			PointIDs:       []string{" opaque-id "},
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for pointID with surrounding spaces")
		}
	})

	t.Run("date_and_pointIDs_mutually_exclusive", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			Date:           "2024-01-15",
			PointIDs:       []string{"123"},
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for date and pointIDs together")
		}
	})

	t.Run("valid_pointIDs_only", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			PointIDs:       []string{"123", "telegram:123:456"},
		}
		if err := r.Validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("valid_date_only", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			Date:           "2024-01-15",
		}
		if err := r.Validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("valid_entityRef_only", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			EntityRef:      "kind:entity1",
		}
		if err := r.Validate(); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	t.Run("invalid_entityRef", func(t *testing.T) {
		r := DeleteTrackerPointsRequest{
			TrackerRequest: validTrackerRequest(),
			EntityRef:      "invalid-no-separator",
		}
		if err := r.Validate(); err == nil {
			t.Fatal("expected error for invalid entityRef")
		}
	})
}

func TestValidateEntryID(t *testing.T) {
	tests := []struct {
		name    string
		entryID string
		wantErr bool
	}{
		{name: "opaque idempotency key", entryID: "CommittedMeBot:123:456"},
		{name: "legacy millisecond ID", entryID: "1785070800123"},
		{name: "empty", entryID: "", wantErr: true},
		{name: "leading space", entryID: " entry", wantErr: true},
		{name: "control character", entryID: "entry\n2", wantErr: true},
		{name: "too long", entryID: strings.Repeat("x", maxEntryIDLength+1), wantErr: true},
	}
	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			err := ValidateEntryID(tc.entryID)
			if (err != nil) != tc.wantErr {
				t.Fatalf("ValidateEntryID(%q) error = %v, wantErr %v", tc.entryID, err, tc.wantErr)
			}
		})
	}
}
