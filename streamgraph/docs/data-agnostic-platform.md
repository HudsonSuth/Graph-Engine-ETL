# Data-agnostic geospatial graph platform

**Status:** plan. Nothing in this file is built yet, except where it names code that already exists.

**Date:** 6 December 2026 (America/New_York).

**Read this with:** [SPEC.md](SPEC.md) (exploration behavior), [geo-etl.md](geo-etl.md) (bin, join, rollup), [geo-tiling-plan.md](geo-tiling-plan.md) (when tiles are worth it), and the StreamGraph [README](../README.md) (what runs today).

A previous architecture pass described a separate transport app: AllegroGraph, Leaflet, a GraphSAGE model, and an in-request scan of every embedding. That stack is not this repository. This plan is written from the StreamGraph tree: the studio, the explorer, the SQLite graph, the Kùzu mirror, the MapLibre map, and the ontologies under `ontology/`.

## 1. Product

StreamGraph becomes one operational platform that can hold many datasets at once. The map and the graph stay. A new subject — retail locations, geo-tagged posts, incident reports, ports and airports — arrives as a **pack**: an ontology fragment, a dataset projection, and a layout of views. It does not arrive as a fork, a new server, or a new frontend.

The platform has to carry three kinds of scale:

- **Volume.** Millions of event objects in the store. A world map draws a few thousand aggregate cells. A graph pane holds a neighborhood, not the whole history.
- **Variety.** Two packs live in one graph. Types are namespaced. A screen is a layout bound to an object set, so a new type does not require a new page.
- **Use.** An analyst filters, expands, and acts. An agent asks questions through the same object sets and the same access rules. A denied type contributes no rows, no points, and no cell counts.

That is the Palantir-class shape, in our own terms: an ontology is the API, object sets are the query, layouts are the applications, actions are audited writes, and markings travel with objects. The behavior spec in [SPEC.md](SPEC.md) still rules. This document extends it. It does not replace it, and it does not copy a vendor SDK.

## 2. What already exists

Keep this. The plan adds a contract on top of it.

| Capability | Where it lives | What it already gives a new dataset |
| --- | --- | --- |
| Sources | `src/sources/` — file, HTTP poll, Kafka, SQL, polling CDC, documents, wiki | A feed can land without a new importer language |
| Transforms | `src/transforms.js`, `src/geo-join.js` — map, filter, cast, `spatial_bin`, `rollup`, `spatial_join` | Points become H3 cells, running totals, or region tags. ETL cells and map cells are the same string at the same resolution |
| Mapping | flow `mapping`: label, key, props, edges | Upsert by `(label, key)` is the identity rule |
| Graph of record | `src/graph.js` — SQLite `nodes`, `edges`, `changes` | Label index, edge endpoint indexes, a sequenced change log and an epoch |
| Cypher mirror | `src/kuzu.js` — read-only Kùzu, one connection, 30s query timeout, `/api/cypher`, `/api/ask` | Real Cypher against a mirror. SQLite stays the source of truth |
| Ontology | `ontology/*.schema.json`, `src/shacl/` | Shop, maritime, and sanctions TBoxes. SHACL from `$defs`. `x-edges` lists allowed links. `warn` or `strict` |
| Access | `src/abac/` | Default deny, clearance, field masking, export gate, sync-out as a chosen user |
| Explorer | `explore/` — Sigma WebGL, layouts, saved views, time slider, algorithms | Search, expand, path, PageRank, Louvain, Leiden, components, betweenness, Jaccard. Focus scope above 50,000 nodes |
| Map | `explore/client/map.js`, `explore/shared/geo-core.js`, `explore/server/geo-queries.js` | MapLibre. Graph / map / split. H3 and MGRS. Supercluster. Great-circle links. Shared selection and time with the graph |
| Entity resolution | `explore/er/` — Splink or Duke | Person and organization records resolve to entities, with a why |
| Stream processing | `explore/kafka/`, `explore/flink/` | Optional. Degree, windows, alerts, per-cell geo heat |
| Vectors | `src/search/` — OpenSearch k-NN or the in-process store | Embeddings for retrieval. Remote models need `export` |
| Agents | `src/agents/`, `docs/llm-agent.md` | Off until `agents.enabled`. Retrieval, approval, traces |
| Provenance | `src/provenance.js` | `ingested_at`, `last_ingested_at`, source, vintage, on nodes and edges |
| Demos that already look like packs | shop flow + OurAirports in `ontology/shop.schema.json`; `npm run demo:geo` (earthquakes and places); maritime AIS; `npm run import:incidents` for an export you are licensed to load | Places, movements, and events are already expressible. None of them is a separate app |

Positions are detected by property name (`lat` / `latitude` / `lon` / `lng` / `longitude`) or by a GeoJSON geometry (`geoOf` in `explore/shared/geo-core.js`). Event time is already a field on the canonical item (`eventTime` in [SPEC.md](SPEC.md) §3).

## 3. What blocks a new dataset from becoming a screen

These are the gaps that matter. UI polish and a framework rewrite do not close them.

1. **The ontology is a write-time check, not the API of the screen.** A TBox is chosen by flow name, `STREAMGRAPH_TBOX`, or a server option. The map does not read it. The explorer does not read it. A shop graph and an incident graph cannot be described as two packs composed into one running ontology.
2. **There is no object set.** Neighborhoods, bbox queries, filters, and saved views each have their own shape. A widget cannot be pointed at "incidents in this city this week" and stay pointed there while the map, the table, and the chart move together.
3. **Saved views remember a camera.** They store layout kind, filters, style, selection, time, and grid (`explore/server/views.js`, SPEC §19). They do not store an application: which object set, which widgets, which actions.
4. **Geo reads scan the session.** `visibleGeoNodes` in `explore/server/geo-queries.js` walks every item, then filters by bbox. The same walk builds H3 counts. That is the scaling bug. It shows up as soon as posts, orders, or incidents are numerous.
5. **The session is asked to hold the world.** The in-memory explore graph is the right place for a neighborhood and a bad place for every historical event. SPEC §8 already draws 10,000 elements smoothly and focuses above 50,000. Millions of events have to stay in an indexed store and enter the session as aggregates or as a capped member list.
6. **Identity is one key per type.** The README records this. Two sources that share a customer by email and an order by id cannot both be keys. Entity resolution covers person and organization name/email/phone, and its property list is fixed in the ER config, not read from the pack.
7. **Markings are per type.** A public post and a restricted incident cannot share a type and carry different markings. New fields start as "not reviewed", which is right, and still too coarse for mixed sensitivity inside one type.
8. **There is no measure series.** `rollup` can emit a cell or a region with a sum. Nothing in the ontology says "this number is a measure of that category over that time", so a stacked flow chart has no contract to bind to. The product name is StreamGraph; the chart kind is still missing.
9. **SQL sources are one-shot.** HTTP poll and CDC already diff. A large table that should move incrementally has no watermark in the source contract.
10. **There is no login.** Access rules work. Everyone at the machine is the owner, and the server binds to loopback. That is acceptable for a studio and unacceptable for a shared operational system.
11. **Actions that write the graph are not a product.** SPEC §1.3 leaves write-back to source databases out of scope. Sync-out pushes the graph downstream. An analyst still cannot run a declared action ("link these two", "mark reviewed") through the ontology with a precondition and an audit row.

Kùzu stays a mirror. One shared connection is queued so a query cannot interleave a sync transaction, and a 30 second timeout stops one query from holding that queue. Making Kùzu the source of truth, or putting a vector scan inside the request, does not fix the geo walk and would fight the lock.

AllegroGraph, a training loop, and a required FAISS index are not on this path. Containment is `spatial_join`. Similarity for text already has a vector store. Graph structure already has PageRank, Louvain, Leiden, and Jaccard. A learned embedding can later **order** an object set. It is not a second database.

## 4. Target architecture

```
 datasets (file, http, kafka, sql, cdc, documents, wiki)
        |
        v
 dataset projection          ontology packs
 (flow: clean, bin, join,    (types, links, roles,
  rollup, map to types)       actions, markings)
        |                          |
        v                          v
 +-------------------------------------------+
 | object store (SQLite graph of record)    |
 |  change log, provenance, H3 + time index |
 |  Kùzu mirror for read-only Cypher        |
 +-------------------------------------------+
        |
        v
 object sets   (type, predicates, links, geo, time, algorithm, set algebra)
        |
        +------------------+------------------+
        v                  v                  v
   session working set   map / grid queries   agents and exports
   (neighborhood only)   (index, capped)      (same set, same ABAC)
        |
        v
 layout  =  widgets bound to object sets
            map, graph, table, timeline, stream, histogram, detail
            one selection, one time window, one filter
        |
        v
 actions (precondition, graph write, audit, optional sync-out)
```

The browser still never sees source credentials. Connectors still write canonical items. ABAC still fail-closes. Those rules in SPEC §1.4 stay.

### 4.1 Ontology packs

Packs extend the JSON Schema TBoxes we already compile to SHACL. They do not introduce a second schema language.

A pack is a directory:

```
ontology/packs/<name>/
  schema.json      # $defs, x-edges, x-actions, version
  style.json       # optional, the existing style-config shape
  layout.json      # widgets and the object sets they bind
  flow.example.json
  README.md
```

`schema.json` keeps `$defs`, `x-edges`, `x-jsonld`, and `version`. Three optional annotations tell the UI which properties mean what. When they are absent, today's property-name detection still works.

| Annotation | Meaning |
| --- | --- |
| `x-geo` | `point` on a lat/lon pair or a GeoJSON point. `area` on a GeoJSON polygon or on an H3 cell id |
| `x-time` | `instant` or `interval` (start and end). The instant is what the time slider and the timeline read. It is stored as `eventTime` on the canonical item |
| `x-measure` | A numeric observation. Names the category property and the time bucket property it aggregates |
| `x-title` | The property used as the label when `label` is empty |
| `x-marking` | The property that carries an object-level marking (see §4.6) |

Links stay in `x-edges` with `from`, `to`, and optional `props`.

**Base types** live in one pack, `ontology/packs/base/`, and every domain pack imports them by IRI (the `x-jsonld` `@id` we already emit):

| Type | Role |
| --- | --- |
| `Place` | Stable location. Point, area, or both. H3 at the resolution the dataset declares |
| `Actor` | Person, organization, or account. Entity resolution targets this type |
| `Event` | Something that happened. Has an instant. May sit at a place and involve actors |
| `Record` | The source row or document. Provenance hangs off it |
| `Measure` | A number for a key over a time bucket. The stream chart and the rollup both write this |

**Base links:** `LOCATED_AT`, `PARTICIPATED_IN`, `ABOUT`, `DERIVED_FROM`, `SAME_AS`, `MEASURED_AS`.

Domain packs add types. They do not copy the base types under new names.

| Pack | Adds | Already in the repo |
| --- | --- | --- |
| `sales` | `Customer`, `Order`, `Product`, `Location` (a `Place`), revenue `Measure` by day and by cell | `ontology/shop.schema.json`, `demo/flow.json`. Warehouse has no geo role yet. Airports are already a place-like type in that file |
| `social` | `Account` (an `Actor`), `Post` (an `Event` with text and an optional point), `Topic` | Nothing domain-specific. The document and wiki importers are the pattern for text |
| `incident` | `Incident` (an `Event`), `Offense`, `Location` (a `Place`) | `npm run import:incidents` loads an export you supply. The pack ships the ontology and the layout, and no incident rows |
| `transport` | `Facility` (airport, port, station: a `Place`), `Movement`, `Route`, `Vehicle` | OurAirports in the shop demo. Maritime AIS and the maritime TBox. Earthquakes demo for "events on a map" |

Type names in a composed graph are qualified (`sales.Order`, `incident.Incident`) so two packs can load together. The IRI in `x-jsonld` is the stable id. The label stored in SQLite is the qualified name. Existing demos keep their current labels until a pack migration says otherwise; the shop demo is not renamed in the first slice.

`checkVersionBump` in `src/shacl/tbox.js` already treats a removed class or a newly required property as MAJOR. Packs use that. A dataset pinned to pack `1.2.0` refuses a MAJOR bump until the projection is updated.

### 4.2 Dataset projections

A projection is a flow that ends in the graph sink, plus a declaration of which pack version it satisfies. The studio already is the pipeline builder. The new piece is the declaration, not a new editor.

Rules:

- Upsert by `(type, key)` stays the write. A rerun updates the same object.
- Provenance stamps stay. A property records the source, the step, and the vintage that last wrote it.
- If the pack marks a point role, the projection fills it with native coordinates or with the centroid from `spatial_bin`.
- If the pack marks a measure, the projection emits `Measure` objects from `rollup` (key, time bucket, value), and carries the centroid when the key is a cell.
- SHACL mode for a pack in a shared deployment is `strict`. `warn` remains the local default so a demo still loads.
- Incremental sources store a watermark next to the flow: last key, last `updated_at`, or last file hash. HTTP poll and CDC already diff. The SQL source gains the same watermark. A full reload remains an explicit action.

One identifying field is the current mapper limit. The projection may name several candidate keys. The primary key still upserts. Extra keys become `SAME_AS` candidates that entity resolution confirms or rejects. That is how email and customer id can both identify a person without a silent merge.

### 4.3 Object sets

An object set is a saved definition, evaluated for a principal, and addressed by id.

```json
{
  "id": "incidents-this-week",
  "from": "incident.Incident",
  "where": [{ "prop": "status", "op": "eq", "value": "open" }],
  "geo": { "kind": "bbox", "value": [-77.2, 38.7, -76.8, 39.1] },
  "time": { "prop": "occurred_at", "from": "2026-11-30T00:00:00Z", "to": "2026-12-07T00:00:00Z" },
  "links": [{ "type": "LOCATED_AT", "direction": "out", "hops": 1 }],
  "order": { "by": "eventTime", "dir": "desc" },
  "limit": 500
}
```

Evaluation rules:

- The principal is applied first. Hidden objects and hidden properties never enter the set, including counts.
- `geo` and `time` hit indexes (§4.5). They do not scan the session.
- `links` is a capped traversal, the same caps as neighborhood expand.
- `order.by` may be a property or a stored algorithm run (`run:<id>`). A vector score may order a set once the existing embedding index returns ids. The score is a sort key, not a reason to load every vector into the request.
- Sets compose with `intersect`, `union`, and `subtract` of other set ids.
- A set has a version. A change log seq invalidates it. Materialized sets are a later optimization for sets that are expensive and read often. The first version computes them.

Today's neighborhood API, `nodesInBbox`, `gridCounts`, the filter scope, and the time slider are the pieces. The work is to make them one definition that a layout can name.

### 4.4 Layouts

A layout is the application. It is JSON, versioned, stored beside saved views, and shareable the way a view is shareable today (`/explore?layout=<id>`).

```json
{
  "id": "incident-desk",
  "pack": "incident",
  "selection": "shared",
  "time": "shared",
  "widgets": [
    { "kind": "map", "set": "incidents-this-week", "grid": { "kind": "h3", "resolution": 6 } },
    { "kind": "graph", "set": "incidents-this-week", "hops": 2 },
    { "kind": "table", "set": "incidents-this-week" },
    { "kind": "timeline", "set": "incidents-this-week", "time": "occurred_at" },
    { "kind": "stream", "set": "incidents-by-day", "category": "offense", "value": "count" },
    { "kind": "detail", "set": "incidents-this-week" }
  ]
}
```

Widgets:

| Widget | Binds to | Already on screen |
| --- | --- | --- |
| `map` | objects with a point or area role, plus an H3 grid of a set | MapLibre, clustering, H3/MGRS, shared selection |
| `graph` | a set expanded by hops, drawn with the current layouts and symbols | Sigma, focus scope, semantic zoom |
| `table` | the set as rows, masked by ABAC | Table panel |
| `timeline` | the set ordered by its time role | Time slider. A dedicated axis is new |
| `stream` | `Measure` objects: stacked area, category × time bucket × value | New. Data contract is the measure role. Drawing can be a small canvas or SVG in the existing page |
| `histogram` | one numeric or categorical property of a set | New, same binding |
| `detail` | the current selection | Details panel |

Selection, time window, and filter are properties of the layout, not of each widget. Changing the time window re-evaluates every set that declares a time clause. The graph pane receives the capped member list, not the aggregate.

The explorer stays the shell. Sigma, MapLibre, the layout worker, and the style config stay. A React rewrite is a possible later shell around the same layout document. It is not how the platform becomes data-agnostic. The style system, dark theme, search, clustering, and keyboard shortcuts are already in the explorer. Packs use them by shipping `style.json` and a symbol map.

### 4.5 Indexes and the read path

Two stores, two jobs:

| Store | Job |
| --- | --- |
| SQLite graph | Source of truth. Change log. Indexes for type, time, and H3 |
| Explore session | The working set for the open layout: the neighborhood on screen, the selection, the pins |

On every graph upsert, if `geoOf` returns a point, also store:

- `lat`, `lon` as numbers
- `h3` at the dataset resolution (default `GRID_RES.h3.default`, currently 3) and, when the layout asks, the parent cells via `cellToParent`

On every upsert with an `x-time` instant, store `event_time` as an integer epoch millis.

Indexes: `(label, event_time)`, `(label, h3)`, and a bbox structure. SQLite R-tree on `(lat, lon)` is enough for bbox. H3 equality serves the grid. Parent-cell totals are the Phase 1 hierarchy in [geo-tiling-plan.md](geo-tiling-plan.md): one fine aggregate in ETL, parents at low zoom, parent counts equal the sum of children.

`nodesInBbox` and `gridCounts` run against those indexes and return a cap plus `truncated`, as they do now. They do not iterate `service.items`. Stream heat from Flink stays behind the same source check it has today: a caller who cannot read every contributing source does not receive the aggregate.

The session subscribes to the change log for ids in the working set. A new incident in the current bbox can arrive as a delta. A million older incidents stay in SQLite.

Kùzu continues to mirror the change log for `/api/cypher` and `/api/ask`. Heavy Cypher runs on the mirror, under the existing read-only guard and the 30 second timeout. A later slice can give the mirror its own process so a long query does not share a lock with the sync. That slice waits until a real query is too slow on the indexed SQLite path.

Tiles wait for the measurements in geo-tiling-plan Phase 0. The preferred order there stays: H3 parents, then PMTiles for one named static layer, then live tiles only with an access test. A live tile is keyed by the principal, not only by z/x/y.

### 4.6 Markings, identity, and actions

**Identity.** OIDC is already the first item in the README next steps. It is a gate for any deployment past loopback. Map the issuer's roles and a clearance claim onto the users the access engine already has. Until that ships, the server stays on 127.0.0.1.

**Markings.** Type-level tags and clearance stay. Add an optional object property named by `x-marking`. The decision is: the object is readable when the principal clears the type and clears the marking. A missing marking uses the type's level. Aggregates use the same decision, so a cell count never includes an object the caller cannot open. Field masking is unchanged.

**Actions.** An action is declared on the pack:

```json
"x-actions": [{
  "name": "link_participant",
  "types": ["incident.Incident"],
  "needs": "write",
  "inputs": { "actorId": "base.Actor" },
  "effects": [{ "link": "PARTICIPATED_IN", "from": "$object", "to": "$input.actorId" }]
}]
```

Running it checks ABAC, checks SHACL on the result, writes through the graph change log, and appends an audit row (who, when, action, object ids, before/after). Sync-out, if configured, carries the change as it carries any other write. Actions do not open sockets to source databases. A downstream system sees the change because it already consumes the graph.

The first actions to implement are small and generic: link two objects, set a review status, attach a note. Domain packs add their own later.

### 4.7 Agents

Agents already retrieve from the graph and from the vector index, and a remote model already requires `export`. The change is the input. A question is answered against an object set the caller can read, not against a scan of every property. The set id is part of the trace. Hidden fields stay masked. This is a binding change in `src/agents/`, after object sets exist.

## 5. How the four use cases sit on the same screen

Each row is the same layout kinds. Only the pack changes.

| | Sales | Social | Incidents | Transport |
| --- | --- | --- | --- | --- |
| Objects | Customer, Order, Product, Location | Account, Post, Topic | Incident, Offense, Location, Actor | Facility, Movement, Route, Vehicle |
| Geo | Location point, or H3 of the store | Post point when the source has one | Incident point, H3 grid | Facility point, movement arc |
| Time | Order instant | Post instant | Occurred-at | Departure / arrival interval |
| Measure | Revenue and order count by day and by cell | Post count by topic and by day | Incident count by offense and by day | Movement count by facility pair |
| Graph question | Who buys what, stocked where | Who mentions whom, which topic | Who is co-present, which place repeats | Which facility connects which route |
| What we do not ship | Customer PII beyond the demo | Scraped posts | Any incident dataset | A second geospatial database |

The sales pack is the first one to extract, because the shop flow, the shop TBox, and the airport file already exist. The incident pack is the second, because the importer and the map demo already prove the shape, and because it forces object-level markings. Social and transport follow the same folders. Transport does not block the others: airports and vessels are packs on the base types, not the spine of the product.

## 6. Priority

Effort here means which subsystems move, not a calendar.

| Priority | Work | Why first |
| --- | --- | --- |
| P0 | Object-set definition evaluated with today's filter, time, and bbox, behind one id | Layouts and agents have something to bind to |
| P0 | H3 and time columns plus indexes on the SQLite graph. `nodesInBbox` and `gridCounts` use them. A test that a hidden object changes neither the points nor the cell count | This is the volume bug. Measure it the way geo-tiling-plan Phase 0 asks, and record the numbers there |
| P0 | `x-geo`, `x-time`, `x-measure` read by the map, the time slider, and a stream widget | Variety: a new type lights up the existing views |
| P1 | `ontology/packs/sales` extracted from the shop demo, and `ontology/packs/incident` with schema, style, and layout and no rows | Proves two packs, one shell |
| P1 | Layout document and `/explore?layout=`. Shared selection and time across map, graph, table, timeline, stream | The screen becomes data |
| P1 | OIDC mapped onto the existing users. Server stays loopback until that lands | Shared use |
| P2 | Object-level markings in the access engine, including aggregates | Mixed sensitivity inside one type |
| P2 | Three generic actions through the change log and the audit file | Write with a trail |
| P2 | SQL watermarks. Multiple candidate keys feeding `SAME_AS` and ER | Incremental variety |
| P3 | H3 parent hierarchy, then one static PMTiles layer, per the tiling plan | After the index is measured |
| P3 | Kùzu in its own process for heavy read-only Cypher. Vector score as an object-set order | After indexed SQLite is the read path |
| P3 | Materialized object sets, when a set's evaluation shows up in the timings | Only for sets that are hot |

Explicitly later, and not a substitute for the rows above:

- A new frontend framework. The layout JSON is the seam.
- A required FAISS (or any new vector engine). OpenSearch and the local vector store stay the embedding index.
- A SPARQL server. Spatial containment stays `spatial_join`. RDF export of the wiki stays as it is.
- Training a graph model on the request path. Algorithms that already run are the analysis tools. A model may rank a set later, offline, with a version and a checkpoint stored beside the pack.
- A compose file for databases this process does not run. Kafka, Flink, and OpenSearch already have setup scripts. Compose belongs with a split-process deploy, after OIDC.

## 7. Acceptance

A dataset is onboarded when all of these hold, with no change to widget code:

1. A pack version names its types, links, and roles, and `checkVersionBump` accepts the version.
2. A flow projects a sample onto those types and fills geo, time, and measure roles.
3. SHACL `strict` accepts the sample and rejects a fixture with a missing required property or an illegal link.
4. One layout opens map, graph, table, timeline, and stream on object sets from that pack.
5. A second pack loaded beside it is hidden by a type filter and, separately, by an access rule.
6. A principal who cannot read a type receives no objects of that type, and cell counts that omit them.
7. Re-running the projection updates the same ids (upsert) and moves `last_ingested_at`.
8. Above the focus threshold, the graph pane shows a neighborhood and the map shows indexed aggregates. The session does not contain every event.

## 8. First implementation slices

Small enough to review on their own. Each one leaves `npm test` green.

**Slice 1 — roles.** A reader over a TBox that returns the point, instant, and measure properties. `geoOf` uses the point role when the pack declares one, and falls back to `LAT_KEYS` / `LON_KEYS`. Unit tests for a declared role, a missing role, and a bad coordinate.

**Slice 2 — indexes.** Side table or columns written on upsert: label, id, lat, lon, h3, event_time. R-tree or an equivalent bbox lookup. `geo-queries.js` reads it for bbox and grid. Test: 100k synthetic points, bbox returns the cap, hidden label contributes 0. Record the timing in `docs/geo-tiling-plan.md` Phase 0.

**Slice 3 — object sets.** JSON definition, evaluate for a principal, HTTP `GET/POST /api/explore/sets`. Neighborhood, bbox, and time are clauses. Test the access omission and the cap.

**Slice 4 — sales pack folder and one layout.** Move nothing that the demo needs in order to boot. The pack references the existing shop schema until the qualified names are migrated. Layout opens the retail graph on the existing explorer.

**Slice 5 — stream widget.** Bound to `Measure` rows from a rollup. One category, one value, time on the x-axis. Fixture from the shop orders.

Slices 1–3 are the platform. Slices 4–5 are the proof that a second dataset can follow the same path.

## 9. What this plan will not do

- It will not rename the running shop demo in the same change as the index.
- It will not vendor incident, social, or customer data.
- It will not put secrets, tile keys, or model keys in a pack.
- It will not weaken ABAC to make a demo easier to share. Aggregates follow the same principal as rows.
- It will not start a live tile endpoint before the access test in the tiling plan.
