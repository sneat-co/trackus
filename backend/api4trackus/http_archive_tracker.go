package api4trackus

import (
	"net/http"

	"github.com/sneat-co/sneat-go-core/apicore"
	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var archiveTracker = facade4trackus.ArchiveTracker

// httpArchiveTracker archives a tracker
func httpArchiveTracker(w http.ResponseWriter, r *http.Request) {
	var request dto4trackus.TrackerRequest
	ctx, err := verifyAuthenticatedRequestAndDecodeBody(w, r, verify.DefaultJsonWithAuthRequired, &request)
	if err != nil {
		return
	}
	err = archiveTracker(ctx, request)
	apicore.ReturnStatus(ctx, w, r, http.StatusNoContent, err)
}
