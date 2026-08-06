package facade4trackus

import (
	"context"
	"errors"
	"testing"

	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

// pulseContactTx extends contactGetTx to seed a contact whose brief carries a UserID,
// so resolveCallerContactID can map userID → contactID.
type pulseContactTx struct {
	contactGetTx
	userID    string
	contactID string
}

func (c pulseContactTx) Get(_ context.Context, r record.Record) error {
	r.SetError(record.ErrRecordNotFound)
	return record.ErrRecordNotFound
}

// GetMulti seeds the space record (so membership passes) and preserves any pre-loaded
// records (e.g. the trackus space-module record carrying the pulse config).
//
// It used to gate this on an "is the record fresh" probe (calling Exists()
// and recovering from the panic a not-yet-SetError'd record used to raise).
// dal-go/record now marks a record constructed via NewRecordWithData /
// NewDataWithID as existing immediately (data was supplied, not retrieved —
// see that package's NewRecordWithData doc comment), so Exists() no longer
// panics and every record looked "already loaded". Discriminating by the
// record's concrete data type instead is both simpler and doesn't depend on
// that internal state: the space record (dbo4spaceus.SpaceDbo) is always the
// incidental one this fake needs to seed; every other record type
// (the trackus space-module, the tracker) is already configured by
// buildTrackerWorkerParams/buildPulseParams and must be left alone.
func (c pulseContactTx) GetMulti(_ context.Context, records []record.Record) error {
	for _, r := range records {
		if d, ok := r.Data().(*dbo4spaceus.SpaceDbo); ok {
			r.SetError(nil)
			seedValidSpaceDbo(d, "user1")
		}
	}
	return nil
}

// buildPulseParams builds tracker worker params carrying a real userID.
func buildPulseParams(trackerID string, module *dbo4trackus.TrackusSpaceDbo, trackerDbo *dbo4trackus.TrackerDbo, userID string) *dal4trackus.TrackerWorkerParams {
	params := buildTrackerWorkerParams(pointTestSpaceID, trackerID, module, true, trackerDbo, false)
	params.UserCtx = facade.NewUserContext(userID)
	return params
}

func makeSubmitReq(rt dbo4trackus.RitualType, sessionID string, mood int) dto4trackus.SubmitMoodPulseRequest {
	req := dto4trackus.SubmitMoodPulseRequest{MoodValue: mood}
	req.SpaceRequest = dto4spaceus.SpaceRequest{SpaceID: pointTestSpaceID}
	req.RitualType = rt
	req.SessionID = sessionID
	return req
}

func moduleWithMode(rt dbo4trackus.RitualType, mode dbo4trackus.PulseMode) *dbo4trackus.TrackusSpaceDbo {
	return &dbo4trackus.TrackusSpaceDbo{
		RitualPulse: &dbo4trackus.RitualPulseConfig{
			Modes: map[dbo4trackus.RitualType]dbo4trackus.PulseMode{rt: mode},
		},
	}
}

func TestSubmitMoodPulseValidation(t *testing.T) {
	userCtx := newTestUserCtx(context.Background(), "user1")
	_, err := SubmitMoodPulse(userCtx, dto4trackus.SubmitMoodPulseRequest{})
	if err == nil {
		t.Error("expected validation error for empty request")
	}
	// Out-of-range mood value.
	_, err = SubmitMoodPulse(userCtx, makeSubmitReq(dbo4trackus.RitualTypeRetro, "s1", 9))
	if err == nil {
		t.Error("expected validation error for out-of-range mood value")
	}
}

func TestSubmitMoodPulseTx_DisabledRejected(t *testing.T) {
	ctx := context.Background()
	trackerID := const4trackus.MoodPulseRetroTrackerID
	// No config → default disabled.
	params := buildPulseParams(trackerID, &dbo4trackus.TrackusSpaceDbo{}, &dbo4trackus.TrackerDbo{}, "user1")
	req := makeSubmitReq(dbo4trackus.RitualTypeRetro, "s1", 4)
	_, err := submitMoodPulseTx(ctx, req, pulseContactTx{userID: "user1", contactID: "contact1"}, params)
	if err == nil {
		t.Fatal("expected disabled-mode rejection")
	}
	if !errors.Is(err, facade.ErrBadRequest) {
		t.Errorf("expected ErrBadRequest, got %v", err)
	}
}

func TestSubmitMoodPulseTx_AutoCreatesAndUpserts(t *testing.T) {
	ctx := context.Background()
	trackerID := const4trackus.MoodPulseRetroTrackerID
	module := moduleWithMode(dbo4trackus.RitualTypeRetro, dbo4trackus.PulseModeRequired)
	trackerDbo := &dbo4trackus.TrackerDbo{}
	params := buildPulseParams(trackerID, module, trackerDbo, "user1")
	tx := pulseContactTx{userID: "user1", contactID: "contact1"}

	req := makeSubmitReq(dbo4trackus.RitualTypeRetro, "sess-1", 4)
	resp, err := submitMoodPulseTx(ctx, req, tx, params)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !resp.Submitted || resp.MoodValue != 4 {
		t.Errorf("unexpected response: %+v", resp)
	}
	// Tracker auto-created into module.
	if _, ok := module.Trackers[trackerID]; !ok {
		t.Error("expected mood-pulse tracker registered on module")
	}
	ref := coretypes.NewEntityRef(string(dbo4trackus.TrackByContact), "contact1")
	if brief, ok := trackerDbo.GetSessionEntry(ref, "sess-1"); !ok || brief.IntValue != 4 {
		t.Errorf("expected recorded pulse 4, got %+v ok=%v", brief, ok)
	}

	// Resubmit upserts.
	req2 := makeSubmitReq(dbo4trackus.RitualTypeRetro, "sess-1", 2)
	if _, err = submitMoodPulseTx(ctx, req2, tx, params); err != nil {
		t.Fatalf("unexpected error on resubmit: %v", err)
	}
	brief, _ := trackerDbo.GetSessionEntry(ref, "sess-1")
	if brief.IntValue != 2 {
		t.Errorf("expected resubmit to overwrite to 2, got %d", brief.IntValue)
	}
	if got := len(trackerDbo.Entries[string(ref)]); got != 1 {
		t.Errorf("expected 1 entry after resubmit, got %d", got)
	}
}

func TestSubmitMoodPulseTx_NonMemberRejected(t *testing.T) {
	ctx := context.Background()
	trackerID := const4trackus.MoodPulseStandupTrackerID
	module := moduleWithMode(dbo4trackus.RitualTypeStandup, dbo4trackus.PulseModeOptional)
	params := buildPulseParams(trackerID, module, &dbo4trackus.TrackerDbo{}, "user1")

	req := makeSubmitReq(dbo4trackus.RitualTypeStandup, "s1", 3)
	// The contact brief carries a DIFFERENT userID, so the caller resolves to no contact.
	_, err := submitMoodPulseTx(ctx, req, pulseContactTx{userID: "other-user", contactID: "contact1"}, params)
	if err == nil || !errors.Is(err, facade.ErrUnauthorized) {
		t.Errorf("expected ErrUnauthorized for non-member, got %v", err)
	}
}
