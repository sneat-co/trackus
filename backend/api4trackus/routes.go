package api4trackus

import (
	"net/http"

	"github.com/sneat-co/sneat-go-core/extension"
)

// RegisterHttpRoutes registers listus routes
func RegisterHttpRoutes(handle extension.HTTPHandleFunc) {
	// Endpoints for managing trackers
	handle(http.MethodPost, "/v0/trackus/add_tracker", httpPostAddTracker)
	handle(http.MethodPost, "/v0/trackus/create_tracker", httpPostCreateTracker)
	handle(http.MethodPost, "/v0/trackus/archive_tracker", httpArchiveTracker)

	// Endpoints for working with tracker entries
	handle(http.MethodPost, "/v0/trackus/add_tracker_point", httpPostAddTrackerPoint)
	handle(http.MethodPost, "/v0/trackus/delete_tracker_points", httpPostDeleteTrackerPoints)

	// Endpoints for the Moodometer ritual pulse step
	handle(http.MethodPost, "/v0/trackus/get_ritual_pulse_config", httpGetRitualPulseConfig)
	handle(http.MethodPost, "/v0/trackus/set_ritual_pulse_mode", httpSetRitualPulseMode)
	handle(http.MethodPost, "/v0/trackus/submit_mood_pulse", httpSubmitMoodPulse)
	handle(http.MethodPost, "/v0/trackus/get_mood_pulse_aggregate", httpGetMoodPulseAggregate)
	handle(http.MethodPost, "/v0/trackus/get_my_mood_pulse", httpGetMyMoodPulse)
}
