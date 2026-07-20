package api4trackus

import (
	"bytes"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// mockVerify swaps verifyAuthenticatedRequestAndDecodeBody with a stub that decodes the body
// and returns a fake ContextWithUser. Returns the restore func.
func mockVerify(t *testing.T) func() {
	t.Helper()
	orig := verifyAuthenticatedRequestAndDecodeBody
	verifyAuthenticatedRequestAndDecodeBody = func(w http.ResponseWriter, r *http.Request, options verify.RequestOptions, req facade.Request) (facade.ContextWithUser, error) {
		if err := json.NewDecoder(r.Body).Decode(req); err != nil {
			http.Error(w, err.Error(), http.StatusBadRequest)
			return nil, err
		}
		return facade.NewContextWithUserID(r.Context(), "user1"), nil
	}
	return func() { verifyAuthenticatedRequestAndDecodeBody = orig }
}

func TestHttpPostCreateTracker_Handler(t *testing.T) {
	tests := []struct {
		name           string
		request        facade4trackus.CreateTrackerRequest
		mockResult     facade4trackus.CreateTrackerResult
		mockErr        error
		expectedStatus int
	}{
		{
			name:           "Success",
			request:        facade4trackus.CreateTrackerRequest{},
			mockResult:     facade4trackus.CreateTrackerResult{Tracker: dal4trackus.TrackerEntry{}},
			mockErr:        nil,
			expectedStatus: http.StatusCreated,
		},
		{
			name:           "FacadeError",
			request:        facade4trackus.CreateTrackerRequest{},
			mockResult:     facade4trackus.CreateTrackerResult{},
			mockErr:        errors.New("create failed"),
			expectedStatus: http.StatusInternalServerError,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			restore := mockVerify(t)
			defer restore()

			orig := createTracker
			createTracker = func(_ facade.ContextWithUser, _ facade4trackus.CreateTrackerRequest) (facade4trackus.CreateTrackerResult, error) {
				return tt.mockResult, tt.mockErr
			}
			defer func() { createTracker = orig }()

			body, _ := json.Marshal(tt.request)
			req := httptest.NewRequest(http.MethodPost, "/v0/trackus/create_tracker", bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()

			httpPostCreateTracker(w, req)

			if w.Code != tt.expectedStatus {
				t.Errorf("expected %d, got %d", tt.expectedStatus, w.Code)
			}
		})
	}
}

func TestHttpArchiveTracker(t *testing.T) {
	tests := []struct {
		name           string
		request        dto4trackus.TrackerRequest
		mockErr        error
		expectedStatus int
	}{
		{
			name:           "Success",
			request:        dto4trackus.TrackerRequest{TrackerID: "tracker1"},
			mockErr:        nil,
			expectedStatus: http.StatusNoContent,
		},
		{
			name:           "FacadeError",
			request:        dto4trackus.TrackerRequest{TrackerID: "tracker1"},
			mockErr:        errors.New("archive failed"),
			expectedStatus: http.StatusInternalServerError,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			restore := mockVerify(t)
			defer restore()

			orig := archiveTracker
			archiveTracker = func(_ facade.ContextWithUser, _ dto4trackus.TrackerRequest) error {
				return tt.mockErr
			}
			defer func() { archiveTracker = orig }()

			body, _ := json.Marshal(tt.request)
			req := httptest.NewRequest(http.MethodPost, "/v0/trackus/archive_tracker", bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()

			httpArchiveTracker(w, req)

			if w.Code != tt.expectedStatus {
				t.Errorf("expected %d, got %d", tt.expectedStatus, w.Code)
			}
		})
	}
}

func TestHttpPostDeleteTrackerPoints(t *testing.T) {
	tests := []struct {
		name           string
		request        dto4trackus.DeleteTrackerPointsRequest
		mockErr        error
		expectedStatus int
	}{
		{
			name:           "Success",
			request:        dto4trackus.DeleteTrackerPointsRequest{TrackerRequest: dto4trackus.TrackerRequest{TrackerID: "tracker1"}},
			mockErr:        nil,
			expectedStatus: http.StatusNoContent,
		},
		{
			name:           "FacadeError",
			request:        dto4trackus.DeleteTrackerPointsRequest{TrackerRequest: dto4trackus.TrackerRequest{TrackerID: "tracker1"}},
			mockErr:        errors.New("delete failed"),
			expectedStatus: http.StatusInternalServerError,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			restore := mockVerify(t)
			defer restore()

			orig := deleteTrackerPoints
			deleteTrackerPoints = func(_ facade.ContextWithUser, _ dto4trackus.DeleteTrackerPointsRequest) error {
				return tt.mockErr
			}
			defer func() { deleteTrackerPoints = orig }()

			body, _ := json.Marshal(tt.request)
			req := httptest.NewRequest(http.MethodPost, "/v0/trackus/delete_tracker_points", bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")
			w := httptest.NewRecorder()

			httpPostDeleteTrackerPoints(w, req)

			if w.Code != tt.expectedStatus {
				t.Errorf("expected %d, got %d", tt.expectedStatus, w.Code)
			}
		})
	}
}

func mockVerifyError(t *testing.T) func() {
	t.Helper()
	orig := verifyAuthenticatedRequestAndDecodeBody
	verifyAuthenticatedRequestAndDecodeBody = func(w http.ResponseWriter, r *http.Request, options verify.RequestOptions, req facade.Request) (facade.ContextWithUser, error) {
		http.Error(w, "bad request", http.StatusBadRequest)
		return nil, errors.New("decode error")
	}
	return func() { verifyAuthenticatedRequestAndDecodeBody = orig }
}

func TestHttpPostAddTrackerPoint_DecodeError(t *testing.T) {
	restore := mockVerifyError(t)
	defer restore()

	req := httptest.NewRequest(http.MethodPost, "/v0/trackus/add_tracker_point", bytes.NewReader([]byte("invalid json")))
	w := httptest.NewRecorder()
	httpPostAddTrackerPoint(w, req)

	if w.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", w.Code)
	}
}

func TestHttpPostAddTracker_DecodeError(t *testing.T) {
	restore := mockVerifyError(t)
	defer restore()

	req := httptest.NewRequest(http.MethodPost, "/v0/trackus/add_tracker", bytes.NewReader([]byte("invalid json")))
	w := httptest.NewRecorder()
	httpPostAddTracker(w, req)

	if w.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", w.Code)
	}
}

func TestHttpArchiveTracker_DecodeError(t *testing.T) {
	restore := mockVerifyError(t)
	defer restore()

	req := httptest.NewRequest(http.MethodPost, "/v0/trackus/archive_tracker", bytes.NewReader([]byte("invalid json")))
	w := httptest.NewRecorder()
	httpArchiveTracker(w, req)

	if w.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", w.Code)
	}
}

func TestHttpPostCreateTracker_DecodeError(t *testing.T) {
	restore := mockVerifyError(t)
	defer restore()

	req := httptest.NewRequest(http.MethodPost, "/v0/trackus/create_tracker", bytes.NewReader([]byte("invalid json")))
	w := httptest.NewRecorder()
	httpPostCreateTracker(w, req)

	if w.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", w.Code)
	}
}

func TestHttpPostDeleteTrackerPoints_DecodeError(t *testing.T) {
	restore := mockVerifyError(t)
	defer restore()

	req := httptest.NewRequest(http.MethodPost, "/v0/trackus/delete_tracker_points", bytes.NewReader([]byte("invalid json")))
	w := httptest.NewRecorder()
	httpPostDeleteTrackerPoints(w, req)

	if w.Code != http.StatusBadRequest {
		t.Errorf("expected 400, got %d", w.Code)
	}
}
