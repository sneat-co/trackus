package actions4trackus_test

import (
	"context"
	"testing"
	"time"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
	"github.com/sneat-co/sneat-go-core/sneatcoretesting"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

// memberContactResolver stands in for the Contactus-backed resolver a host
// binds: every user has a contact. Trackus must not import a sibling backend,
// so each host tests the real binding where it composes it; sneat-cli does.
type memberContactResolver struct{}

func (memberContactResolver) ContactIDByUser(_ context.Context, _ dal.ReadTransaction, _ coretypes.SpaceID, userID string) (string, error) {
	return "contact-" + userID, nil
}

func (memberContactResolver) HasContact(context.Context, dal.ReadTransaction, coretypes.SpaceID, string) (bool, error) {
	return true, nil
}

func (memberContactResolver) ContactBriefs(context.Context, dal.ReadSession, coretypes.SpaceID) (map[string]facade4trackus.ContactBrief, error) {
	return nil, nil
}

func init() {
	facade4trackus.ConfigureContactResolver(memberContactResolver{})
}

// setupSpace creates a fresh context-scoped in-memory DB holding one active
// family space with a single member.
func setupSpace(t *testing.T, spaceID coretypes.SpaceID, userID string) context.Context {
	t.Helper()
	db := sneatcoretesting.NewMemoryDB()
	now := time.Now()
	space := dbo4spaceus.NewSpaceEntry(spaceID)
	space.Data.Type = coretypes.SpaceTypeFamily
	space.Data.Title = "Trackus conversation tests"
	space.Data.Status = dbmodels.StatusActive
	space.Data.CreatedAt = now
	space.Data.CreatedBy = userID
	space.Data.IncreaseVersion(now, userID)
	space.Data.UserIDs = []string{userID}
	if err := db.RunReadwriteTransaction(context.Background(), func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		return tx.Insert(ctx, space.Record)
	}); err != nil {
		t.Fatalf("failed to seed space: %v", err)
	}
	return facade.WithSneatDB(context.Background(), db)
}
