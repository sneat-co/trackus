package api4trackus

import (
	"net/http"
	"strconv"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var addTrackerPoint = facade4trackus.AddTrackerPoint

type addTrackerPointResponse struct {
	ID string
}

// httpPostAddTrackerPoint adds an entry to a tracker
func httpPostAddTrackerPoint(w http.ResponseWriter, r *http.Request) {
	var request facade4trackus.AddEntryRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	var result facade4trackus.TrackerPointResult
	result, err = addTrackerPoint(ctx, request)
	if err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	response := addTrackerPointResponse{
		ID: strconv.FormatInt(result.Point.Brief.TimeStamp.UTC().UnixMilli(), 10),
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusCreated, err, response)
}
