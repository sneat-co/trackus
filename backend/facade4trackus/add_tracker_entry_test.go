package facade4trackus

import (
	"strings"
	"testing"
	"time"

	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func TestAddEntryRequest_Validate(t *testing.T) {
	type test struct {
		name    string
		v       AddEntryRequest
		wantErr string
	}

	tests := []test{
		{
			name: "valid request",
			v: AddEntryRequest{
				TrackerRequest: dto4trackus.TrackerRequest{
					SpaceRequest: dto4spaceus.SpaceRequest{
						SpaceID: "space1",
					},
					TrackerID: "tracker1",
				},
				TrackByKind: "contact",
				TrackByID:   "contact1",
				TrackerPointBrief: dbo4trackus.TrackerPointBrief{
					IntValue:  6,
					TimeStamp: time.Now(),
				},
			},
			wantErr: "",
		},
		{
			name: "valid opaque entry ID",
			v: AddEntryRequest{
				TrackerRequest: dto4trackus.TrackerRequest{
					SpaceRequest: dto4spaceus.SpaceRequest{
						SpaceID: "space1",
					},
					TrackerID: "tracker1",
				},
				EntryID:     "telegram:chat-1:message-2",
				TrackByKind: "contact",
				TrackByID:   "contact1",
				TrackerPointBrief: dbo4trackus.TrackerPointBrief{
					IntValue: 6,
				},
			},
			wantErr: "",
		},
		{
			name: "entry ID with surrounding spaces",
			v: AddEntryRequest{
				TrackerRequest: dto4trackus.TrackerRequest{
					SpaceRequest: dto4spaceus.SpaceRequest{
						SpaceID: "space1",
					},
					TrackerID: "tracker1",
				},
				EntryID:     " invalid ",
				TrackByKind: "contact",
				TrackByID:   "contact1",
				TrackerPointBrief: dbo4trackus.TrackerPointBrief{
					IntValue: 6,
				},
			},
			wantErr: "entryID",
		},
		{
			name:    "empty request",
			v:       AddEntryRequest{},
			wantErr: "missing required field",
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := tt.v.Validate()
			if err != nil && !strings.Contains(err.Error(), tt.wantErr) {
				t.Errorf("Validate() error = %v, wantErr %v", err, tt.wantErr)
			}
			if err == nil && tt.wantErr != "" {
				t.Errorf("Validate() expected error but got none, wantErr %v", tt.wantErr)
			}
		})
	}
}
