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
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// verifyAuthenticatedRequestAndDecodeBody is already defined in http_add_entry.go

func TestHttpPostCreateTracker(t *testing.T) {
	// Save the original function and restore it after the test
	originalCreateTracker := addTracker
	defer func() { addTracker = originalCreateTracker }()

	tests := []struct {
		name           string
		requestBody    facade4trackus.AddTrackerRequest
		mockResponse   facade4trackus.AddTrackerResult
		mockError      error
		expectedStatus int
	}{
		{
			name: "Success",
			requestBody: facade4trackus.AddTrackerRequest{
				TrackerID: "tracker1",
				TrackerBase: dbo4trackus.TrackerBase{
					Title: "Test Tracker",
				},
			},
			mockResponse: facade4trackus.AddTrackerResult{
				Tracker: dal4trackus.TrackerEntry{},
				Trackus: dal4trackus.TrackusSpaceEntry{},
			},
			mockError:      nil,
			expectedStatus: http.StatusCreated,
		},
		{
			name: "Error",
			requestBody: facade4trackus.AddTrackerRequest{
				TrackerID: "tracker1",
				TrackerBase: dbo4trackus.TrackerBase{
					Title: "Test Tracker",
				},
			},
			mockResponse:   facade4trackus.AddTrackerResult{},
			mockError:      errors.New("some error"),
			expectedStatus: http.StatusInternalServerError,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Mock the addTracker function
			addTracker = func(ctx facade.ContextWithUser, request facade4trackus.AddTrackerRequest) (facade4trackus.AddTrackerResult, error) {
				return tt.mockResponse, tt.mockError
			}

			// Create a request body
			body, err := json.Marshal(tt.requestBody)
			if err != nil {
				t.Fatalf("Failed to marshal request body: %v", err)
			}

			// Create a request
			req := httptest.NewRequest(http.MethodPost, "/v0/trackus/create_tracker", bytes.NewReader(body))
			req.Header.Set("Content-Type", "application/json")

			// Create a response recorder
			w := httptest.NewRecorder()

			// Save the original function and restore it after the test
			originalVerifyAuthenticatedRequestAndDecodeBody := verifyAuthenticatedRequestAndDecodeBody
			defer func() { verifyAuthenticatedRequestAndDecodeBody = originalVerifyAuthenticatedRequestAndDecodeBody }()

			// Mock the verifyAuthenticatedRequestAndDecodeBody function
			verifyAuthenticatedRequestAndDecodeBody = func(w http.ResponseWriter, r *http.Request, options verify.RequestOptions, request facade.Request) (ctxWithUser facade.ContextWithUser, err error) {
				// Decode the request body into the provided request struct
				if err := json.NewDecoder(r.Body).Decode(request); err != nil {
					http.Error(w, err.Error(), http.StatusBadRequest)
					return nil, err
				}

				// Return a context with user using the facade package
				return facade.NewContextWithUserID(r.Context(), "user1"), nil
			}

			// Call the actual handler
			httpPostAddTracker(w, req)

			// Check the response status code
			if w.Code != tt.expectedStatus {
				t.Errorf("Expected status code %d, got %d", tt.expectedStatus, w.Code)
			}

			// If there's no error, check the response body
			if tt.mockError == nil {
				var response facade4trackus.AddTrackerResult
				if err := json.NewDecoder(w.Body).Decode(&response); err != nil {
					t.Fatalf("Failed to decode response body: %v", err)
				}
				// Add more assertions here if needed
			}
		})
	}
}
