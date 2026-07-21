package api4trackus

import (
	"net/http"
	"testing"
)

func TestRegisterHttpRoutes(t *testing.T) {
	type routeKey struct{ method, path string }
	registered := make(map[routeKey]bool)
	RegisterHttpRoutes(func(method, path string, handler http.HandlerFunc) {
		registered[routeKey{method, path}] = true
	})

	expected := []routeKey{
		{http.MethodPost, "/v0/trackus/add_tracker"},
		{http.MethodPost, "/v0/trackus/create_tracker"},
		{http.MethodPost, "/v0/trackus/archive_tracker"},
		{http.MethodPost, "/v0/trackus/add_tracker_point"},
		{http.MethodPost, "/v0/trackus/delete_tracker_points"},
		{http.MethodPost, "/v0/trackus/get_ritual_pulse_config"},
		{http.MethodPost, "/v0/trackus/set_ritual_pulse_mode"},
		{http.MethodPost, "/v0/trackus/submit_mood_pulse"},
		{http.MethodPost, "/v0/trackus/get_mood_pulse_aggregate"},
		{http.MethodPost, "/v0/trackus/get_my_mood_pulse"},
	}
	for _, e := range expected {
		if !registered[e] {
			t.Errorf("expected route %s %s to be registered", e.method, e.path)
		}
	}
	if len(registered) != len(expected) {
		t.Errorf("expected %d routes, got %d", len(expected), len(registered))
	}
}
