# Geo ETL: hex binning, spatial joins, rollups and source provenance

Ideas taken from the 31-dataset "Civilization map" demo, rebuilt as ordinary ETL steps. They are not a port of
that project: the code here is written from the behaviour only.

- `spatial_bin` puts each record in an H3 hex cell, using the same h3-js call the map's `grid_counts` uses. An ETL
  cell and a map cell are the same string when both use the same resolution. With `resolution` omitted, the step uses
  the map slider default (`GRID_RES.h3.default` in `explore/shared/geo-core.js`, currently 3).
- `rollup` keeps running totals per key (usually the cell), so many source records become one node per cell carrying
  what has been seen so far.
- `spatial_join` tags each record with the properties of the polygon that contains it (region, catchment, territory),
  so a point can be aggregated by an area without a separate GIS step.
- Source provenance: every record now remembers the step, source and dataset vintage it came from, and the graph sink
  stamps those on the nodes and edges it writes.

Tiling (vector tiles / PMTiles) is planned separately and deliberately not built yet: see
[geo-tiling-plan.md](geo-tiling-plan.md) for the triggers and phases.

## Steps

| Step | What it does | Main config |
|---|---|---|
| `spatial_bin` | lat/lon → H3 cell id, plus the cell's centroid | `resolution?` (0–10; omitted uses `GRID_RES.h3.default`, currently 3), `out?` (field name, default `h3`), `lat?`, `lon?` (JSONata expressions), `centroid?` (default true) |
| `rollup` | Running aggregate per key; emits one upsert per record with the current totals | `key` (expression, required), `agg?` (`{ out: { op, of } }`), `keyField?`, `carry?` (last non-null value per field), `maxKeys?` (100000), `topic?` |
| `spatial_join` | Point → properties of the first containing polygon in a GeoJSON layer | one of `layer` (inline), `path` or `url`; `props` (required, `{ out: "feature.property" }`); `lat?`, `lon?` (expressions); `dropUnmatched?`; `allowPrivate?`; `allowOutside?`; `maxBytes?` (default 50 MB); `timeoutMs?` (default 30 s, at least 1 s) |

All three accept `topics: [...]` like every other transform. Other topics pass through unchanged.

### spatial_bin

- Position: `lat`/`lon` if given (expressions, so `"properties.lat"` or `"y"` work). Otherwise auto-detected from
  `lat|latitude`, `lon|lng|long|longitude`, or a GeoJSON `geometry` (point, or the bbox centre of any geometry).
  Strings are accepted, so CSV works. The parser is `explore/shared/geo-core.js` `geoOf`, the one the map uses.
- Resolution is clamped to 0–10. An omitted `resolution` uses `GRID_RES.h3.default` (currently 3, average hex area
  ≈ 12,400 km²), the same default as the map slider. An explicit `resolution` is rounded and clamped into that range,
  and that value is the one used. Res 4 ≈ 1,770 km² (about 42 km across), res 5 ≈ 253 km² (about 16 km). The demo's
  25 km grid sits between 4 and 5; pick per dataset. The map draws the same cells when its H3 slider is on that resolution.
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
- `carry: ["h3_lat", "h3_lon"]` keeps plain fields on every aggregate, which is how a cell node gets a position.
  Each carried field is stored in the per-key state. A new record overwrites a carried field only when that field is
  present and not null (so `0` is kept, and a later record that omits `h3_lat` still emits the last centroid). The
  upsert always includes those last values. `validateFlow` rejects a carry name that is also a rollup output: `count`,
  the key field, or any `agg` output. The step throws the same error if validation was skipped.
- If the last contributing record carries `_llm` (an LLM step ran before the rollup), the aggregate keeps it, so the
  node is still stamped `generated_by` / `trust_tier: unverified` / `status: draft`.

### spatial_join

- **Layer.** Exactly one of: `layer` (inline GeoJSON `FeatureCollection`, `Feature` or geometry, so a small lookup
  table can live in the flow), `path` or `url`. The layer is parsed once per run and cached in `Pipeline.state`; a
  failed load is not cached, so a retry can succeed. A new run re-reads the file.
- **Path.** `path` is resolved against the flow's `baseDir` and must stay inside that directory. `..` that escapes, and
  an absolute path that lands outside, are refused. `layers/../regions.geojson` is fine (it stays inside). An absolute
  path that is inside `baseDir` is fine. `allowOutside: true` turns the check off. The check is lexical: it does not
  call `realpath`, so a symlink inside the directory can still point at a file outside it. `validateFlow` reports the
  same escapes when `baseDir` is known (and against the process directory when it is not).
- **URL.** Only `http:`, `https:` and `data:` are fetched. Any other scheme (`file:`, `ftp:`, …) is refused.
  A host that **is** or **resolves to** a loopback address (`127.0.0.0/8`, `::1`), a private address (RFC 1918:
  `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), a link-local address (`169.254.0.0/16`, including
  `169.254.169.254`, and `fe80::/10`), a unique-local IPv6 address (`fc00::/7`) or an unspecified address
  (`0.0.0.0/8`, `::`) is refused. `localhost` and `*.localhost` are refused by name. IPv4 addresses written as a
  single number, hex, or an IPv4-mapped IPv6 address are normalised first, so `http://2130706433/` is `127.0.0.1`.
  If DNS returns any blocked address, the host is refused. `allowPrivate: true` permits a blocked address on the
  **configured** URL. Redirects (up to 5) are checked again. `allowPrivate` also allows a redirect that stays on
  the same host and port (the scheme may change, so http can bounce to https on that port). A redirect to a
  **different** blocked host is refused even when `allowPrivate` is set, so
  a local file server cannot bounce the fetch to `169.254.169.254` or `10.x`. DNS is checked before the request;
  the connection then uses the hostname, so a resolver that changes its answer in that gap is not pinned.
  The body is capped at 50 MB (`LAYER_MAX_BYTES`), or `maxBytes`. A `Content-Length` over the cap is refused before
  the body is buffered, and a body that grows past the cap is refused as it is read. The timeout is 30 s
  (`timeoutMs` to change it). A value under 1 s is raised to 1 s, matching the previous floor.
  `validateFlow` reports a bad scheme, an IP literal in the block list, a localhost name, a non-boolean
  `allowPrivate` / `allowOutside`, and a `maxBytes` or `timeoutMs` that is not a positive number. Other hostnames
  are checked when the layer is loaded, because that is when DNS runs.
- **What matches.** A point inside a `Polygon` or `MultiPolygon` (a `GeometryCollection` is walked). Holes are
  subtracted. Rings are unwrapped around the antimeridian before the ray cast, so a polygon whose vertices jump from
  179 to -179 still works. Non-areal features are skipped; a layer with no polygon at all is an error, not "no match".
- **Point.** `lat`/`lon` if given, otherwise the same auto-detection as `spatial_bin` (`lat|latitude`,
  `lon|lng|long|longitude`, or a GeoJSON `geometry`). A point outside ±90/±180 counts as unmatched.
- **Output.** `props` maps an output field to a dotted path into the matched feature's `properties`:
  `"props": { "region": "name", "region_code": "meta.ISO_A3" }`. A missing property is omitted, not written as null.
  Fields already on the record are left alone unless overwritten.
- **No match.** By default the record passes through unchanged and the step's `unmatched` count goes up (visible in
  `/api/state`). With `dropUnmatched: true` the record is dropped and counted in `dropped`. Overlapping features
  resolve by layer order: the first containing feature wins.
- **Geometry model.** Ray casting in lon/lat (planar), not a projected CRS. That is exact for containment in ordinary
  polygons; it does not measure area or distance. A polygon spanning more than a hemisphere is ambiguous; in practice
  admin and catchment layers are much smaller.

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

Joining the same points to a layer instead of binning them (example layer, invented geometry):

```jsonc
// regions.geojson: one Feature per region, properties.name is the region name
{ "id": "join", "type": "spatial_join", "config": { "path": "regions.geojson",
  "props": { "region": "name" } } },
{ "id": "agg", "type": "rollup", "config": { "key": "region",
  "agg": { "pop": { "op": "sum" }, "count": { "op": "count" } } } }
```

A record outside every polygon keeps flowing with no `region`; `rollup` then drops it (no key) and counts it as
`dropped`, while the join's own `unmatched` count says why. Set `dropUnmatched: true` on the join if the sink should
never see those records.

## Source provenance

Set `provenance: false` on the flow to turn the stamp off. Omitted or `true` leaves it on. `validateFlow` rejects any
other value. With it off, the graph sink writes no `source_*`, `ingested_at` or `last_ingested_at` from the pipeline
(a mapping that names those fields still writes whatever the mapping says). `source_run` and `source_runs` are part of
that stamp, so they stay off too. The pipeline still records a run row; the nodes are just not linked to it.

With it on, `Pipeline.emitter` attaches to every source record:

```jsonc
"ingest": { "step": "src", "type": "file", "ref": "cities.csv", "vintage": "2026-01-01", "at": "2026-12-05T…Z", "run": "<pipeline run id>" }
```

The graph sink (`src/mapper.js`) writes it as node/edge props:

| Prop | When it is written | Meaning |
|---|---|---|
| `source_step` | every upsert | the flow step id that read the record |
| `source_type` | every upsert | `file`, `http`, `kafka`, `sql`, `cdc` or `documents` |
| `source_ref` | every upsert | the URL, path, table, topics or folder from the step config |
| `source_vintage` | every upsert | optional `vintage` on the source step (dataset date) |
| `ingested_at` | only when the node or edge is created | UTC ISO time of that first write |
| `last_ingested_at` | every upsert | UTC ISO time of this write (equal to `ingested_at` on the first one) |
| `source_run` | every upsert | the pipeline run id of this write (last writer, same as `source_step`) |
| `source_runs` | every upsert | the run ids that have written this row, oldest first. A repeat of the same run does not append twice |

`ingested_at` uses the graph store's create-only path. Node and edge properties are one JSON blob, so there is no
separate SQL `ON CREATE` column: `upsertNode` / `upsertEdge` copy `onCreate` keys in only when the row is not there
yet. A later upsert leaves `ingested_at` as it was. `source_step`, `source_type`, `source_ref`, `source_vintage`,
`source_run` and `last_ingested_at` are ordinary props and move with the last record (last writer wins for those).
`source_runs` is the exception: the mapper reads the previous list and appends the new run id.

Explicit mapping props win. If the mapping sets `ingested_at` (or `props: "*"` copies it off the record), that value
is a normal prop: it is written on create and again on every update, and the create-only stamp does not replace it.
The same is true for `source_step` and the other stamp fields.

Endpoint nodes created only because an edge needed them are not stamped: their props did not come from this record.
If a later record maps onto that same node, the row already exists, so `ingested_at` is not backfilled.

Sync-out does not stamp ingest time and has no create-only provenance write of its own. Neo4j and Memgraph replace
the property map (`SET n = r.props`), Postgres replaces the JSON on conflict, Kafka sends the graph props, OpenSearch
indexes them, and Kùzu's `ON MATCH SET` / `ON CREATE SET` write the same columns from those props. Kùzu edges are
deleted and created again, so the edge row is new, but the properties copied across already contain the original
`ingested_at`. A mirror stays stable because the graph props stay stable, not because those sinks keep a first-seen
column.

A re-poll still moves `last_ingested_at`. It does not append a change-log row when that, `source_run` and `source_runs` are the only differences. `ingested_at` stays put. Valid time, when a mapping declares it, is a different clock. See [temporal.md](temporal.md).

## Limits and known gaps

- **Last writer wins.** Two sources writing the same node leave the props of whichever record arrived last. A union of
  all sources per node needs array merging in the sink; not done. `source_runs` is the one list that does accumulate:
  each pipeline run that upserts the row appends its run id. `source_step` and `source_ref` stay last-writer.
- **No windows.** `rollup` is a running aggregate, not tumbling windows. The Flink `graph.geo-metrics` job already does
  event-time H3 windows (SPEC section 22.7); wiring those into a flow step is separate work.
- **Only a spatial join.** `spatial_join` is point-in-polygon; there is no attribute join, interval join or join
  against graph nodes. Reconciling two datasets on a shared cell still means two flows writing the same `Cell` label.
- **No spatial index.** Each record scans the layer's feature list, with a per-feature bbox check before the ray cast.
  That is fine for country/region layers (hundreds of features), not for million-polygon parcel layers.
- **First match wins.** Overlapping polygons resolve by layer order, so a point in a contested area gets one region,
  not a list. There is no "all matches" output.
- **H3 only.** MGRS binning would reuse `cellOf('mgrs', …)` from `explore/shared/geo.js` but is not exposed as a step.
- **Polls still rewrite `last_ingested_at`.** The first-seen time stays put, and the per-update time does not. A polled
  source that re-sends the same row updates the node. It does not append a change-log entry for that timestamp alone.

## Tests

`test/geo-etl.test.js` (GEO1–GEO23): reference H3 cells at res 3/4/5 including the antimeridian, ETL cell = map cell via
`cellOf` at the same resolution, an omitted `resolution` following `GRID_RES.h3.default`, position forms and drops,
resolution clamp and centroid, aggregate maths, key isolation and late updates, the
key cap, an end-to-end pipeline that checks node props and the full provenance stamp, and `validateFlow` errors. For the
join: holes, multipolygons, a concave shape, the antimeridian with a hole, unmatched pass-through versus drop and the
`unmatched` count, a path layer read once per run (and re-read by a new run), a URL layer, an end-to-end join → rollup
pipeline with provenance, and `validateFlow` config errors. Also: a carried centroid kept when a later record omits it
or sends null, a carry name that collides with `count`, an agg output or the key field rejected by `validateFlow`,
`ingested_at` unchanged across two runs of the same record while `last_ingested_at` changes (nodes and the edge),
`provenance: false` writing no stamp, an explicit `ingested_at` / `source_step` mapping winning, and the fetch limits
(loopback, `10.x`, `169.254.169.254`, localhost, a redirect that stays on the allowed host, a redirect to
`169.254.169.254` or `10.x` refused even with `allowPrivate`, the size cap, the timeout, and a `..` path escape).
`test/wrong-geo-etl.test.js` proves the suite fails against `SG_GEO_IMPL=wrong` (rounded key instead of H3, overwrite
instead of accumulate, carried fields dropped with that reset, no provenance stamp, bbox-only join that ignores rings
and holes); its output is kept in `test-output/wrong-geo-etl-run.txt`. The fetch-limit tests are not part of that
wrong build: they pass under `SG_GEO_IMPL=wrong`, because the wrong switch does not disable the URL and path checks.
