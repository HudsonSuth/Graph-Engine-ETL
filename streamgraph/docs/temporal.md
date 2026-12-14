# Valid time and transaction time

Two clocks, kept apart.

**Valid time** is when the source says the fact held. A ping is true at its timestamp. An officer relationship can hold from 2019 through 2023. **Transaction time** is when this process wrote a version: `ingested_at` on the first write, `last_ingested_at` on every upsert, the pipeline run id, and `tx_from` / `tx_to` on the version row. Ingest time is never copied into `valid_from` or `valid_to`.

The current row in SQLite is the latest version. Neo4j sync-out stays that current row. Past versions live in `temporal_versions` in the same embedded file, appended when a later write changes properties or validity. A re-load of the same fact does not append a version and does not append a change-log row. `last_ingested_at`, `source_run` and `source_runs` may still move. Those three, plus `ingested_at`, are not a new fact.

`GraphStore.clear()` drops nodes, edges, the change log and these version rows. Pipeline run records stay.

## Declaring valid time on a flow

On a node mapping or an edge mapping, `validTime` names source expressions. The same JSONata expressions as `props`. A bare field name reads that field.

```json
{
  "nodes": [
    { "label": "Position", "key": "ping_id", "props": { "ts": "ts" }, "validTime": { "at": "ts" } }
  ],
  "edges": [
    {
      "type": "OFFICER_OF",
      "from": { "label": "Person", "key": "person" },
      "to": { "label": "Company", "key": "company" },
      "validTime": { "from": "started", "to": "ended" }
    }
  ]
}
```

| Form | What is written |
| --- | --- |
| `{ "at": "ts" }` | A point. `valid_from` and `valid_to` are both that instant, so an as-of query on the instant still matches. |
| `{ "from": "started", "to": "ended" }` | The two ends. Either key may be omitted. |
| field missing, blank, or not a date or dateTime | That bound is left unset. Open. Not replaced with now, and not parsed out of prose. |
| `validTime` omitted | No `valid_from` or `valid_to`. |

A date-only value such as `2019-01-01` is stored as `2019-01-01T00:00:00.000Z`. A value that already has a time is stored as UTC ISO-8601. `validateFlow` rejects `at` together with `from` or `to`.

`provenance: false` still skips `source_*`, `ingested_at` and `last_ingested_at`. A declared `validTime` is source data, so those bounds are still written. The run row is still kept. The version's `run_id` is empty when the stamp is off, because there is no run id on the row to follow.

## What the demos use

Maritime positions, `REPORTED_BY` and `NEAR_PORT` take the ping's `ts` (else `time`) as a point. That is the port-call observation. The loader does not collapse pings into a guessed stay, and it does not put a valid interval on the vessel from the last ping.

Sanctions and registry records use the dates the parsers already read:

| Source | Bound |
| --- | --- |
| BIS Entity List | `start_date` to `end_date`. The committed fixture has starts and no ends, so `valid_to` stays open. |
| FCC Covered List | Date of inclusion. Open end. |
| OFAC SDN | `Publish_Date`, the date the loader already stores as `listed`. Open end. |
| GLEIF LEI | `initialRegistrationDate` as `valid_from`, not `lastUpdateDate`. |
| GLEIF parent | `RELATIONSHIP_PERIOD` start, and its end when the period has one. An accounting period is not the relationship. |
| EDGAR | The latest filing date stays on `listed`. It is not a start of existence, so the organization gets no `valid_from`. |

## As-of

Valid time is a closed interval. A missing `valid_from` matches every earlier instant. A missing `valid_to` matches every later instant. A point matches that instant and no other.

Transaction time is half-open. A past version covers `[tx_from, tx_to)`. The current version covers `[tx_from, ∞)`. Asking at the exact `tx_to` returns the successor.

```
node src/lineage-cli.js --graph graph.db asof Person:ada --valid 2020-06-01T00:00:00.000Z --tx 2024-01-01T00:00:00.000Z
```

`GET /api/lineage/asof?id=&valid=&tx=` is on the existing server, which binds to `127.0.0.1`. Either query parameter may be omitted. The answer is the focus plus its neighborhood: incident edges and the nodes at their other ends, each filtered on the same two clocks. Omit `tx` to read the current version. Omit `valid` to skip the valid-time filter.

This is not a dataset version. A dataset version is the flow hash, the input fingerprints, the source cursors, and the TBox version, minted by a successful run. Diff, pin, and restore are in [versions.md](versions.md). An as-of read does not restore a whole graph. Restore does, and it writes a new run instead of deleting these history rows.

## SHACL

`valid_from` and `valid_to` are `xsd:dateTime` on the maritime `Position` class, on sanctions `Organization` and `Person`, and on the edges those loaders stamp (`REPORTED_BY`, `NEAR_PORT`, `listed_on`, `parent_of`). Strict mode rejects a value that is not a dateTime, and rejects `valid_from` after `valid_to`. An open end is allowed. `sh:lessThanOrEquals` is not emitted: that constraint fails when the other property is absent, which is the open-ended case.

## AllegroGraph

The optional sidecar copies `valid_from` and `valid_to` as triples. Each is `urn:streamgraph:field:…` and `https://schema.org/validFrom` or `https://schema.org/validThrough`, typed `xsd:dateTime`. OWL-Time `hasBeginning` / `hasEnd` expect an `Instant` node, so they are not used for these literals. Transaction time is not copied onto the current triple. The sidecar is not bundled and this process does not start it.
