package api4trackus

import (
	"net/http"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var submitMoodPulse = facade4trackus.SubmitMoodPulse
var getMoodPulseAggregate = facade4trackus.GetMoodPulseAggregate
var getMyMoodPulse = facade4trackus.GetMyMoodPulse

// httpSubmitMoodPulse records/upserts the caller's mood pulse for a ritual session (REQ pulse-step-over-trackus).
func httpSubmitMoodPulse(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.SubmitMoodPulseRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	response, err := submitMoodPulse(ctx, request)
	if err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusCreated, err, response)
}

// httpGetMoodPulseAggregate returns the anonymous per-session mood aggregate (REQ aggregate-anonymous-read).
func httpGetMoodPulseAggregate(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.GetMoodPulseAggregateRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	response, err := getMoodPulseAggregate(ctx, request)
	if err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusOK, err, response)
}

// httpGetMyMoodPulse reports whether the caller has submitted a pulse for the session (supports REQ required-gates-individual-only).
func httpGetMyMoodPulse(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.GetMyMoodPulseRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	response, err := getMyMoodPulse(ctx, request)
	if err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusOK, err, response)
}
