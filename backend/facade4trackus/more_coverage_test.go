package facade4trackus

import (
	"context"
	"errors"
	"fmt"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	dalrecord "github.com/dal-go/record"
	"github.com/dal-go/record/update"
	"github.com/sneat-co/sneat-core-modules/spaceus/dal4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
)

func TestContactPort_FullCoverage(t *testing.T) {
	ctx := context.Background()

	// 1. Resolver is nil
	orig := contactResolver
	contactResolver = nil
	t.Cleanup(func() { contactResolver = orig })

	if _, err := contactIDByUser(ctx, nil, "s1", "u1"); err == nil {
		t.Error("expected error when contactResolver is nil in contactIDByUser")
	}
	if _, err := hasContact(ctx, nil, "s1", "c1"); err == nil {
		t.Error("expected error when contactResolver is nil in hasContact")
	}
	if _, err := GetContactBriefs(ctx, nil, "s1"); err == nil {
		t.Error("expected error when contactResolver is nil in GetContactBriefs")
	}

	// 2. Resolver configured
	contactResolver = orig
	briefs, err := GetContactBriefs(ctx, nil, "s1")
	if err != nil || len(briefs) == 0 {
		t.Fatalf("unexpected GetContactBriefs: %v, %v", briefs, err)
	}

	// 3. ResolveCallerContactID with empty userID
	cid, err := ResolveCallerContactID(ctx, "s1", "")
	if err != nil || cid != "" {
		t.Fatalf("expected empty cid, got %q, err: %v", cid, err)
	}

	// 4. ResolveCallerContactID with DB in context
	memCtx, _ := sneatcoretesting.SetupMemoryDB(t)
	cid, err = ResolveCallerContactID(memCtx, "s1", "user1")
	if err != nil || cid != "c1" {
		t.Fatalf("expected c1, got %q, err: %v", cid, err)
	}

	// 5. ResolveCallerContactID fails when resolver fails
	errResolver := &mockErrContactResolver{err: errors.New("resolver failure")}
	contactResolver = errResolver
	_, err = ResolveCallerContactID(memCtx, "s1", "user1")
	if err == nil {
		t.Fatal("expected error from ResolveCallerContactID")
	}
	contactResolver = orig
}

type mockErrContactResolver struct {
	err       error
	contactID string
}

func (m mockErrContactResolver) ContactIDByUser(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, _ string) (string, error) {
	return m.contactID, m.err
}

func (m mockErrContactResolver) HasContact(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, _ string) (bool, error) {
	return false, m.err
}

func (m mockErrContactResolver) ContactBriefs(_ context.Context, _ dal.ReadSession, _ coretypes.SpaceID) (map[string]ContactBrief, error) {
	return nil, m.err
}

type readPulseWithStatusTx struct {
	readPulseTx
	trackerErr error
}

func (c readPulseWithStatusTx) Get(ctx context.Context, r dalrecord.Record) error {
	if c.trackerErr != nil {
		r.SetError(c.trackerErr)
		return c.trackerErr
	}
	return c.readPulseTx.Get(ctx, r)
}

func TestGenerateTrackerEntryID_RandError(t *testing.T) {
	orig := randRead
	defer func() { randRead = orig }()
	randRead = func(b []byte) (n int, err error) {
		return 0, errors.New("entropy error")
	}
	_, err := generateTrackerEntryID()
	if err == nil {
		t.Fatal("expected error from generateTrackerEntryID when randRead fails")
	}
}

func TestAddTrackerPointTx_EdgeCases(t *testing.T) {
	ctx := context.Background()

	// 1. MaterialiseTracker fails for standard ID with no definition
	t.Run("materialise_unknown_standard_tracker", func(t *testing.T) {
		params := buildTrackerWorkerParams("s1", "_nonexistent_std", &dbo4trackus.TrackusSpaceDbo{}, true, &dbo4trackus.TrackerDbo{}, false)
		req := AddEntryRequest{
			TrackerRequest: dto4trackus.TrackerRequest{TrackerID: "_nonexistent_std"},
		}
		_, err := addTrackerPointTx(ctx, req, fixedIDInsertTx{}, params)
		if err == nil {
			t.Fatal("expected error when materialising unknown standard tracker")
		}
	})

	// 2. resolveCallerContactID fails (contactIDByUser returns error)
	t.Run("resolve_caller_contact_fails", func(t *testing.T) {
		trackerDbo := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy: []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			},
		}
		params := buildTrackerWorkerParams("s1", "t1", &dbo4trackus.TrackusSpaceDbo{}, true, trackerDbo, true)
		params.UserCtx = facade.NewUserContext("user1")
		req := AddEntryRequest{
			TrackerRequest: dto4trackus.TrackerRequest{TrackerID: "t1"},
			TrackByKind:    dbo4trackus.TrackByContact,
			TrackByID:      "user1",
		}
		tx := errGetAllTx{err: errors.New("tx error")}
		_, err := addTrackerPointTx(ctx, req, tx, params)
		if err == nil {
			t.Fatal("expected error when contactIDByUser fails")
		}
	})

	// 3. TrimEntriesToMaxCount fails (unparseable non-numeric entry IDs)
	t.Run("trim_entries_fails", func(t *testing.T) {
		entityRef := coretypes.EntityRef("space:s1")
		trackerDbo := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				TrackBy: []dbo4trackus.TrackBy{dbo4trackus.TrackBySpace},
			},
		}
		trackerDbo.ValueType = dbo4trackus.ValueTypeInt
		entries := make(map[string]dbo4trackus.TrackerPointBrief)
		for i := 0; i < maxNumberOfEntriesPerEntityInTracker; i++ {
			entries[fmt.Sprintf("not-num-%d", i)] = dbo4trackus.TrackerPointBrief{IntValue: i}
		}
		trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			string(entityRef): entries,
		}
		params := buildTrackerWorkerParams("s1", "t1", &dbo4trackus.TrackusSpaceDbo{}, true, trackerDbo, true)
		req := AddEntryRequest{
			TrackerRequest:    dto4trackus.TrackerRequest{TrackerID: "t1"},
			TrackByKind:       dbo4trackus.TrackBySpace,
			TrackByID:         "s1",
			TrackerPointBrief: dbo4trackus.TrackerPointBrief{IntValue: 5},
		}

		_, err := addTrackerPointTx(ctx, req, fixedIDInsertTx{}, params)
		if err == nil {
			t.Fatal("expected error when TrimEntriesToMaxCount fails")
		}
	})
}

func TestCreateTrackerTx_ModuleValidateFails(t *testing.T) {
	ctx := newTestUserCtx(context.Background(), "user1")
	badModuleDbo := &dbo4trackus.TrackusSpaceDbo{
		Trackers: map[string]*dbo4trackus.TrackerBrief{
			"existing_bad": {
				TrackerBase: dbo4trackus.TrackerBase{
					Emoji: "odd", // odd length emoji fails Validate()
				},
			},
		},
	}
	params := buildTrackusSpaceWorkerParams("s1", badModuleDbo, true)
	req := CreateTrackerRequest{
		TrackerBase: dbo4trackus.TrackerBase{
			Title:      "Running",
			TrackBy:    []dbo4trackus.TrackBy{dbo4trackus.TrackByContact},
			Categories: []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness},
		},
	}
	req.ValueType = dbo4trackus.ValueTypeInt
	tx := &fixedIDInsertTx{id: "new_t1"}
	_, err := createTrackerTx(ctx, req, tx, params)
	if err == nil {
		t.Fatal("expected error when SpaceModuleEntry.Data.Validate() fails")
	}
}

func TestReadMoodPulse_EdgeCases(t *testing.T) {
	ctx := context.Background()
	userCtx := newTestUserCtx(ctx, "user1")

	// GetMoodPulseAggregate: GetRecords error
	t.Run("aggregate_get_records_error", func(t *testing.T) {
		orig := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = orig }()
		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			tx := errGetMultiTx{err: errors.New("get records error")}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMoodPulseAggregateRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		_, err := GetMoodPulseAggregate(userCtx, req)
		if err == nil {
			t.Fatal("expected error when GetRecords fails in GetMoodPulseAggregate")
		}
	})

	// GetMoodPulseAggregate: tx.Get error (not record not found)
	t.Run("aggregate_tx_get_error", func(t *testing.T) {
		orig := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = orig }()
		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			params.UserCtx = facade.NewUserContext("user1")
			tx := readPulseWithStatusTx{trackerErr: errors.New("db get error"), readPulseTx: readPulseTx{userID: "user1"}}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMoodPulseAggregateRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		_, err := GetMoodPulseAggregate(userCtx, req)
		if err == nil {
			t.Fatal("expected error when tx.Get fails in GetMoodPulseAggregate")
		}
	})

	// GetMoodPulseAggregate: tx.Get record not found -> empty aggregate
	t.Run("aggregate_tx_get_not_found", func(t *testing.T) {
		orig := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = orig }()
		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			params.UserCtx = facade.NewUserContext("user1")
			tx := readPulseWithStatusTx{trackerErr: dalrecord.ErrRecordNotFound, readPulseTx: readPulseTx{userID: "user1"}}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMoodPulseAggregateRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		resp, err := GetMoodPulseAggregate(userCtx, req)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if resp.SubmitterCount != 0 {
			t.Errorf("expected 0 submitters, got %d", resp.SubmitterCount)
		}
	})

	// GetMyMoodPulse: GetRecords error
	t.Run("my_pulse_get_records_error", func(t *testing.T) {
		orig := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = orig }()
		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			tx := errGetMultiTx{err: errors.New("get records error")}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMyMoodPulseRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		_, err := GetMyMoodPulse(userCtx, req)
		if err == nil {
			t.Fatal("expected error when GetRecords fails in GetMyMoodPulse")
		}
	})

	// GetMyMoodPulse: contactIDByUser fails
	t.Run("my_pulse_contact_resolver_error", func(t *testing.T) {
		origWorker := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = origWorker }()
		origResolver := contactResolver
		defer func() { contactResolver = origResolver }()
		contactResolver = mockErrContactResolver{err: errors.New("resolver error")}

		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			params.UserCtx = facade.NewUserContext("user1")
			tx := readPulseTx{userID: "user1"}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMyMoodPulseRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		_, err := GetMyMoodPulse(userCtx, req)
		if err == nil {
			t.Fatal("expected error when contactIDByUser fails")
		}
	})

	// GetMyMoodPulse: contactID == "" (user is not a member of the space)
	t.Run("my_pulse_user_not_member", func(t *testing.T) {
		origWorker := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = origWorker }()
		origResolver := contactResolver
		defer func() { contactResolver = origResolver }()
		contactResolver = mockErrContactResolver{contactID: ""}

		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			params.UserCtx = facade.NewUserContext("user1")
			tx := readPulseTx{userID: "user1"}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMyMoodPulseRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		_, err := GetMyMoodPulse(userCtx, req)
		if err == nil {
			t.Fatal("expected error when user is not a member of the space")
		}
	})

	// GetMyMoodPulse: tx.Get not found
	t.Run("my_pulse_tracker_not_found", func(t *testing.T) {
		origWorker := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = origWorker }()
		origResolver := contactResolver
		defer func() { contactResolver = origResolver }()
		contactResolver = mockErrContactResolver{contactID: "c1"}

		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			params.UserCtx = facade.NewUserContext("user1")
			tx := readPulseWithStatusTx{trackerErr: dalrecord.ErrRecordNotFound, readPulseTx: readPulseTx{userID: "user1", contactID: "c1"}}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMyMoodPulseRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		resp, err := GetMyMoodPulse(userCtx, req)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if resp.Submitted {
			t.Errorf("expected submitted = false, got true")
		}
	})

	// GetMyMoodPulse: tx.Get fails with non-not-found
	t.Run("my_pulse_tracker_get_error", func(t *testing.T) {
		origWorker := runReadonlyTrackusSpaceWorker
		defer func() { runReadonlyTrackusSpaceWorker = origWorker }()
		origResolver := contactResolver
		defer func() { contactResolver = origResolver }()
		contactResolver = mockErrContactResolver{contactID: "c1"}

		runReadonlyTrackusSpaceWorker = func(ctx context.Context, _ facade.UserContext, req dto4spaceus.SpaceRequest, worker func(context.Context, dal.ReadTransaction, *dal4trackus.TrackusSpaceWorkerParams) error) error {
			params := buildTrackusSpaceWorkerParams(req.SpaceID, &dbo4trackus.TrackusSpaceDbo{}, false)
			params.UserCtx = facade.NewUserContext("user1")
			tx := readPulseWithStatusTx{trackerErr: errors.New("unexpected get error"), readPulseTx: readPulseTx{userID: "user1", contactID: "c1"}}
			return worker(ctx, tx, params)
		}
		req := dto4trackus.GetMyMoodPulseRequest{}
		req.SpaceID = "s1"
		req.RitualType = dbo4trackus.RitualTypeRetro
		req.SessionID = "sess1"
		_, err := GetMyMoodPulse(userCtx, req)
		if err == nil {
			t.Fatal("expected error when tx.Get fails in GetMyMoodPulse")
		}
	})
}

func TestRitualPulseConfig_EdgeCases(t *testing.T) {
	ctx := context.Background()
	userCtx := newTestUserCtx(ctx, "user1")

	// GetRitualPulseConfig: validation error
	if _, err := GetRitualPulseConfig(ctx, dto4trackus.GetRitualPulseConfigRequest{}); err == nil {
		t.Error("expected validation error on empty GetRitualPulseConfigRequest")
	}

	// GetRitualPulseConfig: GetTrackusSpace error
	errCtx := stubDBError(t)
	req := dto4trackus.GetRitualPulseConfigRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
	}
	if _, err := GetRitualPulseConfig(errCtx, req); err == nil {
		t.Error("expected error when GetTrackusSpace fails")
	}

	// SetRitualPulseMode: validation error
	if _, err := SetRitualPulseMode(userCtx, dto4trackus.SetRitualPulseModeRequest{}); err == nil {
		t.Error("expected validation error on empty SetRitualPulseModeRequest")
	}

	// SetRitualPulseMode: params.GetRecords error
	orig := runTrackusSpaceWorker
	defer func() { runTrackusSpaceWorker = orig }()
	runTrackusSpaceWorker = func(ctx facade.ContextWithUser, _ dto4spaceus.SpaceRequest, worker dal4trackus.TrackusModuleWorker) error {
		params := buildTrackusSpaceWorkerParams("s1", &dbo4trackus.TrackusSpaceDbo{}, false)
		tx := errGetMultiTx{err: errors.New("get records failure")}
		return worker(ctx, tx, params)
	}
	setReq := dto4trackus.SetRitualPulseModeRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
		RitualType:   dbo4trackus.RitualTypeStandup,
		Mode:         dbo4trackus.PulseModeOptional,
	}
	if _, err := SetRitualPulseMode(userCtx, setReq); err == nil {
		t.Error("expected error when GetRecords fails in SetRitualPulseMode")
	}
}

func TestSubmitMoodPulse_EdgeCases(t *testing.T) {
	ctx := context.Background()

	// 1. resolveCallerContactID: empty userID
	if _, err := resolveCallerContactID(ctx, nil, "s1", ""); err == nil {
		t.Error("expected unauthorized on empty userID")
	}

	// 2. resolveCallerContactID: resolver error
	tx := errGetAllTx{err: errors.New("resolver error")}
	if _, err := resolveCallerContactID(ctx, tx, "s1", "u1"); err == nil {
		t.Error("expected resolver error")
	}

	// 3. SubmitMoodPulse: runTrackerWorker error
	orig := runTrackerWorker
	defer func() { runTrackerWorker = orig }()
	runTrackerWorker = func(_ facade.ContextWithUser, _ dto4trackus.TrackerRequest, _ dal4trackus.TrackerWorker) error {
		return errors.New("worker error")
	}
	userCtx := newTestUserCtx(ctx, "user1")
	req := dto4trackus.SubmitMoodPulseRequest{
		MoodValue: 3,
	}
	req.SpaceRequest = dto4spaceus.SpaceRequest{SpaceID: "s1"}
	req.RitualType = dbo4trackus.RitualTypeRetro
	req.SessionID = "sess1"
	if _, err := SubmitMoodPulse(userCtx, req); err == nil {
		t.Error("expected error when runTrackerWorker fails in SubmitMoodPulse")
	}

	// 4. submitMoodPulseTx: params.GetRecords error
	params := buildTrackerWorkerParams("s1", const4trackus.MoodPulseRetroTrackerID, &dbo4trackus.TrackusSpaceDbo{}, false, &dbo4trackus.TrackerDbo{}, false)
	errTx := errGetMultiTx{err: errors.New("get records fail")}
	if _, err := submitMoodPulseTx(ctx, req, errTx, params); err == nil {
		t.Error("expected error when params.GetRecords fails in submitMoodPulseTx")
	}
}

type unshareTestTx struct {
	fixedIDInsertTx
	targetTrackerDbo *dbo4trackus.TrackerDbo
	updateErr        error
}

func (u unshareTestTx) GetMulti(_ context.Context, records []dalrecord.Record) error {
	for _, r := range records {
		r.SetError(nil)
		if d, ok := r.Data().(*dbo4trackus.TrackerDbo); ok && u.targetTrackerDbo != nil {
			*d = *u.targetTrackerDbo
		}
	}
	return nil
}

func (u unshareTestTx) Update(_ context.Context, _ *dalrecord.Key, _ []update.Update, _ ...dal.Precondition) error {
	return u.updateErr
}

type notFoundTx struct {
	fixedIDInsertTx
}

func (notFoundTx) GetMulti(_ context.Context, records []dalrecord.Record) error {
	for _, r := range records {
		if p := r.Key().Parent(); p != nil {
			if gp := p.Parent(); gp != nil && gp.ID == "srcspace" {
				r.SetError(dalrecord.ErrRecordNotFound)
				continue
			}
		}
		r.SetError(nil)
	}
	return nil
}

func TestUnshareTrackerTx_TargetTrackerEntriesBranches(t *testing.T) {
	ctx := context.Background()
	entityRef := coretypes.EntityRef("space:srcspace")
	sourceSpaceID := coretypes.SpaceID("srcspace")
	targetSpaceID := coretypes.SpaceID("tgtspace")
	entityRefWithSource := string(entityRef.AddSpaceID(sourceSpaceID))

	req := UnshareTrackerRequest{
		TrackerID:     "t1",
		SourceSpaceID: sourceSpaceID,
		TargetSpaceID: targetSpaceID,
		EntityRef:     entityRef,
	}

	// Case 1: loaded target tracker was already invalid: logs warning, err = nil
	t.Run("loaded_target_tracker_invalid", func(t *testing.T) {
		targetDbo := &dbo4trackus.TrackerDbo{
			TrackerBase: dbo4trackus.TrackerBase{
				Emoji: "odd", // invalid
			},
		}
		targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			entityRefWithSource: {"p1": {IntValue: 1}},
		}

		params := buildTrackerWorkerParams(sourceSpaceID, "t1", &dbo4trackus.TrackusSpaceDbo{}, true, makeValidTrackerDbo(), true)
		tx := unshareTestTx{targetTrackerDbo: targetDbo}
		err := unshareTrackerTx(ctx, tx, req, params)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})

	// Case 2: tx.Update fails
	t.Run("tx_update_fails", func(t *testing.T) {
		targetDbo := makeValidTrackerDbo()
		targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			entityRefWithSource: {"p1": {IntValue: 1}},
		}

		params := buildTrackerWorkerParams(sourceSpaceID, "t1", &dbo4trackus.TrackusSpaceDbo{}, true, makeValidTrackerDbo(), true)
		tx := unshareTestTx{targetTrackerDbo: targetDbo, updateErr: errors.New("update error")}
		err := unshareTrackerTx(ctx, tx, req, params)
		if err == nil {
			t.Fatal("expected error when tx.Update fails in unshareTrackerTx")
		}
	})
}

func TestDelayedUpdateSubscribedTracker_EdgeCases(t *testing.T) {
	ctx := context.Background()

	// 1. source does not exist, target exists -> calls cleanupTargetTracker
	t.Run("source_not_exists_target_exists", func(t *testing.T) {
		targetDbo := makeValidTrackerDbo()
		targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": {"p1": {IntValue: 1}},
		}
		params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)
		args := updateSubscribedTrackerArgs{
			SourceSpaceID: "srcspace",
			TargetSpaceID: "tgtspace",
			TrackerID:     "t1",
			EntityRef:     "contact:c1",
		}
		orig := newTrackerEntryForSync
		defer func() { newTrackerEntryForSync = orig }()
		newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
			entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
			entry.Record.SetError(dalrecord.ErrRecordNotFound)
			return entry
		}
		err := delayedUpdateSubscribedTrackerTx(ctx, notFoundTx{}, params, args)
		if err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
		if targetDbo.Entries != nil {
			t.Errorf("expected entries to be nil after cleanup, got %+v", targetDbo.Entries)
		}
	})

	// 2. addNewerEntriesFromSourceToTargetTracker: TrimEntriesToMaxCount fails
	t.Run("trim_entries_fails_in_add_newer", func(t *testing.T) {
		targetDbo := makeValidTrackerDbo()
		entries := make(map[string]dbo4trackus.TrackerPointBrief)
		for i := 0; i < maxNumberOfEntriesPerEntityInTracker; i++ {
			entries[fmt.Sprintf("not-num-%d", i)] = dbo4trackus.TrackerPointBrief{IntValue: i}
		}
		targetDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
			"contact:c1": entries,
		}
		params := buildSpaceItemWorkerParams("tgtspace", targetDbo, true)
		args := updateSubscribedTrackerArgs{
			SourceSpaceID: "srcspace",
			TargetSpaceID: "tgtspace",
			TrackerID:     "t1",
			EntityRef:     "contact:c1",
		}
		orig := newTrackerEntryForSync
		defer func() { newTrackerEntryForSync = orig }()
		newTrackerEntryForSync = func(spaceID coretypes.SpaceID, trackerID string) dal4trackus.TrackerEntry {
			entry := dal4trackus.NewTrackerEntry(spaceID, trackerID)
			entry.Data = makeValidTrackerDbo()
			entry.Data.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
				"contact:c1": {"new1": {IntValue: 10, TimeStamp: time.Now()}},
			}
			entry.Record.SetError(nil)
			return entry
		}

		tx := sourceTrackerWithEntriesTx{
			sourceSpaceID: "srcspace",
			entries: map[string]map[string]dbo4trackus.TrackerPointBrief{
				"contact:c1": {"new1": {IntValue: 10, TimeStamp: time.Now()}},
			},
		}
		err := delayedUpdateSubscribedTrackerTx(ctx, tx, params, args)
		if err == nil {
			t.Fatal("expected error when TrimEntriesToMaxCount fails in addNewerEntriesFromSourceToTargetTracker")
		}
	})

	// 3. delayedUpdateSubscribedTracker: runSpaceItemWorker seam
	t.Run("delayed_update_subscribed_tracker_success", func(t *testing.T) {
		orig := runSpaceItemWorker
		defer func() { runSpaceItemWorker = orig }()
		runSpaceItemWorker = func(ctx facade.ContextWithUser, _ dto4spaceus.SpaceItemRequest, _ coretypes.ExtID, _ *dbo4trackus.TrackusSpaceDbo, _ string, _ *dbo4trackus.TrackerDbo, worker func(facade.ContextWithUser, dal.ReadwriteTransaction, *dal4spaceus.SpaceItemWorkerParams[*dbo4trackus.TrackusSpaceDbo, *dbo4trackus.TrackerDbo]) error) error {
			params := buildSpaceItemWorkerParams("tgtspace", makeValidTrackerDbo(), true)
			return worker(ctx, fixedIDInsertTx{}, params)
		}
		args := updateSubscribedTrackerArgs{
			UserID:        "u1",
			SourceSpaceID: "srcspace",
			TargetSpaceID: "tgtspace",
			TrackerID:     "t1",
			EntityRef:     "contact:c1",
		}
		if err := delayedUpdateSubscribedTracker(ctx, args); err != nil {
			t.Fatalf("unexpected error: %v", err)
		}
	})
}

func TestUnshareTrackerTx_ValidateFailsAfterDelete(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.Entries = map[string]map[string]dbo4trackus.TrackerPointBrief{
		"contact:c1@sourcespace": {"p1": {IntValue: 1}},
	}
	params := buildTrackerWorkerParams("tgtspace", "t1", &dbo4trackus.TrackusSpaceDbo{}, true, trackerDbo, true)

	orig := validateTrackerDbo
	defer func() { validateTrackerDbo = orig }()
	callCount := 0
	validateTrackerDbo = func(tr *dbo4trackus.TrackerDbo) error {
		callCount++
		if callCount > 1 {
			return errors.New("post-delete validation error")
		}
		return nil
	}

	req := UnshareTrackerRequest{
		SourceSpaceID: "sourcespace",
		TargetSpaceID: "tgtspace",
		TrackerID:     "t1",
		EntityRef:     coretypes.NewEntityRef("contact", "c1"),
	}
	err := unshareTrackerTx(ctx, unshareTestTx{targetTrackerDbo: trackerDbo}, req, params)
	if err == nil {
		t.Fatal("expected error when validateTrackerDbo fails after delete")
	}
}

func TestSubmitMoodPulse_WorkerSuccess(t *testing.T) {
	ctx := context.Background()
	userCtx := newTestUserCtx(ctx, "user1")

	orig := runTrackerWorker
	defer func() { runTrackerWorker = orig }()
	runTrackerWorker = func(ctx facade.ContextWithUser, req dto4trackus.TrackerRequest, worker dal4trackus.TrackerWorker) error {
		spaceDbo := &dbo4trackus.TrackusSpaceDbo{
			RitualPulse: &dbo4trackus.RitualPulseConfig{
				Modes: map[dbo4trackus.RitualType]dbo4trackus.PulseMode{
					dbo4trackus.RitualTypeRetro: dbo4trackus.PulseModeRequired,
				},
			},
		}
		trackerDbo := makeValidTrackerDbo()
		params := buildTrackerWorkerParams("s1", req.TrackerID, spaceDbo, true, trackerDbo, true)
		params.Space.Data.UserIDs = []string{"user1"}
		params.UserCtx = facade.NewUserContext("user1")
		return worker(ctx, fixedIDInsertTx{}, params)
	}

	origResolver := contactResolver
	defer func() { contactResolver = origResolver }()
	contactResolver = mockErrContactResolver{contactID: "c1"}

	var req dto4trackus.SubmitMoodPulseRequest
	req.SpaceID = "s1"
	req.RitualType = dbo4trackus.RitualTypeRetro
	req.SessionID = "session1"
	req.MoodValue = 3

	resp, err := SubmitMoodPulse(userCtx, req)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if resp.MoodValue != 3 {
		t.Errorf("expected mood value 3, got %d", resp.MoodValue)
	}
}

func TestGetRitualPulseConfig_NotFoundHandled(t *testing.T) {
	ctx := context.Background()
	db := sneatcoretesting.NewInMemoryTestDB()
	testContext := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})
	req := dto4trackus.GetRitualPulseConfigRequest{
		SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
	}
	resp, err := GetRitualPulseConfig(testContext, req)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(resp.Modes) == 0 {
		t.Error("expected default modes to be returned")
	}
}

func TestAddTrackerEntryTx_StandardTrackerMaterialiseError(t *testing.T) {
	ctx := context.Background()
	trackerDbo := &dbo4trackus.TrackerDbo{}
	params := buildTrackerWorkerParams("s1", const4trackus.TestIntTrackerID, &dbo4trackus.TrackusSpaceDbo{}, true, trackerDbo, false)
	req := AddEntryRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			TrackerID:    const4trackus.TestIntTrackerID,
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
		},
		TrackerPointBrief: dbo4trackus.TrackerPointBrief{IntValue: 42},
	}
	_, err := addTrackerPointTx(ctx, req, fixedIDInsertTx{}, params)
	if err == nil {
		t.Fatal("expected error when MaterialiseTracker fails for standard tracker with nil brief")
	}
}

func TestAddTrackerEntryTx_ContactIDByUserError(t *testing.T) {
	ctx := context.Background()
	trackerDbo := makeValidTrackerDbo()
	trackerDbo.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
	params := buildTrackerWorkerParams("s1", "t1", &dbo4trackus.TrackusSpaceDbo{}, true, trackerDbo, true)
	params.Space.Data.UserIDs = []string{"user1"}
	params.UserCtx = facade.NewUserContext("user1")

	origResolver := contactResolver
	defer func() { contactResolver = origResolver }()
	contactResolver = mockErrContactResolver{err: errors.New("resolver failure")}

	req := AddEntryRequest{
		TrackerRequest: dto4trackus.TrackerRequest{
			TrackerID:    "t1",
			SpaceRequest: dto4spaceus.SpaceRequest{SpaceID: "s1"},
		},
		TrackByKind:       dbo4trackus.TrackByContact,
		TrackByID:         "",
		TrackerPointBrief: dbo4trackus.TrackerPointBrief{IntValue: 42},
	}
	_, err := addTrackerPointTx(ctx, req, unshareTestTx{}, params)
	if err == nil {
		t.Fatal("expected error when contactIDByUser fails in addTrackerPointTx")
	}
}
