package bot4trackus

import (
	"context"
	"errors"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/dal-go/record"
	"github.com/sneat-co/sneat-core-modules/invitus/dbo4invitus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
	"github.com/strongo/strongoapp/with"
)

type mockContactResolver struct {
	briefs map[string]facade4trackus.ContactBrief
	err    error
}

func (m mockContactResolver) ContactIDByUser(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, _ string) (string, error) {
	return "", m.err
}

func (m mockContactResolver) HasContact(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, _ string) (bool, error) {
	return false, m.err
}

func (m mockContactResolver) ContactBriefs(_ context.Context, _ dal.ReadSession, _ coretypes.SpaceID) (map[string]facade4trackus.ContactBrief, error) {
	return m.briefs, m.err
}

type mockDB struct {
	dal.DB
	get                     func(ctx context.Context, r record.Record) error
	getMulti                func(ctx context.Context, records []record.Record) error
	runReadwriteTransaction func(ctx context.Context, f dal.RWTxWorker, options ...dal.TransactionOption) error
}

func (m mockDB) Get(ctx context.Context, r record.Record) error {
	if m.get != nil {
		return m.get(ctx, r)
	}
	return m.DB.Get(ctx, r)
}

func (m mockDB) GetMulti(ctx context.Context, records []record.Record) error {
	if m.getMulti != nil {
		return m.getMulti(ctx, records)
	}
	return m.DB.GetMulti(ctx, records)
}

func (m mockDB) RunReadwriteTransaction(ctx context.Context, f dal.RWTxWorker, options ...dal.TransactionOption) error {
	if m.runReadwriteTransaction != nil {
		return m.runReadwriteTransaction(ctx, f, options...)
	}
	return m.DB.RunReadwriteTransaction(ctx, f, options...)
}

type mockTx struct {
	dal.ReadwriteTransaction
	insertErr error
}

func (m mockTx) Insert(ctx context.Context, r record.Record, opts ...dal.InsertOption) error {
	if m.insertErr != nil {
		return m.insertErr
	}
	return m.ReadwriteTransaction.Insert(ctx, r, opts...)
}

func seedTestSpace(ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, userID string) error {
	space := dbo4spaceus.NewSpaceEntry(spaceID)
	now := time.Now()
	space.Data.Version = 1
	space.Data.SpaceBrief = dbo4spaceus.SpaceBrief{
		Type:   coretypes.SpaceTypeGroup,
		Status: dbmodels.StatusActive,
		Title:  "Test Space",
	}
	space.Data.CreatedFields = with.CreatedFields{
		CreatedAtField: with.CreatedAtField{CreatedAt: now},
		CreatedByField: with.CreatedByField{CreatedBy: userID},
	}
	space.Data.IncreaseVersion(now, userID)
	space.Data.UserIDs = []string{userID}
	return db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, space.Record)
	})
}

func seedTestTracker(ctx context.Context, db dal.DB, spaceID coretypes.SpaceID, trackerID string) error {
	tracker := NewTrackerEntry(spaceID, trackerID)
	tracker.Data.Title = "Test Tracker"
	tracker.Data.Status = dbo4trackus.TrackerStatusActive
	tracker.Data.TrackBy = []dbo4trackus.TrackBy{dbo4trackus.TrackByContact}
	tracker.Data.Categories = []dbo4trackus.TrackerCategory{dbo4trackus.TrackerCategoryFitness}
	tracker.Data.ValueType = dbo4trackus.ValueTypeInt
	tracker.Data.NumberKind = dbo4trackus.NumberKindSummable
	return db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, tracker.Record)
	})
}

func validTestInviteDbo(spaceID coretypes.SpaceID, fromUserID string) dbo4invitus.InviteDbo {
	var invite dbo4invitus.InviteDbo
	invite.SpaceID = spaceID
	invite.Space = &dbo4invitus.InviteSpace{Type: coretypes.SpaceTypeGroup, Title: "Group"}
	invite.Type = dbo4invitus.InviteTypeMass
	invite.Channel = "link"
	invite.From.UserID = fromUserID
	invite.FromUserID = fromUserID
	invite.Status = dbo4invitus.InviteStatusPending
	invite.Roles = []string{"member"}
	invite.Pin = "1234"
	invite.Created = dbmodels.CreatedInfo{
		Client: dbmodels.RemoteClientInfo{
			HostOrApp:  "test",
			RemoteAddr: "127.0.0.1",
		},
	}
	return invite
}

func TestService_GetInvite(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.GetInvite(errCtx, "inv1"); err == nil {
		t.Fatal("expected error when GetSneatDB fails in GetInvite")
	}

	// 2. Success and not found
	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	// Not found
	entry, err := svc.GetInvite(testCtx, "inv1")
	if !svc.IsNotFound(err) {
		t.Fatalf("expected not found error, got %v", err)
	}

	// Insert invite and find it
	invite := NewInviteEntry("inv1")
	*invite.Data = validTestInviteDbo("s1", "u1")
	if err := db.RunReadwriteTransaction(testCtx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, invite.Record)
	}); err != nil {
		t.Fatalf("failed to insert invite: %v", err)
	}

	entry, err = svc.GetInvite(testCtx, "inv1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if entry.ID != "inv1" || entry.Data.SpaceID != "s1" {
		t.Errorf("unexpected invite returned: %+v", entry)
	}
}

func TestService_GetInviteTrackerView(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	invite := NewInviteEntry("inv1")
	*invite.Data = validTestInviteDbo("s1", "u1")
	invite.Data.TargetType = "tracker"
	invite.Data.TargetIDs = []string{"t1"}
	if _, _, err := svc.GetInviteTrackerView(errCtx, invite); err == nil {
		t.Fatal("expected DB error in GetInviteTrackerView")
	}

	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	// 2. Tracker not found
	if err := seedTestSpace(testCtx, db, "s1", "u1"); err != nil {
		t.Fatal(err)
	}
	_, _, err := svc.GetInviteTrackerView(testCtx, invite)
	if !errors.Is(err, ErrTrackerNotFound) {
		t.Fatalf("expected ErrTrackerNotFound, got %v", err)
	}

	// 3. Space not found (tracker exists)
	inviteNoSpace := NewInviteEntry("inv2")
	*inviteNoSpace.Data = validTestInviteDbo("nospace", "u1")
	inviteNoSpace.Data.TargetType = "tracker"
	inviteNoSpace.Data.TargetIDs = []string{"t1"}
	if err := seedTestTracker(testCtx, db, "nospace", "t1"); err != nil {
		t.Fatal(err)
	}
	_, _, err = svc.GetInviteTrackerView(testCtx, inviteNoSpace)
	if !errors.Is(err, ErrSpaceNotFound) {
		t.Fatalf("expected ErrSpaceNotFound, got %v", err)
	}

	// 4. Success (both space and tracker exist)
	if err := seedTestTracker(testCtx, db, "s1", "t1"); err != nil {
		t.Fatal(err)
	}
	space, tracker, err := svc.GetInviteTrackerView(testCtx, invite)
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !space.Record.Exists() || !tracker.Record.Exists() {
		t.Fatal("expected both space and tracker to exist")
	}
}

func TestService_GetSpace(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.GetSpace(errCtx, "s1"); err == nil {
		t.Fatal("expected DB error in GetSpace")
	}

	// 2. Success
	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})
	if err := seedTestSpace(testCtx, db, "s1", "u1"); err != nil {
		t.Fatal(err)
	}
	space, err := svc.GetSpace(testCtx, "s1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !space.Record.Exists() {
		t.Fatal("expected space to exist")
	}
}

func TestService_GetTrackers(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.GetTrackers(errCtx, "s1", []string{"t1"}); err == nil {
		t.Fatal("expected DB error in GetTrackers")
	}

	// 2. Success with filtering
	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})
	if err := seedTestTracker(testCtx, db, "s1", "t1"); err != nil {
		t.Fatal(err)
	}
	trackers, err := svc.GetTrackers(testCtx, "s1", []string{"t1", "missing"})
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(trackers) != 1 || trackers[0].ID != "t1" {
		t.Fatalf("expected only t1 returned, got %v", trackers)
	}

	// 3. GetMulti error
	mockMultiDB := mockDB{
		DB: db,
		getMulti: func(_ context.Context, _ []record.Record) error {
			return errors.New("getmulti error")
		},
	}
	mockMultiCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return mockMultiDB, nil
	})
	if _, err := svc.GetTrackers(mockMultiCtx, "s1", []string{"t1"}); err == nil {
		t.Fatal("expected error from GetMulti in GetTrackers")
	}
}

func TestService_GetContacts(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.GetContacts(errCtx, "s1"); err == nil {
		t.Fatal("expected DB error in GetContacts")
	}

	// 2. Resolver error
	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})
	facade4trackus.ConfigureContactResolver(mockContactResolver{err: errors.New("resolver error")})
	if _, err := svc.GetContacts(testCtx, "s1"); err == nil {
		t.Fatal("expected resolver error in GetContacts")
	}

	// 3. Success
	facade4trackus.ConfigureContactResolver(mockContactResolver{
		briefs: map[string]facade4trackus.ContactBrief{
			"c1": {UserID: "u1", Title: "Chief"},
		},
	})
	contacts, err := svc.GetContacts(testCtx, "s1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if len(contacts.Data.Contacts) != 1 || contacts.Data.Contacts["c1"].Title != "Chief" {
		t.Errorf("unexpected contacts: %+v", contacts.Data.Contacts)
	}
}

func TestService_GetTrackerView_And_GetPublishView(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	// GetTrackerView: GetTracker error (DB error or tracker not found)
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, _, err := svc.GetTrackerView(errCtx, "s1", "t1"); err == nil {
		t.Fatal("expected error in GetTrackerView")
	}

	// GetPublishView: GetSpace error
	if _, _, _, err := svc.GetPublishView(errCtx, "s1", "t1"); err == nil {
		t.Fatal("expected error from GetPublishView when GetSpace fails")
	}

	// Seed space, contacts, and tracker
	if err := seedTestSpace(testCtx, db, "s1", "u1"); err != nil {
		t.Fatal(err)
	}
	if err := seedTestTracker(testCtx, db, "s1", "t1"); err != nil {
		t.Fatal(err)
	}
	facade4trackus.ConfigureContactResolver(mockContactResolver{
		briefs: map[string]facade4trackus.ContactBrief{
			"c1": {UserID: "u1", Title: "User 1"},
		},
	})

	// GetTrackerView success
	tracker, contacts, err := svc.GetTrackerView(testCtx, "s1", "t1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if tracker.ID != "t1" || len(contacts.Data.Contacts) != 1 {
		t.Errorf("unexpected tracker view: %+v, %+v", tracker, contacts)
	}

	// GetPublishView: space not found
	if _, _, _, err := svc.GetPublishView(testCtx, "missing_space", "t1"); !svc.IsNotFound(err) {
		t.Fatalf("expected not found error, got %v", err)
	}

	// GetPublishView: tracker not found
	if _, _, _, err := svc.GetPublishView(testCtx, "s1", "missing_tracker"); !svc.IsNotFound(err) {
		t.Fatalf("expected not found error, got %v", err)
	}

	// GetPublishView success
	space, tracker, contacts, err := svc.GetPublishView(testCtx, "s1", "t1")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	if !space.Record.Exists() || !tracker.Record.Exists() || contacts.Data == nil {
		t.Errorf("unexpected publish view results: space=%v tracker=%v", space.Record.Exists(), tracker.Record.Exists())
	}

	// GetPublishView: err == nil && !space.Record.Exists()
	mockSpaceDB := mockDB{
		DB: db,
		get: func(_ context.Context, r record.Record) error {
			r.SetError(record.ErrRecordNotFound)
			return nil
		},
	}
	mockSpaceCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return mockSpaceDB, nil
	})
	if _, _, _, err := svc.GetPublishView(mockSpaceCtx, "s1", "t1"); !errors.Is(err, ErrSpaceNotFound) {
		t.Fatalf("expected ErrSpaceNotFound, got %v", err)
	}

	// GetPublishView: err == nil && !tracker.Record.Exists()
	mockTrackerDB := mockDB{
		DB: db,
		get: func(ctx context.Context, r record.Record) error {
			if r.Key().Collection() != dbo4spaceus.SpacesCollection {
				r.SetError(record.ErrRecordNotFound)
				return nil
			}
			return db.Get(ctx, r)
		},
	}
	mockTrackerCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return mockTrackerDB, nil
	})
	if _, _, _, err := svc.GetPublishView(mockTrackerCtx, "s1", "t1"); !errors.Is(err, ErrTrackerNotFound) {
		t.Fatalf("expected ErrTrackerNotFound, got %v", err)
	}
}

func TestService_FacadeForwarding(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// GetTrackusSpace
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.GetTrackusSpace(errCtx, "s1"); err == nil {
		t.Fatal("expected error in GetTrackusSpace")
	}

	// GetTracker
	if _, err := svc.GetTracker(errCtx, "s1", "t1"); err == nil {
		t.Fatal("expected error in GetTracker")
	}

	// AddTracker forwarding
	if _, err := svc.AddTracker(errCtx, "u1", AddTrackerRequest{}); err == nil {
		t.Fatal("expected error in AddTracker")
	}

	// AddTrackerPoint forwarding
	if _, err := svc.AddTrackerPoint(errCtx, "u1", AddEntryRequest{}); err == nil {
		t.Fatal("expected error in AddTrackerPoint")
	}

	// ShareTracker forwarding
	var reqShare ShareTrackerRequest
	reqShare.SpaceID = "s1"
	reqShare.TrackerID = "t1"
	reqShare.EntityRef = "c1"
	reqShare.TargetSpaceID = "s2"
	if _, err := svc.ShareTracker(errCtx, "u1", reqShare); err == nil {
		t.Fatal("expected error in ShareTracker")
	}

	// UnshareTracker forwarding
	var reqUnshare UnshareTrackerRequest
	reqUnshare.SourceSpaceID = "s1"
	reqUnshare.TrackerID = "t1"
	if err := svc.UnshareTracker(errCtx, "u1", reqUnshare); err == nil {
		t.Fatal("expected error in UnshareTracker")
	}
}

func TestService_SetInviteStatus(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.SetInviteStatus(errCtx, "inv1", "", dbo4invitus.InviteStatusSent); err == nil {
		t.Fatal("expected DB error in SetInviteStatus")
	}

	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})

	// 2. tx.Get record not found
	if _, err := svc.SetInviteStatus(testCtx, "missing", "", dbo4invitus.InviteStatusSent); err == nil {
		t.Fatal("expected not found error in SetInviteStatus")
	}

	// Seed invite
	invite := NewInviteEntry("inv1")
	*invite.Data = validTestInviteDbo("s1", "u1")
	if err := db.RunReadwriteTransaction(testCtx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, invite.Record)
	}); err != nil {
		t.Fatal(err)
	}

	// 3. Current status mismatch
	if _, err := svc.SetInviteStatus(testCtx, "inv1", dbo4invitus.InviteStatusSent, dbo4invitus.InviteStatusSending); err == nil {
		t.Fatal("expected error on current status mismatch")
	}

	// 4. Same status no-op
	entry, err := svc.SetInviteStatus(testCtx, "inv1", dbo4invitus.InviteStatusPending, dbo4invitus.InviteStatusPending)
	if err != nil {
		t.Fatalf("unexpected error on same status: %v", err)
	}
	if entry.Data.Status != dbo4invitus.InviteStatusPending {
		t.Errorf("expected pending, got %v", entry.Data.Status)
	}

	// 5. Invalid transition to Sent from non-pending/sending
	invite.Data.Status = dbo4invitus.InviteStatusAccepted
	if err := db.RunReadwriteTransaction(testCtx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Set(ctx, invite.Record)
	}); err != nil {
		t.Fatal(err)
	}
	if _, err := svc.SetInviteStatus(testCtx, "inv1", "", dbo4invitus.InviteStatusSent); err == nil {
		t.Fatal("expected error on invalid transition to sent")
	}

	// 6. Invite validation error (invalid new status)
	if _, err := svc.SetInviteStatus(testCtx, "inv1", "", dbo4invitus.InviteStatus("invalid_status")); err == nil {
		t.Fatal("expected validation error in SetInviteStatus")
	}

	// 7. Successful update
	*invite.Data = validTestInviteDbo("s1", "u1")
	if err := db.RunReadwriteTransaction(testCtx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Set(ctx, invite.Record)
	}); err != nil {
		t.Fatal(err)
	}
	entry, err = svc.SetInviteStatus(testCtx, "inv1", dbo4invitus.InviteStatusPending, dbo4invitus.InviteStatusSent)
	if err != nil {
		t.Fatalf("unexpected error in SetInviteStatus: %v", err)
	}
	if entry.Data.Status != dbo4invitus.InviteStatusSent {
		t.Errorf("expected status sent, got %v", entry.Data.Status)
	}
}

func TestService_CreateMassInvite(t *testing.T) {
	ctx := context.Background()
	svc := NewService()

	// 1. Missing user ID
	if _, err := svc.CreateMassInvite(ctx, "", CreateMassInviteRequest{}); err == nil {
		t.Fatal("expected error for empty userID in CreateMassInvite")
	}

	// 2. Validation error
	if _, err := svc.CreateMassInvite(ctx, "u1", CreateMassInviteRequest{}); err == nil {
		t.Fatal("expected validation error in CreateMassInvite")
	}

	validReq := CreateMassInviteRequest{Invite: validTestInviteDbo("s1", "u1")}

	// 3. DB error
	errCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return nil, errors.New("db error")
	})
	if _, err := svc.CreateMassInvite(errCtx, "u1", validReq); err == nil {
		t.Fatal("expected DB error in CreateMassInvite")
	}

	// 4. Success
	db := sneatcoretesting.NewInMemoryTestDB()
	testCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return db, nil
	})
	resp, err := svc.CreateMassInvite(testCtx, "u1", validReq)
	if err != nil {
		t.Fatalf("unexpected error in CreateMassInvite: %v", err)
	}
	if resp.Invite.ID == "" || resp.Invite.Data.SpaceID != "s1" {
		t.Errorf("unexpected mass invite response: %+v", resp.Invite)
	}

	// 5. Tx Insert error
	mockInsertDB := mockDB{
		DB: db,
		runReadwriteTransaction: func(ctx context.Context, f dal.RWTxWorker, options ...dal.TransactionOption) error {
			return db.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
				return f(ctx, mockTx{ReadwriteTransaction: tx, insertErr: errors.New("insert error")})
			}, options...)
		},
	}
	mockInsertCtx := facade.WithSneatDBProvider(ctx, func(_ context.Context) (dal.DB, error) {
		return mockInsertDB, nil
	})
	if _, err := svc.CreateMassInvite(mockInsertCtx, "u1", validReq); err == nil {
		t.Fatal("expected insert error in CreateMassInvite")
	}
}
