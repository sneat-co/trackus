// Copyright 2026 Sneat
package bot4trackus

import (
	"context"
	"errors"

	"github.com/dal-go/dalgo/dal"
	"github.com/sneat-co/sneat-core-modules/invitus/facade4invitus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/sneat-go-core/facade"
	"github.com/sneat-co/trackus/backend/facade4trackus"
)

var (
	ErrSpaceNotFound   = errors.New("trackus bot space not found")
	ErrTrackerNotFound = errors.New("trackus bot tracker not found")
)

// Service is the application/presentation boundary used by Trackus bot delivery.
type Service interface {
	GetTrackusSpace(context.Context, coretypes.SpaceID) (TrackusSpaceEntry, error)
	GetTracker(context.Context, coretypes.SpaceID, string) (TrackerEntry, error)
	GetContacts(context.Context, coretypes.SpaceID) (ContactusSpaceEntry, error)
	GetSpace(context.Context, coretypes.SpaceID) (SpaceEntry, error)
	GetTrackers(context.Context, coretypes.SpaceID, []string) ([]TrackerEntry, error)
	GetTrackerView(context.Context, coretypes.SpaceID, string) (TrackerEntry, ContactusSpaceEntry, error)
	GetPublishView(context.Context, coretypes.SpaceID, string) (SpaceEntry, TrackerEntry, ContactusSpaceEntry, error)
	GetInvite(context.Context, string) (facade4invitus.InviteEntry, error)
	GetInviteTrackerView(context.Context, facade4invitus.InviteEntry) (SpaceEntry, TrackerEntry, error)
	AddTracker(context.Context, string, AddTrackerRequest) (AddTrackerResult, error)
	AddTrackerPoint(context.Context, string, AddEntryRequest) (TrackerPointResult, error)
	ShareTracker(context.Context, string, ShareTrackerRequest) (ShareTrackerResult, error)
	UnshareTracker(context.Context, string, UnshareTrackerRequest) error
	SetInviteStatus(context.Context, string, InviteStatus, InviteStatus) (InviteEntry, error)
	CreateMassInvite(context.Context, string, CreateMassInviteRequest) (CreateInviteResponse, error)
	IsNotFound(error) bool
}

func (service) GetInvite(ctx context.Context, inviteID string) (facade4invitus.InviteEntry, error) {
	db, err := facade.GetSneatDB(ctx)
	if err != nil {
		return facade4invitus.InviteEntry{}, err
	}
	entry := facade4invitus.NewInviteEntry(inviteID)
	err = db.Get(ctx, entry.Record)
	return entry, err
}

func (service) GetInviteTrackerView(ctx context.Context, invite facade4invitus.InviteEntry) (SpaceEntry, TrackerEntry, error) {
	db, err := facade.GetSneatDB(ctx)
	if err != nil {
		return SpaceEntry{}, TrackerEntry{}, err
	}
	space := NewSpaceEntry(invite.Data.SpaceID)
	tracker := NewTrackerEntry(invite.Data.SpaceID, invite.Data.TargetIDs[0])
	err = db.GetMulti(ctx, []dal.Record{invite.Record, space.Record, tracker.Record})
	if err == nil && !tracker.Record.Exists() {
		err = ErrTrackerNotFound
	}
	if err == nil && !space.Record.Exists() {
		err = ErrSpaceNotFound
	}
	return space, tracker, err
}

func (s service) GetTrackerView(ctx context.Context, spaceID coretypes.SpaceID, trackerID string) (TrackerEntry, ContactusSpaceEntry, error) {
	tracker, err := s.GetTracker(ctx, spaceID, trackerID)
	if err != nil {
		return TrackerEntry{}, ContactusSpaceEntry{}, err
	}
	contacts, err := s.GetContacts(ctx, spaceID)
	return tracker, contacts, err
}

func (s service) GetPublishView(ctx context.Context, spaceID coretypes.SpaceID, trackerID string) (SpaceEntry, TrackerEntry, ContactusSpaceEntry, error) {
	space, err := s.GetSpace(ctx, spaceID)
	if err != nil {
		return SpaceEntry{}, TrackerEntry{}, ContactusSpaceEntry{}, err
	}
	tracker, contacts, err := s.GetTrackerView(ctx, spaceID, trackerID)
	if err == nil && !space.Record.Exists() {
		err = ErrSpaceNotFound
	}
	if err == nil && !tracker.Record.Exists() {
		err = ErrTrackerNotFound
	}
	return space, tracker, contacts, err
}

func (service) GetSpace(ctx context.Context, spaceID coretypes.SpaceID) (SpaceEntry, error) {
	db, err := facade.GetSneatDB(ctx)
	if err != nil {
		return SpaceEntry{}, err
	}
	entry := dbo4spaceus.NewSpaceEntry(spaceID)
	err = db.Get(ctx, entry.Record)
	return entry, err
}

func (service) GetTrackers(ctx context.Context, spaceID coretypes.SpaceID, trackerIDs []string) ([]TrackerEntry, error) {
	db, err := facade.GetSneatDB(ctx)
	if err != nil {
		return nil, err
	}
	entries := make([]TrackerEntry, len(trackerIDs))
	records := make([]dal.Record, len(trackerIDs))
	for i, trackerID := range trackerIDs {
		entries[i] = NewTrackerEntry(spaceID, trackerID)
		records[i] = entries[i].Record
	}
	if err = db.GetMulti(ctx, records); err != nil {
		return nil, err
	}
	result := entries[:0]
	for _, entry := range entries {
		if entry.Record.Exists() {
			result = append(result, entry)
		}
	}
	return result, nil
}

type service struct{}

func NewService() Service { return service{} }

func (service) GetTrackusSpace(ctx context.Context, spaceID coretypes.SpaceID) (TrackusSpaceEntry, error) {
	return facade4trackus.GetTrackusSpace(ctx, spaceID)
}
func (service) GetTracker(ctx context.Context, spaceID coretypes.SpaceID, trackerID string) (TrackerEntry, error) {
	return facade4trackus.GetTracker(ctx, spaceID, trackerID)
}
func (service) GetContacts(ctx context.Context, spaceID coretypes.SpaceID) (ContactusSpaceEntry, error) {
	db, err := facade.GetSneatDB(ctx)
	if err != nil {
		return ContactusSpaceEntry{}, err
	}
	briefs, err := facade4trackus.GetContactBriefs(ctx, db, spaceID)
	if err != nil {
		return ContactusSpaceEntry{}, err
	}
	entry := NewContactusSpaceEntry(spaceID)
	entry.Record.SetError(nil)
	entry.Data.Contacts = make(map[string]*ContactBrief, len(briefs))
	for id, brief := range briefs {
		entry.Data.Contacts[id] = &ContactBrief{UserID: brief.UserID, Title: brief.Title}
	}
	return entry, nil
}
func (service) AddTracker(ctx context.Context, userID string, request AddTrackerRequest) (AddTrackerResult, error) {
	return facade4trackus.AddTracker(facade.NewContextWithUserID(ctx, userID), request)
}
func (service) AddTrackerPoint(ctx context.Context, userID string, request AddEntryRequest) (TrackerPointResult, error) {
	return facade4trackus.AddTrackerPoint(facade.NewContextWithUserID(ctx, userID), request)
}
func (service) ShareTracker(ctx context.Context, userID string, request ShareTrackerRequest) (ShareTrackerResult, error) {
	return facade4trackus.ShareTracker(facade.NewContextWithUserID(ctx, userID), request)
}
func (service) UnshareTracker(ctx context.Context, userID string, request UnshareTrackerRequest) error {
	return facade4trackus.UnshareTracker(facade.NewContextWithUserID(ctx, userID), request)
}

func (service) SetInviteStatus(ctx context.Context, inviteID string, currentStatus, newStatus InviteStatus) (InviteEntry, error) {
	return facade4invitus.SetInviteStatus(ctx, inviteID, currentStatus, newStatus)
}

func (service) CreateMassInvite(ctx context.Context, userID string, request CreateMassInviteRequest) (CreateInviteResponse, error) {
	return facade4invitus.CreateMassInvite(facade.NewContextWithUserID(ctx, userID), request)
}

func (service) IsNotFound(err error) bool { return dal.IsNotFound(err) }
