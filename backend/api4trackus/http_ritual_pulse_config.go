package api4trackus

import (
	"net/http"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var getRitualPulseConfig = facade4trackus.GetRitualPulseConfig
var setRitualPulseMode = facade4trackus.SetRitualPulseMode

// httpGetRitualPulseConfig returns the effective pulse modes for a space (REQ three-mode-config).
func httpGetRitualPulseConfig(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.GetRitualPulseConfigRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	response, err := getRitualPulseConfig(ctx, request)
	if err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusOK, err, response)
}

// httpSetRitualPulseMode updates one ritual type's pulse mode for a space (REQ three-mode-config).
func httpSetRitualPulseMode(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.SetRitualPulseModeRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	response, err := setRitualPulseMode(ctx, request)
	if err != nil {
		apicore.ReturnError(ctx, w, r, err)
		return
	}
	apicore.ReturnJSON(ctx, w, r, http.StatusOK, err, response)
}
