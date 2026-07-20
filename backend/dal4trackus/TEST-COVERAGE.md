# Test coverage: dal4trackus

## Coverage metrics

- Pre-run: 75.0% of statements
- Post-run: 100.0% of statements
- Uncovered statements remaining: 0

## Seams added

No new seams added. The two package-level function vars
`runReadonlyModuleSpaceWorker` and `runModuleSpaceWorkerWithUserCtx`
(in `trackus_space_worker.go`) already existed from a prior run and were
overridden in `space_worker_test.go` to drive the `RunXxx` functions
without a real DB.

`RunTrackusSpaceWorkerTx` and `RunTrackusSpaceWorkerNoUpdate` delegate to
`dal4spaceus.RunModuleSpaceWorkerTx` / `RunModuleSpaceWorkerNoUpdates`,
which invoke the worker directly without touching the transaction (when
the worker leaves no module updates) — so they were covered with a gomock
`ReadwriteTransaction` and a no-op worker, no seam required.

## Notes

`RunTrackerWorker`'s inner `applyTrackerUpdates` error path is covered by a
worker that sets `TrackerUpdates` without marking the record changed,
making `applyTrackerUpdates` return an error before any tx call.
