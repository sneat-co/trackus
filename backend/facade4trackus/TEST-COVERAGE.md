# TEST-COVERAGE.md — facade4trackus

Coverage metrics (as of the run that produced this file):
- pre-run: 91.8% of statements
- post-run: 95.9% of statements
- uncovered statements remaining: 9 (all documented below)

These numbers predate the dalgo v0.64 adoption fix below, which turned one
"production-bug" gap into real coverage; they have not been recomputed since.

These numbers predate the dalgo v0.64 adoption fix below, which turned one
"production-bug" gap into real coverage; they have not been recomputed since.

## Seams added

None. (Reused the existing `runTrackerWorker` seam via the `withFakeTrackerWorker`
helper already present in extra_branches_test.go.)

## Documented gaps (uncoverable branches)

### unshare_tracker.go: unshareTrackerTx targetTracker block (lines 59-81) — FIXED

- **status**: fixed during the dalgo v0.64 adoption (2026-08). Was
  **whyType: production-bug**.
- **original bug**: `TrackerWorkerParams.GetRecords` (dal4trackus/tracker_space_worker.go)
  silently dropped all variadic extra-record arguments passed to it.
  `unshareTrackerTx` builds a `targetTracker` record and passes it as a
  variadic arg to `params.GetRecords`; the record was dropped so it was
  never included in the underlying `tx.GetMulti` call. Under the dalgo
  version in place when this was written, a record's error field being
  unset made `targetTracker.Record.Exists()` (line 59) panic every time
  `unshareTrackerTx` ran in production — this was masked in tests behind
  `recover()` (COVER-BEFORE-PANIC) rather than fixed.
- **how it surfaced**: adopting `github.com/dal-go/record` v0.1.2 changed
  `NewRecordWithData`/`NewDataWithID` to mark a freshly constructed record as
  existing immediately (data was supplied, not retrieved — there's nothing to
  wait for), so the panic stopped firing and `TestUnshareTrackerTx`'s
  deletion-case subtests, which asserted the panic, started failing instead
  of masking the bug.
- **fix**: `TrackerWorkerParams.GetRecords` now forwards its `records`
  argument to the underlying `TrackusSpaceWorkerParams.GetRecords` call
  instead of discarding it, so `targetTracker.Record` (and `shareTrackerTx`'s
  `targetSpace.Record`, which had the same bug) are actually included in the
  transaction's `GetMulti`. Lines 59-81 are now exercised by
  `TestUnshareTrackerTx`'s deletion cases and `TestUnshareTracker_PublicFunc`,
  which assert the SharedTo mutation instead of a panic.
- **remaining gap**: the inner `hasEntries` branch (removing a target
  tracker's cross-space entries) still needs a fake transaction that returns
  a target tracker record with real `Entries` data to exercise — none of the
  hand-rolled fakes in this package simulate that; a dalgo2memory-backed test
  would be the natural way to add it.

### add_tracker_entry.go:112 — TrimEntriesToMaxCount error branch

- **whyType**: always-nil-error
- **reason**: `TrimEntriesToMaxCount` always returns a nil error per its
  current implementation. The `if err != nil` guard at line 112 is a
  defensive check that cannot be triggered without changing the production
  code. Auto-documented by verifier (engineer did not document).

### create_tracker.go:90 — SpaceModuleEntry.Data.Validate() error branch

- **whyType**: always-nil-error
- **reason**: `TrackusSpaceDbo.Validate()` is always nil after a valid tracker
  brief is added (the brief itself was validated earlier in the flow).
  The defensive error branch at line 90 cannot be triggered by a valid
  test scenario without injecting an invalid state that bypasses earlier
  validation. Auto-documented by verifier (engineer did not document).

### delete_tracker_entry.go:78,83,87 — deleteForEntity error returns

- **whyType**: always-nil-error
- **reason**: The `deleteForEntity` closure always returns nil (the function
  body ends with an unconditional `return` after a nil-returning block).
  The three `if err = deleteForEntity(...); err != nil` checks at lines
  78, 83, and 87 are unreachable. Auto-documented by verifier (engineer
  did not document).

### delayed_update_subscribed_tracker.go:101-107 — delayedUpdateSubscribedTracker DB runner error

- **whyType**: integration-only
- **reason**: The error branch at lines 101-103 (RunSpaceItemWorker returning
  an error) and the resulting `return err` at line 107 are only reachable
  if the real DB runner fails. The DB runner is the production
  `dal4spaceus.RunSpaceItemWorker`; there is no seam injected for this
  function in `delayedUpdateSubscribedTracker`, so reproducing this path
  requires a live or mocked Firestore DB. Auto-documented by verifier
  (engineer did not document).

### delayed_update_subscribed_tracker.go:138-140 — addNewerEntriesFromSourceToTargetTracker error

- **whyType**: always-nil-error
- **reason**: `addNewerEntriesFromSourceToTargetTracker` always returns nil in
  the current implementation (no error-returning code path inside it).
  The `if err = addNewerEntriesFromSourceToTargetTracker(...); err != nil`
  guard at line 138 is defensive and unreachable. Auto-documented by
  verifier (engineer did not document).

### delayed_update_subscribed_tracker.go:192-195 — TrimEntriesToMaxCount error in addNewerEntriesFromSourceToTargetTracker

- **whyType**: always-nil-error
- **reason**: Same as above: `TrimEntriesToMaxCount` always returns a nil error.
  The defensive `if err != nil` at line 193 cannot be triggered.
  Auto-documented by verifier (engineer did not document).
