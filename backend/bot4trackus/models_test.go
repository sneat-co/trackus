package bot4trackus

import (
	"testing"

	"github.com/sneat-co/sneat-core-modules/invitus/dbo4invitus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/models/dbmodels"
)

func TestInviteEntriesUseStableInviteCollection(t *testing.T) {
	invite := NewInviteEntry("invite1")
	if invite.ID != "invite1" || invite.Key.String() != "invites/invite1" {
		t.Fatalf("unexpected invite key: id=%q key=%q", invite.ID, invite.Key)
	}

	mass := newMassInviteEntry(&dbo4invitus.InviteDbo{
		SpaceID: "s1",
	})
	if mass.Key == nil || mass.Key.Collection() != "invites" {
		t.Fatalf("unexpected mass invite key: %v", mass.Key)
	}
}

func TestCreateMassInviteRequestValidatesPayload(t *testing.T) {
	if err := (CreateMassInviteRequest{}).Validate(); err == nil {
		t.Fatal("expected an empty invite payload to be rejected")
	}

	var validInvite dbo4invitus.InviteDbo
	validInvite.SpaceID = "s1"
	validInvite.Space = &dbo4invitus.InviteSpace{Type: coretypes.SpaceTypeGroup, Title: "Group Space"}
	validInvite.Type = dbo4invitus.InviteTypeMass
	validInvite.Channel = "link"
	validInvite.From.UserID = "u1"
	validInvite.FromUserID = "u1"
	validInvite.Status = dbo4invitus.InviteStatusPending
	validInvite.Roles = []string{"member"}
	validInvite.Pin = "1234"
	validInvite.Created = dbmodels.CreatedInfo{
		Client: dbmodels.RemoteClientInfo{
			HostOrApp:  "test",
			RemoteAddr: "127.0.0.1",
		},
	}
	validReq := CreateMassInviteRequest{Invite: validInvite}
	if err := validReq.Validate(); err != nil {
		t.Fatalf("unexpected validation error: %v", err)
	}
}

func TestContactBrief_GetTitle(t *testing.T) {
	var nilBrief *ContactBrief
	if title := nilBrief.GetTitle(); title != "" {
		t.Errorf("expected empty string for nil brief, got %q", title)
	}

	withTitle := &ContactBrief{Title: "Chief"}
	if title := withTitle.GetTitle(); title != "Chief" {
		t.Errorf("expected %q, got %q", "Chief", title)
	}

	withoutTitle := &ContactBrief{FirstName: "John", LastName: "Doe"}
	if title := withoutTitle.GetTitle(); title != "JohnDoe" {
		t.Errorf("expected %q, got %q", "JohnDoe", title)
	}
}

func TestContactusSpaceDbo(t *testing.T) {
	dbo := &ContactusSpaceDbo{}
	if err := dbo.Validate(); err != nil {
		t.Fatalf("unexpected error from Validate: %v", err)
	}

	// Add to nil map
	dbo.AddContact("c1", &ContactBrief{UserID: "u1", Title: "User 1"})
	// Add to initialized map
	dbo.AddContact("c2", &ContactBrief{UserID: "u2", FirstName: "Alice", LastName: "Smith"})

	// GetContactBriefByUserID
	id, brief := dbo.GetContactBriefByUserID("u1")
	if id != "c1" || brief == nil || brief.Title != "User 1" {
		t.Errorf("expected c1 for u1, got id=%q brief=%+v", id, brief)
	}
	id, brief = dbo.GetContactBriefByUserID("unknown")
	if id != "" || brief != nil {
		t.Errorf("expected not found for unknown user, got id=%q brief=%+v", id, brief)
	}

	// GetContactBriefByContactID
	if b := dbo.GetContactBriefByContactID("c2"); b == nil || b.FirstName != "Alice" {
		t.Errorf("expected c2 brief, got %+v", b)
	}

	// SortedContactIDs
	ids := SortedContactIDs(dbo.Contacts)
	if len(ids) != 2 || ids[0] != "c1" || ids[1] != "c2" {
		t.Errorf("unexpected sorted contact IDs: %v", ids)
	}
}

func TestNewContactusSpaceEntry(t *testing.T) {
	entry := NewContactusSpaceEntry("space1")
	if entry.ID != "contactus" {
		t.Errorf("expected extension ID contactus, got %q", entry.ID)
	}
	if entry.Data == nil {
		t.Error("expected non-nil data")
	}
}
