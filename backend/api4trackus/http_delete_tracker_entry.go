package api4trackus

import (
	"net/http"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var deleteTrackerPoints = facade4trackus.DeleteTrackerPoints

// httpPostAddTrackerPoint adds an entry to a tracker
func httpPostDeleteTrackerPoints(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.DeleteTrackerPointsRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	if err = deleteTrackerPoints(ctx, request); err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	apicore.ReturnStatus(ctx, w, r, http.StatusNoContent, err)
}
