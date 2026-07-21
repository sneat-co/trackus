package api4trackus

import (
	"bytes"
	"encoding/json"
	"errors"
	"net/http"
	"net/http/httptest"
	"strconv"
	"testing"
	"time"

	"github.com/sneat-co/sneat-go-core/apicore/verify"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// No need for custom mock types as we'll use facade.NewContextWithUser

func TestHttpPostAddTrackerEntry(t *testing.T) {
	// Save the original function and restore it after the test
	originalAddTrackerEntry := addTrackerPoint
	defer func() { addTrackerPoint = originalAddTrackerEntry }()

	now := time.Now()

	tests := []struct {
		name           string
		requestBody    facade4trackus.AddEntryRequest
		mockResponse   facade4trackus.TrackerPointResult
		mockError      error
		expectedStatus int
	}{
		{
			name: "Success",
			requestBody: facade4trackus.AddEntryRequest{
				TrackerRequest: dto4trackus.TrackerRequest{
					TrackerID: "tracker1",
				},
				TrackByKind: "space",
			},
			mockResponse: facade4trackus.TrackerPointResult{
				Point: dbo4trackus.TrackerPointBriefAndID{
					ID: strconv.FormatInt(now.UnixMilli(), 10),
					Brief: dbo4trackus.TrackerPointBrief{
						TimeStamp: now,
					},
				},
			},
			mockError:      nil,
			expectedStatus: http.StatusCreated,
		},
		{
			name: "Error",
			requestBody: facade4trackus.AddEntryRequest{
				TrackerRequest: dto4trackus.TrackerRequest{
					TrackerID: "tracker1",
				},
				TrackByKind: "space",
			},
			mockResponse:   facade4trackus.TrackerPointResult{},
			mockError:      errors.New("some error"),
			expectedStatus: http.StatusInternalServerError,
		},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			// Mock the addTrackerPoint function
			addTrackerPoint = func(ctx facade.ContextWithUser, request facade4trackus.AddEntryRequest) (facade4trackus.TrackerPointResult, error) {
				entryTime := tt.mockResponse.Point.Brief.TimeStamp
				response := tt.mockResponse
				response.Point.Brief = request.TrackerPointBrief
				response.Point.Brief.TimeStamp = entryTime
				response.Point.ID = strconv.FormatInt(entryTime.UTC().UnixMilli(), 10)
				return tt.mockResponse, tt.mockError
			}

			// Create a request body
			body, err := json.Marshal(tt.requestBody)
			if err != nil {
				t.Fatalf("Failed to marshal request body: %v", err)
			}

			// Create a request
			req := httptest.NewRequest(http.MethodPost, "/v0/trackus/add_tracker_entry", bytes.NewReader(body))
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
			httpPostAddTrackerPoint(w, req)

			// Check the response status code
			if w.Code != tt.expectedStatus {
				t.Errorf("Expected status code %d, got %d", tt.expectedStatus, w.Code)
			}

			// If there's no error, check the response body
			if tt.mockError == nil {
				var response addTrackerPointResponse
				if err = json.NewDecoder(w.Body).Decode(&response); err != nil {
					t.Fatalf("Failed to decode response body: %v", err)
				}
				if response.ID != tt.mockResponse.Point.ID {
					t.Errorf("Expected ID=%s, got %s", tt.mockResponse.Point.ID, response.ID)
				}
			}
		})
	}
}
