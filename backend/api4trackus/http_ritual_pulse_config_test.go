package api4trackus

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func stubVerify(t *testing.T) {
	t.Helper()
	orig := verifyAuthenticatedRequestAndDecodeBody
	t.Cleanup(func() { verifyAuthenticatedRequestAndDecodeBody = orig })
	verifyAuthenticatedRequestAndDecodeBody = func(w http.ResponseWriter, r *http.Request, _ verify.RequestOptions, request facade.Request) (facade.ContextWithUser, error) {
		if err := json.NewDecoder(r.Body).Decode(request); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return nil, err
		}
		return facade.NewContextWithUserID(r.Context(), "user1"), nil
	}
}

func doPost(t *testing.T, handler http.HandlerFunc, body any) *httptest.ResponseRecorder {
	t.Helper()
	b, err := json.Marshal(body)
	if err != nil {
		t.Fatalf("marshal: %v", err)
	}
	req := httptest.NewRequest(http.MethodPost, "/x", bytes.NewReader(b))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	handler(w, req)
	return w
}

func TestHttpGetRitualPulseConfig(t *testing.T) {
	stubVerify(t)
	orig := getRitualPulseConfig
	t.Cleanup(func() { getRitualPulseConfig = orig })

	t.Run("success", func(t *testing.T) {
		getRitualPulseConfig = func(_ context.Context, _ dto4trackus.GetRitualPulseConfigRequest) (dto4trackus.RitualPulseConfigResponse, error) {
			return dto4trackus.RitualPulseConfigResponse{
				Modes: map[dbo4trackus.RitualType]dbo4trackus.PulseMode{
					dbo4trackus.RitualTypeRetro:   dbo4trackus.PulseModeRequired,
					dbo4trackus.RitualTypeStandup: dbo4trackus.PulseModeDisabled,
				},
			}, nil
		}

		w := doPost(t, httpGetRitualPulseConfig, map[string]string{"spaceID": "space1"})
		if w.Code != http.StatusOK {
			t.Fatalf("expected 200, got %d: %s", w.Code, w.Body.String())
		}
		var resp dto4trackus.RitualPulseConfigResponse
		if err := json.NewDecoder(w.Body).Decode(&resp); err != nil {
			t.Fatalf("decode: %v", err)
		}
		if resp.Modes[dbo4trackus.RitualTypeRetro] != dbo4trackus.PulseModeRequired {
			t.Errorf("unexpected modes: %+v", resp.Modes)
		}
	})

	t.Run("decode_error", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/x", strings.NewReader("{invalid json"))
		w := httptest.NewRecorder()
		httpGetRitualPulseConfig(w, req)
		if w.Code != http.StatusBadRequest {
			t.Fatalf("expected 400, got %d", w.Code)
		}
	})

	t.Run("handler_error", func(t *testing.T) {
		getRitualPulseConfig = func(_ context.Context, _ dto4trackus.GetRitualPulseConfigRequest) (dto4trackus.RitualPulseConfigResponse, error) {
			return dto4trackus.RitualPulseConfigResponse{}, errors.New("boom")
		}
		w := doPost(t, httpGetRitualPulseConfig, map[string]string{"spaceID": "space1"})
		if w.Code != http.StatusInternalServerError {
			t.Fatalf("expected 500, got %d", w.Code)
		}
	})
}

func TestHttpSetRitualPulseMode(t *testing.T) {
	stubVerify(t)
	orig := setRitualPulseMode
	t.Cleanup(func() { setRitualPulseMode = orig })

	t.Run("success", func(t *testing.T) {
		setRitualPulseMode = func(_ facade.ContextWithUser, req dto4trackus.SetRitualPulseModeRequest) (dto4trackus.RitualPulseConfigResponse, error) {
			return dto4trackus.RitualPulseConfigResponse{
				Modes: map[dbo4trackus.RitualType]dbo4trackus.PulseMode{req.RitualType: req.Mode},
			}, nil
		}
		w := doPost(t, httpSetRitualPulseMode, map[string]string{
			"spaceID": "space1", "ritualType": "retro", "mode": "required",
		})
		if w.Code != http.StatusOK {
			t.Fatalf("expected 200, got %d: %s", w.Code, w.Body.String())
		}
	})

	t.Run("decode_error", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodPost, "/x", strings.NewReader("{invalid json"))
		w := httptest.NewRecorder()
		httpSetRitualPulseMode(w, req)
		if w.Code != http.StatusBadRequest {
			t.Fatalf("expected 400, got %d", w.Code)
		}
	})

	t.Run("error", func(t *testing.T) {
		setRitualPulseMode = func(_ facade.ContextWithUser, _ dto4trackus.SetRitualPulseModeRequest) (dto4trackus.RitualPulseConfigResponse, error) {
			return dto4trackus.RitualPulseConfigResponse{}, errors.New("boom")
		}
		w := doPost(t, httpSetRitualPulseMode, map[string]string{
			"spaceID": "space1", "ritualType": "retro", "mode": "required",
		})
		if w.Code != http.StatusInternalServerError {
			t.Fatalf("expected 500, got %d", w.Code)
		}
	})
}
