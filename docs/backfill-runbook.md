# Backfill runbook

How to replay a workspace's event history after an ingest outage.

## Before you start

- Confirm the outage window from the ingest dashboard.
- Check that the source stream still retains the window; retention is 7 days.

## Steps

1. Pause real-time ingest for the workspace.
2. Run the backfill with the outage window as `--from` / `--to`.
3. Watch the lag metric return to zero.
4. Resume real-time ingest.

## Rollback

Backfill is idempotent on `(workspace_id, event_id)`. Re-running the same
window is safe. If the backfill wrote to the wrong workspace, delete by
`ingest_batch_id` and re-run.
