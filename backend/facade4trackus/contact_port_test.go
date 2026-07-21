package facade4trackus

import (
	"context"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-go-core/coretypes"
)

type testContactResolver struct{}

func (testContactResolver) ContactIDByUser(_ context.Context, tx dal.ReadTransaction, _ coretypes.SpaceID, userID string) (string, error) {
	switch tx := tx.(type) {
	case contactGetTx:
		if userID != "" {
			return "", nil
		}
		return tx.contactID, nil
	case errGetAllTx:
		return "", tx.err
	case contactGetTxWithUserID:
		if userID == tx.contactID {
			return tx.contactID, nil
		}
		return "", nil
	case pulseContactTx:
		if userID == tx.userID {
			return tx.contactID, nil
		}
		return "", nil
	default:
		return "c1", nil
	}
}

func (testContactResolver) HasContact(_ context.Context, tx dal.ReadTransaction, _ coretypes.SpaceID, contactID string) (bool, error) {
	switch tx := tx.(type) {
	case contactGetTx:
		return contactID == tx.contactID, nil
	case errGetAllTx:
		return false, tx.err
	default:
		return true, nil
	}
}

func (testContactResolver) ContactBriefs(_ context.Context, _ dal.ReadSession, _ coretypes.SpaceID) (map[string]ContactBrief, error) {
	return map[string]ContactBrief{"c1": {UserID: "user1", Title: "Alice"}}, nil
}

func init() {
	ConfigureContactResolver(testContactResolver{})
}
