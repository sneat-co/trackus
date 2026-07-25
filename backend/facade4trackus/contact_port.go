// Copyright 2026 Sneat
package facade4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
)

// ContactResolver is Trackus's narrow dependency on space contact membership.
// The host composition supplies the concrete Contactus-backed implementation.
type ContactResolver interface {
	ContactIDByUser(context.Context, dal.ReadTransaction, coretypes.SpaceID, string) (string, error)
	HasContact(context.Context, dal.ReadTransaction, coretypes.SpaceID, string) (bool, error)
	ContactBriefs(context.Context, dal.ReadSession, coretypes.SpaceID) (map[string]ContactBrief, error)
}

type ContactBrief struct {
	UserID string
	Title  string
}

var contactResolver ContactResolver

// ConfigureContactResolver binds Trackus to the host's contact implementation.
func ConfigureContactResolver(resolver ContactResolver) {
	contactResolver = resolver
}

func contactIDByUser(ctx context.Context, tx dal.ReadTransaction, spaceID coretypes.SpaceID, userID string) (string, error) {
	if contactResolver == nil {
		return "", fmt.Errorf("trackus contact resolver is not configured")
	}
	return contactResolver.ContactIDByUser(ctx, tx, spaceID, userID)
}

func hasContact(ctx context.Context, tx dal.ReadTransaction, spaceID coretypes.SpaceID, contactID string) (bool, error) {
	if contactResolver == nil {
		return false, fmt.Errorf("trackus contact resolver is not configured")
	}
	return contactResolver.HasContact(ctx, tx, spaceID, contactID)
}

func GetContactBriefs(ctx context.Context, db dal.ReadSession, spaceID coretypes.SpaceID) (map[string]ContactBrief, error) {
	if contactResolver == nil {
		return nil, fmt.Errorf("trackus contact resolver is not configured")
	}
	return contactResolver.ContactBriefs(ctx, db, spaceID)
}

// ResolveCallerContactID resolves userID to their Contactus contact within
// spaceID — the exact same lookup addTrackerPointTx performs when a caller
// tracks their own contact (see contactIDByUser above and its use in
// AddTrackerPoint). Exported so read-only callers outside this package, such
// as trackus/backend/botapi.GetTracker, can scope a read to "the calling
// user's own contact" using this one canonical mapping instead of a second,
// possibly-diverging notion of "who is this user in this space".
//
// Returns "" with a nil error when userID is empty or the resolver has no
// contact for this user in this space — deliberately not an error. Callers
// MUST treat "" as "nothing to show for this caller" and never fall back to
// unfiltered, all-contact data: see botapi.GetTracker for why a
// conversational "how many have I done" question is first-person only.
func ResolveCallerContactID(ctx context.Context, spaceID coretypes.SpaceID, userID string) (contactID string, err error) {
	if userID == "" {
		return "", nil
	}
	err = facade.RunReadwriteTransaction(ctx, func(ctx context.Context, tx dal.ReadwriteTransaction) error {
		var resolveErr error
		contactID, resolveErr = contactIDByUser(ctx, tx, spaceID, userID)
		return resolveErr
	})
	if err != nil {
		return "", err
	}
	return contactID, nil
}
