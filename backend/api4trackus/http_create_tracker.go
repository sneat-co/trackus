package api4trackus

import (
	"net/http"

	"github.com/sneat-co/trackus/backend/dto4trackus"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var createTracker = facade4trackus.CreateTracker

// httpPostCreateTracker creates a new custom tracker
func httpPostCreateTracker(w http.ResponseWriter, r *http.Request) {
	var request facade4trackus.CreateTrackerRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	var result facade4trackus.CreateTrackerResult
	if result, err = createTracker(ctx, request); err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	response := dto4trackus.CreateTrackerResponse{
		TrackerID: result.Tracker.ID,
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusCreated, err, &response)
}
