// Copyright 2026 Sneat

// Package botapi implements the Trackus conversational capability declared by
// convo4trackus.Port. It is the presentation/application boundary consumed by
// conversational (bot) delivery: every exported signature takes and returns
// only plain Go values plus convo4trackus types. dbo4trackus, dal4trackus and
// dalgo types never appear in this package's exported surface.
//
// It calls facade4trackus directly and does its own value mapping — it does
// NOT build on trackus/backend/bot4trackus, which re-exports dbo4trackus and
// dal4trackus types under aliases (AddEntryRequest = facade4trackus.AddEntryRequest,
// TrackerPointBrief = dbo4trackus.TrackerPointBrief, etc). Importing that
// package would drag those storage types straight back into this package's
// exported surface through embedding, defeating the point of the boundary.
package botapi

import (
	"context"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/facade"
)

// Port implements convo4trackus.Port over facade4trackus. It carries no
// state: all persistence lives behind facade4trackus, and the contact
// resolver it depends on is configured globally by the host via
// facade4trackus.ConfigureContactResolver.
type Port struct{}

// NewPort returns the Trackus conversational capability implementation.
func NewPort() Port { return Port{} }

// compile-time assertion: Port satisfies convo4trackus.Port.
var _ convo4trackus.Port = Port{}

// contextWithUser attaches the acting user's identity to ctx for
// facade4trackus calls that require facade.ContextWithUser. It preserves
// whatever facade.WithSneatDB / facade.WithSneatDBProvider value the caller
// already installed on ctx, since contextWithUser wraps rather than replaces
// the parent context.
func contextWithUser(ctx context.Context, userID string) facade.ContextWithUser {
	return facade.NewContextWithUserID(ctx, userID)
}
