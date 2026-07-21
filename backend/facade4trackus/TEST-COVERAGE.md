# TEST-COVERAGE.md — facade4trackus

Coverage metrics:
- pre-run: 91.8% of statements
- post-run: 94.7% of statements
- uncovered statements remaining: 16 (all documented below)

## Seams added

None. (Reused the existing `runTrackerWorker` seam via the `withFakeTrackerWorker`
helper already present in extra_branches_test.go.)

## Documented gaps (uncoverable branches)

### unshare_tracker.go: unshareTrackerTx targetTracker block (lines 59-81)

- **whyType**: production-bug
- **reason**: `TrackerWorkerParams.GetRecords` (dal4trackus/tracker_space_worker.go:21)
  silently drops all variadic extra-record arguments passed to it.
  `unshareTrackerTx` builds a `targetTracker` record and passes it as a
  variadic arg to `params.GetRecords`; the record is dropped so its error
  field is never initialised. The subsequent call to
  `targetTracker.Record.Exists()` (line 59) always panics because the
  record was never set via SetError. The SharedTo-deletion branches that
  run BEFORE line 59 (lines 26-57, including the source-tracker-not-found
  log) and the public `UnshareTracker` closure are now COVERED via
  minimalTx + recover() (COVER-BEFORE-PANIC). Covering lines 59-81 requires
  fixing this production bug first (load targetTracker.Record via tx.Get
  directly rather than relying on params.GetRecords).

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
