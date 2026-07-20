# TEST-COVERAGE.md — api4trackus

## Coverage metrics

| Metric | Value |
|--------|-------|
| Pre-run coverage | 32.6% |
| Post-run coverage | 100.0% |
| Uncovered statements remaining | 0 |

## Seams added

- `var archiveTracker = facade4trackus.ArchiveTracker` in `http_archive_tracker.go` — allows tests to swap the facade call without a real DB. The comment on the function was also updated from "httpPostAddTrackerPoint" to "httpArchiveTracker".

## Documented gaps

None — 100% statement coverage achieved.
