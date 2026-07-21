package facade4trackus

import (
	"strings"
	"testing"
	"time"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func validTrackerBase() dbo4trackus.TrackerBase {
	return dbo4trackus.TrackerBase{
		TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
		Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
	}
}

func validSpaceRequest() dto4spaceus.SpaceRequest {
	return dto4spaceus.SpaceRequest{SpaceID: "space1"}
}

func validTrackerRequest() dto4trackus.TrackerRequest {
	return dto4trackus.TrackerRequest{
		SpaceRequest: validSpaceRequest(),
		TrackerID:    "tracker1",
	}
}

func TestAddTrackerRequest_Validate(t *testing.T) {
	tests := []struct {
		name    string
		v       AddTrackerRequest
		wantErr string
	}{
		{
			name:    "empty_TrackerBase_fails",
			v:       AddTrackerRequest{},
			wantErr: "trackBy",
		},
		{
			name: "missing_WithTrackerEntryType_fails",
			v: AddTrackerRequest{
				TrackerBase: validTrackerBase(),
			},
			wantErr: "valueType",
		},
		{
			name: "missing_SpaceRequest_fails",
			v: AddTrackerRequest{
				TrackerBase: validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
					ValueType:  dbo4trackus.ValueTypeInt,
					NumberKind: dbo4trackus.NumberKindSummable,
				},
			},
			wantErr: "spaceID",
		},
		{
			name: "invalid_TrackedEntity_fails",
			v: AddTrackerRequest{
				SpaceRequest: validSpaceRequest(),
				TrackerBase:  validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
					ValueType:  dbo4trackus.ValueTypeInt,
					NumberKind: dbo4trackus.NumberKindSummable,
				},
				TrackedEntity: "invalid-no-colon",
			},
			wantErr: "entityRef",
		},
		{
			name: "valid_request",
			v: AddTrackerRequest{
				SpaceRequest: validSpaceRequest(),
				TrackerBase:  validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
					ValueType:  dbo4trackus.ValueTypeInt,
					NumberKind: dbo4trackus.NumberKindSummable,
				},
			},
			wantErr: "",
		},
		{
			name: "valid_request_with_tracked_entity",
			v: AddTrackerRequest{
				SpaceRequest: validSpaceRequest(),
				TrackerBase:  validTrackerBase(),
				WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
					ValueType:  dbo4trackus.ValueTypeInt,
					NumberKind: dbo4trackus.NumberKindSummable,
				},
				TrackedEntity: "contact:c1",
			},
			wantErr: "",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.v.Validate()
			if tt.wantErr == "" {
				if err != nil {
					t.Errorf("Validate() unexpected error = %v", err)
				}
			} else {
				if err == nil {
					t.Errorf("Validate() expected error containing %q, got nil", tt.wantErr)
				} else if tt.wantErr != "" && !strings.Contains(err.Error(), tt.wantErr) {
					t.Errorf("Validate() error = %v, want to contain %q", err, tt.wantErr)
				}
			}
		})
	}
}

func TestAddEntryRequest_Validate_Branches(t *testing.T) {
	tests := []struct {
		name    string
		v       AddEntryRequest
		wantErr string
	}{
		{
			name: "missing_TrackByKind",
			v: AddEntryRequest{
				TrackerRequest: validTrackerRequest(),
			},
			wantErr: "trackByKind",
		},
		{
			name: "missing_TrackByID",
			v: AddEntryRequest{
				TrackerRequest: validTrackerRequest(),
				TrackByKind:    "contact",
			},
			wantErr: "trackByID",
		},
		{
			name: "invalid_TrackerPointBrief",
			v: AddEntryRequest{
				TrackerRequest: validTrackerRequest(),
				TrackByKind:    "contact",
				TrackByID:      "c1",
				// empty TrackerPointBrief
			},
			wantErr: "intValue",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.v.Validate()
			if err == nil {
				t.Errorf("Validate() expected error containing %q, got nil", tt.wantErr)
				return
			}
			if !strings.Contains(err.Error(), tt.wantErr) {
				t.Errorf("Validate() error = %v, want to contain %q", err, tt.wantErr)
			}
		})
	}
}

func TestAddEntryRequest_TargetBy(t *testing.T) {
	req := AddEntryRequest{
		TrackByKind: dbo4trackus.TrackByContact,
		TrackByID:   "contact1",
	}
	got := req.TargetBy()
	expected := coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), "contact1")
	if got != expected {
		t.Errorf("TargetBy() = %v, want %v", got, expected)
	}
}

func TestCreateTrackerRequest_Validate(t *testing.T) {
	tests := []struct {
		name    string
		v       CreateTrackerRequest
		wantErr string
	}{
		{
			name:    "empty_TrackerBase_fails",
			v:       CreateTrackerRequest{},
			wantErr: "trackBy",
		},
		{
			name: "missing_SpaceRequest_fails",
			v: CreateTrackerRequest{
				TrackerBase: validTrackerBase(),
			},
			wantErr: "spaceID",
		},
		{
			name: "valid_request",
			v: CreateTrackerRequest{
				SpaceRequest: validSpaceRequest(),
				TrackerBase:  validTrackerBase(),
				WithTrackerEntryBriefs: dbo4trackus.WithTrackerEntryBriefs{
					WithTrackerEntryType: dbo4trackus.WithTrackerEntryType{
						ValueType:  dbo4trackus.ValueTypeInt,
						NumberKind: dbo4trackus.NumberKindSummable,
					},
				},
			},
			wantErr: "",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.v.Validate()
			if tt.wantErr == "" {
				if err != nil {
					t.Errorf("Validate() unexpected error = %v", err)
				}
			} else {
				if err == nil {
					t.Errorf("Validate() expected error containing %q, got nil", tt.wantErr)
				} else if !strings.Contains(err.Error(), tt.wantErr) {
					t.Errorf("Validate() error = %v, want to contain %q", err, tt.wantErr)
				}
			}
		})
	}
}

func TestShareTrackerRequest_Validate(t *testing.T) {
	tests := []struct {
		name    string
		v       ShareTrackerRequest
		wantErr string
	}{
		{
			name:    "empty_TrackerRequest_fails",
			v:       ShareTrackerRequest{},
			wantErr: "spaceID",
		},
		{
			name: "empty_EntityRef_fails",
			v: ShareTrackerRequest{
				TrackerRequest: validTrackerRequest(),
			},
			wantErr: "entityRef",
		},
		{
			name: "empty_TargetSpaceID_fails",
			v: ShareTrackerRequest{
				TrackerRequest: validTrackerRequest(),
				EntityRef:      "contact:c1",
			},
			wantErr: "targetSpaceID",
		},
		{
			name: "valid_request",
			v: ShareTrackerRequest{
				TrackerRequest: validTrackerRequest(),
				EntityRef:      "contact:c1",
				TargetSpaceID:  "target-space",
			},
			wantErr: "",
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.v.Validate()
			if tt.wantErr == "" {
				if err != nil {
					t.Errorf("Validate() unexpected error = %v", err)
				}
			} else {
				if err == nil {
					t.Errorf("Validate() expected error containing %q, got nil", tt.wantErr)
				} else if !strings.Contains(err.Error(), tt.wantErr) {
					t.Errorf("Validate() error = %v, want to contain %q", err, tt.wantErr)
				}
			}
		})
	}
}

func TestUpdateSubscribedTrackerArgs_String(t *testing.T) {
	args := updateSubscribedTrackerArgs{
		SourceSpaceID: "src-space",
		TargetSpaceID: "tgt-space",
		TrackerID:     "tracker1",
		UserID:        "user1",
		EntityRef:     "contact:c1",
		Since:         time.Date(2024, 1, 15, 10, 0, 0, 0, time.UTC),
	}
	s := args.String()
	if !strings.Contains(s, "src-space") {
		t.Errorf("String() missing sourceSpaceID: %v", s)
	}
	if !strings.Contains(s, "tgt-space") {
		t.Errorf("String() missing targetSpaceID: %v", s)
	}
	if !strings.Contains(s, "tracker1") {
		t.Errorf("String() missing trackerID: %v", s)
	}
}
