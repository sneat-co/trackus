package dal4trackus

import (
	"testing"

	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-core-modules/core/coremodels"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
)

func TestNewTrackusSpaceKey(t *testing.T) {
	type args struct {
		spaceID coretypes.SpaceID
	}
	tests := []struct {
		name string
		args args
		want *record.Key
	}{
		{
			name: "ok",
			args: args{spaceID: "space1"},
			want: record.NewKeyWithParentAndID(dbo4spaceus.NewSpaceKey("space1"), coremodels.ExtCollection, const4trackus.ExtensionID),
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			got := NewTrackusSpaceKey(tt.args.spaceID)
			if got == nil {
				t.Errorf("NewTrackusSpaceKey() = nil, want %v", tt.want)
				return
			} else if got.String() != tt.want.String() {
				t.Errorf("NewTrackusSpaceKey() = %v, want %v", got, tt.want)
			}
		})
	}
}
