package facade4trackus

import (
	"context"
	"reflect"
	"testing"

	"github.com/sneat-co/sneat-go-core/facade"
)

func TestCreateTracker(t *testing.T) {
	type args struct {
		ctxWithUser facade.ContextWithUser
		request     AddTrackerRequest
	}
	tests := []struct {
		name         string
		args         args
		wantResponse AddTrackerResult
		wantErr      bool
	}{
		{
			name: "bad_request",
			args: args{
				ctxWithUser: facade.NewContextWithUserID(context.Background(), "user1"),
				request:     AddTrackerRequest{},
			},
			wantErr: true,
		},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			gotResponse, err := AddTracker(tt.args.ctxWithUser, tt.args.request)
			if (err != nil) != tt.wantErr {
				t.Errorf("AddTracker() error = %v, wantErr %v", err, tt.wantErr)
				return
			}
			if !reflect.DeepEqual(gotResponse, tt.wantResponse) {
				t.Errorf("AddTracker() gotResponse = %v, want %v", gotResponse, tt.wantResponse)
			}
		})
	}
}
