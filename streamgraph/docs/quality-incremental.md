# Expectations and incremental runs

A flow with neither `expectations` nor `incremental` behaves as it did before. Gates and cursors are opt-in. Both record onto the pipeline run, which `node src/lineage-cli.js --graph <file> run <id>` and `GET /api/lineage/run?id=` already return. The server is the existing one, bound to `127.0.0.1`.

Scheduling is not here. Writing the graph back out as markdown is not here.

## Expectations

`expectations` is an array on the flow. Each object is one check, with `severity` of `warn` or `block`. `dataset` is a source step id or a topic. `entity` is a node label. A dataset check reads the source rows. An entity check reads the nodes that batch would write.

A block is decided after the batch has been read and before any sink write. The graph and its change log stay as they were, including rows that were already there. Warn records the miss and writes. The run status is `blocked` or `succeeded`. The `quality` object on the run holds `status` (`pass`, `warn`, or `block`), `results`, and the counts the next change-check compares against. The first run has no previous count, so a change check passes.

Empty and blank fields are ignored by uniqueness, allowed values, and ranges. They count toward `nullRate`.

```json
{
  "expectations": [
    { "id": "rows", "dataset": "positions", "severity": "block", "count": { "min": 1, "max": 10000 } },
    { "id": "grew", "dataset": "positions", "severity": "warn", "change": { "maxRatio": 0.5 } },
    { "id": "mmsi", "dataset": "positions", "severity": "block", "nullRate": { "field": "mmsi", "max": 0 } },
    { "id": "ping", "dataset": "positions", "severity": "block", "unique": { "field": "ping_id" } },
    { "id": "nav", "dataset": "positions", "severity": "warn", "allowed": { "field": "nav_status", "values": ["Moored", "Under way using engine"] } },
    { "id": "lat", "dataset": "positions", "severity": "block", "range": { "field": "lat", "min": -90, "max": 90 } },
    { "id": "ends", "severity": "block", "referential": true },
    { "id": "day", "dataset": "positions", "severity": "block", "freshness": { "field": "ts", "notBefore": "2018-01-01T00:00:00.000Z", "notAfter": "2018-01-02T00:00:00.000Z" } }
  ]
}
```

| Check | What it compares |
| --- | --- |
| `count` | `min` and `max`, inclusive. Dataset is row count. Entity is distinct nodes of that label. |
| `change` | This run's count minus the previous succeeded run. `maxAbs`, `maxRatio`, `min`, or `max` on the delta. |
| `nullRate` | Fraction of null or blank `field` values. `max` is from 0 to 1. |
| `unique` | `field` values, ignoring blanks. |
| `allowed` | Non-blank `field` values must be in `values`. |
| `range` | Non-blank numeric `field` values, inclusive `min` and `max`. |
| `referential` | `true`. Every edge endpoint is a node this batch declares or a node already in the graph. An endpoint the sink would invent fails. |
| `freshness` | `field` timestamps, or the file mtime / HTTP `Last-Modified` when `field` is omitted. `notBefore` and `notAfter` are inclusive. `maxAgeMs` is age against the clock. |

`demo/maritime/flow.json` is the five AIS CSVs with the counts, lat/lon bounds, and 1 January 2018 window measured from those files. `explore/demos/registry-sanctions/flow.json` is the same kind of list for the registry loader. `materialize` runs it before the first upsert.

## Incremental settings

```json
{
  "incremental": { "batchSize": 500 },
  "steps": [
    { "id": "src", "type": "file", "config": { "path": "positions.csv", "topic": "positions", "cursor": { "kind": "timestamp", "field": "ts" } } }
  ]
}
```

`incremental.batchSize` commits that many source records, then stores how far the run got and the rollup accumulators. `incremental.fullRefresh: true` is the same as `runOnce({ fullRefresh: true })`.

| `cursor.kind` | What is stored | Next run |
| --- | --- | --- |
| `timestamp` | Max of `field`. Needs `cursor.field`. | Rows strictly after that value. A SQL, Kafka, or CDC step can use this too. The source still reads its table or topic. The pipeline drops what it has already kept. |
| `etag` | HTTP `ETag`. Default for an `http` step when `incremental` is set and no cursor is named. | `If-None-Match`. 304 emits nothing. |
| `last-modified` | HTTP `Last-Modified`. | `If-Modified-Since`. 304 emits nothing. |
| `fingerprint` | SHA-256 of the file bytes. Default for a CSV or JSON file when `incremental` is set. | Same hash emits nothing. |
| `offset` | Ndjson line offset. Default for `.ndjson` and `.jsonl` when `incremental` is set. | Lines past that offset. |

An unchanged cursor does not upsert, so `last_ingested_at` and the change log stay put. A timestamp cursor is not a full snapshot: rows that disappeared are not treated as deletes.

`runOnce({ stopAfterBatches: 1 })` commits that many batches and stops with status `interrupted`. The next `runOnce` of the same flow hash resumes. It does not re-apply the committed records, and it restores rollup state so sums and counts match one uninterrupted run. The new run's `resumedFrom` is the original run id. A changed flow hash does not resume. `GraphStore.clear()` drops the checkpoint and the watermarks with the graph.
