// Package actions4trackus binds the Trackus conversational capability — which
// the extension declares in its own contract lib — to handlers that call the
// Trackus port.
//
// This package is controller code only. It MUST NOT import DALgo, dal4trackus,
// dbo4trackus or botsfw: it reaches Trackus solely through convo4trackus and
// trackus/backend/botapi. TestCatalogImportBoundary enforces that.
package actions4trackus

import (
	"context"
	"fmt"
	"strings"

	"github.com/sneat-co/sneat-ext-contracts/trackus/convo4trackus"
	"github.com/sneat-co/sneat-go-core/convo/convomodel"
	"github.com/sneat-co/sneat-go-core/convo/convoruntime"
	"github.com/sneat-co/trackus/backend/botapi"
)

// CatalogID is the Trackus catalog identifier.
const CatalogID = convo4trackus.CatalogID

// Catalog binds the declared Trackus actions to the port.
func Catalog() convoruntime.Catalog {
	return CatalogWithPort(botapi.NewPort())
}

// CatalogWithPort binds against an explicit port, so tests can substitute one.
func CatalogWithPort(port convo4trackus.Port) convoruntime.Catalog {
	handlers := map[string]convoruntime.Handler{
		"trackers.add_entry": {Execute: addEntry(port)},
		"trackers.create":    {Resolve: resolveCreate(port), Execute: createTracker(port)},
		"trackers.view":      {Execute: viewTracker(port)},
	}
	catalog := convoruntime.MustBind(convo4trackus.Declaration(), handlers)
	return catalog.MustWithRules(convo4trackus.Rules(), nil)
}

func value(args map[string]any) convo4trackus.Value {
	switch v := args["value"].(type) {
	case float64:
		// A whole number is an integer measurement: 20 press-ups is not 20.0.
		// The tracker's own value type decides how it is stored, but sending a
		// float where the tracker declares int is what made a rep count read
		// back as a float.
		if v == float64(int(v)) {
			return convo4trackus.IntValue(int(v))
		}
		return convo4trackus.FloatValue(v)
	case int:
		return convo4trackus.IntValue(v)
	default:
		return convo4trackus.Value{}
	}
}

func addEntry(port convo4trackus.Port) convoruntime.NeutralActionFunc {
	return func(ctx context.Context, userID, spaceID string, args map[string]any) (result convomodel.ActionResult, err error) {
		trackerID, _ := args["trackerID"].(string)
		date, _ := args["date"].(string)
		entry, err := port.AddEntry(ctx, userID, convo4trackus.AddEntryRequest{
			SpaceID: spaceID, TrackerID: trackerID, Value: value(args), Date: date,
		})
		if err != nil {
			// An unknown tracker is not an error the user should see raw — it
			// is the moment to offer creating one, which trackers.create does
			// behind a confirmation.
			if port.IsTrackerNotFound(err) {
				return result, convoruntime.ClarificationError{
					Question: fmt.Sprintf("I don't have a tracker for that yet. Tell me what to call it and I'll set it up — for example %q.", "start tracking running in km"),
				}
			}
			return result, err
		}
		result.Summary = summariseEntry(entry, args)
		result.Data = entry
		return result, nil
	}
}

func summariseEntry(entry convo4trackus.EntryResult, args map[string]any) string {
	title := entry.TrackerTitle
	if title == "" {
		title, _ = args["trackerID"].(string)
	}
	var b strings.Builder
	fmt.Fprintf(&b, "Recorded %s for %s", formatValue(args["value"], entry.Unit), title)
	if entry.IsSummable && entry.Total > 0 {
		fmt.Fprintf(&b, " — %s total", formatValue(entry.Total, entry.Unit))
	}
	b.WriteString(".")
	return b.String()
}

func formatValue(v any, unit string) string {
	var text string
	switch n := v.(type) {
	case float64:
		if n == float64(int(n)) {
			text = fmt.Sprintf("%d", int(n))
		} else {
			text = strings.TrimRight(strings.TrimRight(fmt.Sprintf("%.2f", n), "0"), ".")
		}
	case int:
		text = fmt.Sprintf("%d", n)
	default:
		text = fmt.Sprintf("%v", n)
	}
	if unit != "" {
		return text + " " + unit
	}
	return text
}

// resolveCreate describes the tracker that is about to be created, so the
// transport can render a draft card the user confirms or cancels. Nothing is
// written here — a misheard message must not add a tracker to the space.
func resolveCreate(convo4trackus.Port) convoruntime.NeutralResolveFunc {
	return func(_ context.Context, _, _ string, args map[string]any) (map[string]any, string, error) {
		title, _ := args["title"].(string)
		unit, _ := args["unit"].(string)
		if strings.TrimSpace(title) == "" {
			return nil, "", convoruntime.ClarificationError{Question: "What should I call this tracker?"}
		}
		describe := fmt.Sprintf("Create a new tracker %q", title)
		if unit != "" {
			describe += fmt.Sprintf(" measured in %s", unit)
		}
		describe += fmt.Sprintf(" and record %s?", formatValue(args["value"], unit))
		return args, describe, nil
	}
}

func createTracker(port convo4trackus.Port) convoruntime.NeutralActionFunc {
	return func(ctx context.Context, userID, spaceID string, args map[string]any) (result convomodel.ActionResult, err error) {
		title, _ := args["title"].(string)
		unit, _ := args["unit"].(string)
		numberKind := convo4trackus.NumberKindSummable
		if kind, _ := args["numberKind"].(string); kind == string(convo4trackus.NumberKindAbsolute) {
			numberKind = convo4trackus.NumberKindAbsolute
		}
		measurement := value(args)
		valueType := convo4trackus.ValueTypeInt
		if measurement.IsFloat {
			valueType = convo4trackus.ValueTypeFloat
		}
		tracker, err := port.CreateTracker(ctx, userID, convo4trackus.CreateTrackerRequest{
			SpaceID: spaceID, Title: title, Unit: unit,
			ValueType: valueType, NumberKind: numberKind,
		})
		if err != nil {
			return result, err
		}
		// Creation and the first measurement are one user intent, so the entry
		// follows immediately rather than needing a second turn.
		entry, err := port.AddEntry(ctx, userID, convo4trackus.AddEntryRequest{
			SpaceID: spaceID, TrackerID: tracker.TrackerID, Value: measurement,
		})
		if err != nil {
			return result, fmt.Errorf("tracker %q was created but the measurement was not recorded: %w", tracker.Title, err)
		}
		result.Summary = fmt.Sprintf("Created tracker %q and recorded %s.", tracker.Title, formatValue(args["value"], tracker.Unit))
		result.Data = entry
		return result, nil
	}
}

// readableTrackerName renders a tracker ID for a user: "_push_ups" -> "push
// ups". Internal IDs are never shown verbatim.
func readableTrackerName(trackerID string) string {
	return strings.TrimSpace(strings.ReplaceAll(strings.TrimPrefix(trackerID, "_"), "_", " "))
}

func viewTracker(port convo4trackus.Port) convoruntime.NeutralActionFunc {
	return func(ctx context.Context, userID, spaceID string, args map[string]any) (result convomodel.ActionResult, err error) {
		trackerID, _ := args["trackerID"].(string)
		tracker, err := port.GetTracker(ctx, userID, spaceID, trackerID)
		if err != nil {
			if port.IsTrackerNotFound(err) {
				// Name what is missing, but in readable form: a tracker ID is an
				// internal identifier ("_push_ups") and must not be shown to a
				// user verbatim.
				return result, convoruntime.ClarificationError{
					Question: fmt.Sprintf("I don't have a %q tracker yet.", readableTrackerName(trackerID)),
				}
			}
			return result, err
		}
		if len(tracker.Entries) == 0 {
			result.Summary = fmt.Sprintf("No measurements recorded for %s yet.", tracker.Title)
			return result, nil
		}
		var b strings.Builder
		fmt.Fprintf(&b, "%s:", tracker.Title)
		for _, entry := range tracker.Entries {
			measurement := any(entry.Value.Float)
			if !entry.Value.IsFloat {
				measurement = entry.Value.Int
			}
			fmt.Fprintf(&b, "\n%s — %s", entry.When, formatValue(measurement, tracker.Unit))
		}
		result.Summary = b.String()
		result.Data = tracker
		return result, nil
	}
}
