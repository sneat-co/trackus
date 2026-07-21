// Copyright 2026 Sneat
// Package bot4trackus defines the Trackus-owned application and presentation
// boundary consumed by bot delivery. Persistence packages stay behind it.
package bot4trackus

import (
	dalrecord "github.com/dal-go/record"
	"github.com/sneat-co/sneat-core-modules/invitus/dbo4invitus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dbo4spaceus"
	"github.com/sneat-co/sneat-core-modules/spaceus/dto4spaceus"
	"github.com/sneat-co/sneat-go-core/coretypes"
	"github.com/sneat-co/trackus/backend/const4trackus"
	"github.com/sneat-co/trackus/backend/dal4trackus"
	"github.com/sneat-co/trackus/backend/dbo4trackus"
	"github.com/sneat-co/trackus/backend/dto4trackus"
	"github.com/sneat-co/trackus/backend/facade4trackus"
	"github.com/sneat-co/trackus/backend/unit"
	"reflect"
	"sort"
)

type (
	TrackerEntry           = dal4trackus.TrackerEntry
	TrackusSpaceEntry      = dal4trackus.TrackusSpaceEntry
	TrackerBrief           = dbo4trackus.TrackerBrief
	TrackerBase            = dbo4trackus.TrackerBase
	TrackerDbo             = dbo4trackus.TrackerDbo
	TrackerPointBrief      = dbo4trackus.TrackerPointBrief
	TrackerPointBriefAndID = dbo4trackus.TrackerPointBriefAndID
	TrackerCategory        = dbo4trackus.TrackerCategory
	TrackBy                = dbo4trackus.TrackBy
	ValueType              = dbo4trackus.ValueType
	NumberKind             = dbo4trackus.NumberKind
	AddEntryRequest        = facade4trackus.AddEntryRequest
	TrackerPointResult     = facade4trackus.TrackerPointResult
	AddTrackerRequest      = facade4trackus.AddTrackerRequest
	AddTrackerResult       = facade4trackus.AddTrackerResult
	ShareTrackerRequest    = facade4trackus.ShareTrackerRequest
	ShareTrackerResult     = facade4trackus.ShareTrackerResult
	UnshareTrackerRequest  = facade4trackus.UnshareTrackerRequest
	TrackerRequest         = dto4trackus.TrackerRequest
	SpaceRequest           = dto4spaceus.SpaceRequest
	SpaceEntry             = dbo4spaceus.SpaceEntry
	InviteStatus           = dbo4invitus.InviteStatus
	InviteType             = dbo4invitus.InviteType
	InviteSpace            = dbo4invitus.InviteSpace
	InviteFrom             = dbo4invitus.InviteFrom
	InviteContact          = dbo4invitus.InviteContact
	InviteDbo              = dbo4invitus.InviteDbo
	InviteEntry            = dalrecord.DataWithID[string, *dbo4invitus.InviteDbo]
	SpaceDbo               = dbo4spaceus.SpaceDbo
	OfMeasure              = unit.OfMeasure
)

// CreateMassInviteRequest is the narrow invite write contract required by
// Trackus bot delivery. Keeping it here avoids depending on Invitus's broad
// facade, which imports bot storage through user profile models.
type CreateMassInviteRequest struct {
	Invite dbo4invitus.InviteDbo `json:"invite"`
}

func (v CreateMassInviteRequest) Validate() error { return v.Invite.Validate() }

type CreateInviteResponse struct{ Invite InviteEntry }

func NewInviteEntry(id string) (invite InviteEntry) {
	invite.ID = id
	invite.Key = dalrecord.NewKeyWithID("invites", id)
	invite.Data = new(dbo4invitus.InviteDbo)
	invite.Record = dalrecord.NewRecordWithData(invite.Key, invite.Data)
	return
}

func newMassInviteEntry(dbo *dbo4invitus.InviteDbo) (invite InviteEntry) {
	invite.Key = dalrecord.NewIncompleteKey("invites", reflect.String, nil)
	invite.Data = dbo
	invite.Record = dalrecord.NewRecordWithData(invite.Key, invite.Data)
	return
}

const (
	TrackerCategoryFitness = dbo4trackus.TrackerCategoryFitness
	TrackerCategoryHealth  = dbo4trackus.TrackerCategoryHealth
	TrackerCategoryVehicle = dbo4trackus.TrackerCategoryVehicle
	TrackerCategoryTest    = dbo4trackus.TrackerCategoryTest
	TrackBySpace           = dbo4trackus.TrackBySpace
	TrackByContact         = dbo4trackus.TrackByContact
	TrackByAsset           = dbo4trackus.TrackByAsset
	ValueTypeInt           = dbo4trackus.ValueTypeInt
	ValueTypeFloat         = dbo4trackus.ValueTypeFloat
	ValueTypeMoney         = dbo4trackus.ValueTypeMoney
	ValueTypeString        = dbo4trackus.ValueTypeString
	ValueTypeIntegers      = dbo4trackus.ValueTypeIntegers
	NumberKindAbsolute     = dbo4trackus.NumberKindAbsolute
	NumberKindSummable     = dbo4trackus.NumberKindSummable
	InviteStatusPending    = dbo4invitus.InviteStatusPending
	InviteStatusSending    = dbo4invitus.InviteStatusSending
	InviteStatusSent       = dbo4invitus.InviteStatusSent
	InviteTypeMass         = dbo4invitus.InviteTypeMass
	WeightTrackerID        = const4trackus.WeightTrackerID
	HeightTrackerID        = const4trackus.HeightTrackerID
	WidthTrackerID         = const4trackus.WidthTrackerID
	BloodPressureTrackerID = const4trackus.BloodPressureTrackerID
	FuelCostTrackerID      = const4trackus.FuelCostTrackerID
	FuelVolumeTrackerID    = const4trackus.FuelVolumeTrackerID
	JumpingJacksTrackerID  = const4trackus.JumpingJacksTrackerID
	MileageTrackerID       = const4trackus.MileageTrackerID
	PullUpsTrackerID       = const4trackus.PullUpsTrackerID
	PushUpsTrackerID       = const4trackus.PushUpsTrackerID
	SpendingTrackerID      = const4trackus.SpendingTrackerID
	SquatsTrackerID        = const4trackus.SquatsTrackerID
	TestIntTrackerID       = const4trackus.TestIntTrackerID
	BotProfileID           = const4trackus.BotProfileID
)

var (
	NewTrackerEntry            = dal4trackus.NewTrackerEntry
	NewTrackusSpaceEntry       = dal4trackus.NewTrackusSpaceEntry
	NewSpaceEntry              = dbo4spaceus.NewSpaceEntry
	GetStandardTrackerEmoji    = const4trackus.GetStandardTrackerEmoji
	GetStandardTrackerTitle    = const4trackus.GetStandardTrackerTitle
	IsStandardTrackerID        = const4trackus.IsStandardTrackerID
	SortEntryBriefsByTimeStamp = dbo4trackus.SortEntryBriefsByTimeStamp
	GetTrackusSpace            = facade4trackus.GetTrackusSpace
	GetTracker                 = facade4trackus.GetTracker
	AddTracker                 = facade4trackus.AddTracker
	AddTrackerPoint            = facade4trackus.AddTrackerPoint
	ShareTracker               = facade4trackus.ShareTracker
	UnshareTracker             = facade4trackus.UnshareTracker
)

// ContactBrief is the presentation subset needed by Trackus bot rendering.
type ContactBrief struct {
	UserID    string
	Title     string
	FirstName string
	LastName  string
}

func (v *ContactBrief) GetTitle() string {
	if v == nil {
		return ""
	}
	if v.Title != "" {
		return v.Title
	}
	return v.FirstName + v.LastName
}

type ContactusSpaceDbo struct{ Contacts map[string]*ContactBrief }

func (v *ContactusSpaceDbo) AddContact(id string, contact *ContactBrief) {
	if v.Contacts == nil {
		v.Contacts = make(map[string]*ContactBrief)
	}
	v.Contacts[id] = contact
}

func (*ContactusSpaceDbo) Validate() error { return nil }
func (v *ContactusSpaceDbo) GetContactBriefByUserID(userID string) (string, *ContactBrief) {
	for id, brief := range v.Contacts {
		if brief != nil && brief.UserID == userID {
			return id, brief
		}
	}
	return "", nil
}
func (v *ContactusSpaceDbo) GetContactBriefByContactID(id string) *ContactBrief {
	return v.Contacts[id]
}

type ContactusSpaceEntry = dalrecord.DataWithID[coretypes.ExtID, *ContactusSpaceDbo]

func NewContactusSpaceEntry(spaceID coretypes.SpaceID) ContactusSpaceEntry {
	return dbo4spaceus.NewSpaceModuleEntry(spaceID, "contactus", new(ContactusSpaceDbo))
}

func SortedContactIDs(contacts map[string]*ContactBrief) []string {
	ids := make([]string, 0, len(contacts))
	for id := range contacts {
		ids = append(ids, id)
	}
	sort.Strings(ids)
	return ids
}
