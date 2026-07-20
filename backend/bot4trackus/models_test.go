package bot4trackus

import "testing"

func TestInviteEntriesUseStableInviteCollection(t *testing.T) {
	invite := NewInviteEntry("invite1")
	if invite.ID != "invite1" || invite.Key.String() != "invites/invite1" {
		t.Fatalf("unexpected invite key: id=%q key=%q", invite.ID, invite.Key)
	}
}

func TestCreateMassInviteRequestValidatesPayload(t *testing.T) {
	if err := (CreateMassInviteRequest{}).Validate(); err == nil {
		t.Fatal("expected an empty invite payload to be rejected")
	}
}
