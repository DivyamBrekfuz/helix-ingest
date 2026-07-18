# ADR 0001: Persist history_id on every partial backfill return

## Context
When the initial backfill hits the per-run page budget it returned early WITHOUT persisting history_id, so the next run flipped to history-mode and lost the remaining pages — customers saw ~2 weeks of events instead of the full 90-day window.

## Decision
Persist the cursor (history_id) on EVERY partial return, and add a regression test.

## Consequences
Cold-start backfill no longer abandons ~11 months of history.
