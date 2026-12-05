# Geo ETL: hex binning, rollups and source provenance

Two ideas taken from the 31-dataset "Civilization map" demo, rebuilt as ordinary ETL steps. They are not a port of
that project: the code here is written from the behaviour only.

- `spatial_bin` puts each record in an H3 hex cell, using the same h3-js call the map's `grid_counts` uses, so an ETL
  cell and a map cell are the same string.
- `rollup` keeps running totals per key (usually the cell), so many source records become one node per cell carrying
  what has been seen so far.
- Source provenance: every record now remembers the step, source and dataset vintage it came from, and the graph sink
  stamps those on the nodes and edges it writes.

## Steps

| Step | What it does | Main config |
|---|---|---|
| `spatial_bin` | lat/lon → H3 cell id, plus the cell's centroid | `resolution?` (0–10, default 4), `out?` (field name, default `h3`), `lat?`, `lon?` (JSONata expressions), `centroid?` (default true) |
| `rollup` | Running aggregate per key; emits one upsert per record with the current totals | `key` (expression, required), `agg?` (`{ out: { op, of } }`), `keyField?`, `carry?`, `maxKeys?` (100000), `topic?` |

Both accept `topics: [...]` like every other transform. Other topics pass through unchanged.

### spatial_bin

- Position: `lat`/`lon` if given (expressions, so `"properties.lat"` or `"y"` work). Otherwise auto-detected from
  `lat|latitude`, `lon|lng|long|longitude`, or a GeoJSON `geometry` (point, or the bbox centre of any geometry).
  Strings are accepted, so CSV works. The parser is `explore/shared/geo-core.js` `geoOf`, the one the map uses.
- Resolution is clamped to 0–10. Average hex area: res 3 ≈ 12,400 km², res 4 ≈ 1,770 km² (about 42 km across),
  res 5 ≈ 253 km² (about 16 km). The demo's 25 km grid sits between 4 and 5; pick per dataset.
- Output: `<out>` (cell id), `<out>_res`, and with `centroid` on `<out>_lat` / `<out>_lon`.
- A record with no usable position (missing, non-numeric, outside ±90/±180, or beyond MGRS polar limits if that ever
  applies) is **dropped**. The step's `dropped` count in `/api/state` says how many, so nothing disappears silently.

### rollup

- `key` is a JSONata expression, usually `"h3"`. The emitted record has the key in `keyField` (default: the `key`
  expression when it is a plain field name, else `key`) and `count` (records in this key).
- `agg` is explicit, so two operations on one field cannot collide:

```json
"agg": {
  "pop":        { "op": "sum",   "of": "pop" },
  "jobs_max":   { "op": "max",   "of": "jobs" },
  "jobs_avg":   { "op": "avg",   "of": "jobs" },
  "rows":       { "op": "count" },
  "first_name": { "op": "first", "of": "name" }
}
```

  Ops: `sum`, `min`, `max`, `avg`, `count`, `first`, `last`. `count` is the record count for the key; the others read
  `of` (default: the output field name). Non-numeric values are skipped by the numeric ops rather than becoming NaN.
- Every input record emits `op: "u"` with the totals so far. A late or corrected record updates the same node. `avg` is
  sum ÷ numeric count, not ÷ records.
- State is per run (`Pipeline.state`), so **Run** starts totals at zero and Reset stops the old run. `maxKeys` bounds
  memory: once a run has that many distinct keys, new keys are dropped (counted as `dropped`) while existing keys keep
  aggregating. A rollup outside a pipeline run fails with a clear error instead of aggregating nothing.
- `carry: ["h3_lat", "h3_lon"]` copies plain fields onto every aggregate, which is how a cell node gets a position.
- If the last contributing record carries `_llm` (an LLM step ran before the rollup), the aggregate keeps it, so the
  node is still stamped `generated_by` / `trust_tier: unverified` / `status: draft`.

## Example

`cities.csv`:

```csv
name,lat,lon,pop
A,40.7128,-74.0060,10
B,40.7150,-74.0100,5
C,37.3382,-121.8863,7
```

Flow steps:

```jsonc
{ "id": "src", "type": "file", "config": { "path": "cities.csv", "topic": "raw", "vintage": "2026-01-01" } },
{ "id": "bin", "type": "spatial_bin", "config": { "resolution": 4 } },
{ "id": "agg", "type": "rollup", "config": { "key": "h3", "carry": ["h3_lat", "h3_lon"],
  "agg": { "pop": { "op": "sum" }, "count": { "op": "count" } } } },
{ "id": "sink", "type": "graph", "config": { "mapping": { "raw": { "nodes": [
  { "label": "Cell", "key": "h3", "props": { "pop": "pop", "count": "count", "lat": "h3_lat", "lon": "h3_lon" } } ] } } } }
```

Two New York rows share cell `842a107ffffffff` (`pop` 15, `count` 2, placed at 40.588, -74.191); San Jose gets
`8428347ffffffff` (`pop` 7). Opening the map's H3 grid at resolution 4 shows the same cells.

## Source provenance

`Pipeline.emitter` attaches to every source record:

```jsonc
"ingest": { "step": "src", "type": "file", "ref": "cities.csv", "vintage": "2026-01-01", "at": "2026-12-05T…Z" }
```

The graph sink (`src/mapper.js`) writes it as node/edge props:

| Prop | Meaning |
|---|---|
| `source_step` | the flow step id that read the record |
| `source_type` | `file`, `http`, `kafka`, `sql`, `cdc` or `documents` |
| `source_ref` | the URL, path, table, topics or folder from the step config |
| `source_vintage` | optional `vintage` on the source step (dataset date) |
| `ingested_at` | UTC ISO time the record entered the pipeline |

Explicit mapping props win over the stamp, so a flow can rename or drop these. Endpoint nodes created only because an
edge needed them are not stamped: their props did not come from this record.

## Limits and known gaps

- **Last writer wins.** Two sources writing the same node leave the props of whichever record arrived last. A union of
  all sources per node needs array merging in the sink; not done.
- **No windows.** `rollup` is a running aggregate, not tumbling windows. The Flink `graph.geo-metrics` job already does
  event-time H3 windows (SPEC section 22.7); wiring those into a flow step is separate work.
- **No joins.** Reconciling two datasets on a shared cell means two flows writing the same `Cell` label, or a join step
  that does not exist yet.
- **H3 only.** MGRS binning would reuse `cellOf('mgrs', …)` from `explore/shared/geo.js` but is not exposed as a step.
- **Ingest time churn.** `ingested_at` changes on every record, so a polled source that re-sends unchanged rows rewrites
  the node props each time. That matches the existing upsert behaviour; it does add history entries.

## Tests

`test/geo-etl.test.js` (GEO1–GEO9): reference H3 cells at res 3/4/5 including the antimeridian, ETL cell = map cell via
`cellOf`, position forms and drops, resolution clamp and centroid, aggregate maths, key isolation and late updates, the
key cap, an end-to-end pipeline that checks node props and the full provenance stamp, and `validateFlow` errors.
`test/wrong-geo-etl.test.js` proves the suite fails against `SG_GEO_IMPL=wrong` (rounded key instead of H3, overwrite
instead of accumulate, no provenance stamp); its output is kept in `test-output/wrong-geo-etl-run.txt`.
