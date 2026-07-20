// Copyright 2026 Sneat
package facade4trackus

import (
	"context"
	"fmt"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
)

// ContactResolver is Trackus's narrow dependency on space contact membership.
// The host composition supplies the concrete Contactus-backed implementation.
type ContactResolver interface {
	ContactIDByUser(context.Context, dal.ReadTransaction, coretypes.SpaceID, string) (string, error)
	HasContact(context.Context, dal.ReadTransaction, coretypes.SpaceID, string) (bool, error)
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
