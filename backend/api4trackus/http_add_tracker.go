package api4trackus

import (
	"net/http"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var addTracker = facade4trackus.AddTracker

// httpPostAddTracker adds a standard or shared tracker
func httpPostAddTracker(w http.ResponseWriter, r *http.Request) {
	var request facade4trackus.AddTrackerRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	response, err := addTracker(ctx, request)
	apicore.ReturnJSON(ctx, w, r, http.StatusCreated, err, &response)
}
