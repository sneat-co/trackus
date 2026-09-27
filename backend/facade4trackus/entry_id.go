package facade4trackus

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
)

const generatedEntryIDBytes = 16

// newTrackerEntryID is a seam so tests can exercise ID-generation failures.
// The generated value is stable for all retries of one AddTrackerPoint call
// because it is resolved before the database transaction starts.
var newTrackerEntryID = generateTrackerEntryID

var randRead = rand.Read

func generateTrackerEntryID() (string, error) {
	var randomBytes [generatedEntryIDBytes]byte
	if _, err := randRead(randomBytes[:]); err != nil {
		return "", fmt.Errorf("generate tracker entry ID: %w", err)
	}
	return hex.EncodeToString(randomBytes[:]), nil
}
