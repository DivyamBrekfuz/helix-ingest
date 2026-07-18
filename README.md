# helix-ingest

Helix ingestion worker — backfill, real-time streaming, webhook dispatch, and export.

## Pipelines
- Backfill: paginated historical import; must persist history_id on every partial return.
- - Streaming: Kafka consumer with rate-of-change lag alerts.
  - - Webhooks: per-(tenant,endpoint) backoff with jitter.
    - - Export: CSV + Parquet with identical column order.
