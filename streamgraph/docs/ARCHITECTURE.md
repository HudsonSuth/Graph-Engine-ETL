# StreamGraph architecture: Palantir-lite

**Status:** direction, plus the slices this file marks as delivered. Dataset lineage, pipeline run history, and dataset versions are in the embedded store. The other layers below are the target. They are not built here except where this file names code that already runs.

**Read this with:** [data-agnostic-platform.md](data-agnostic-platform.md) (object sets, packs, indexed map — a plan, not runtime), [geo-etl.md](geo-etl.md) (bin, join, rollup, the provenance stamp), [quality-incremental.md](quality-incremental.md) (expectations and cursors), [versions.md](versions.md) (dataset versions, diff, pin, restore), [SPEC.md](SPEC.md) (exploration behavior), and the StreamGraph [README](../README.md) (what the process actually does today).

This is the layered shape, in our own words, of the kind of system Palantir Foundry and Gotham separate into pipelines, an ontology, a security model, and applications. It is not a copy of either product and it does not vendor either one. The behavior spec still rules. This file says where the code is, where it is thin, and the order to thicken it.

The December 2026 platform plan left a SPARQL server off the path on purpose: spatial containment stays `spatial_join`, and the wiki RDF export stays what it is. This direction does not reverse that. AllegroGraph, if an operator runs it, is an optional sidecar for RDF and SPARQL. It is not the graph of record, it is not bundled, and this process does not start it. The read adapter and the sink are in this tree. How to run the Free Edition, the env vars, and the backend selector are in [allegrograph.md](allegrograph.md).

## Current state

One Node process. The working graph is embedded SQLite (`node:sqlite` in `src/graph.js`). The server binds to `127.0.0.1` unless `HOST` is set. There is no login. The person at the machine is the owner.

```mermaid
flowchart LR
  subgraph now [What runs today]
    sources[Sources: file, http, kafka, sql, cdc, documents, wiki]
    pipe[Pipeline in src/flow.js]
    tbox[TBox plus SHACL off / warn / strict]
    sqlite[(SQLite working graph)]
    sync[Sync-out]
    explore[Explorer, map, Q&A]
  end
  sources --> pipe --> sqlite
  tbox -.-> pipe
  sqlite --> sync
  sqlite --> explore
  sync --> neo4j[Neo4j or Memgraph, not bundled]
  sync --> pg[Postgres]
  sync --> kafka[Kafka]
  sync --> os[OpenSearch]
  sqlite --> kuzu[Kuzu mirror, optional]
```

### 1. Data integration

`src/flow.js` is the pipeline. Sources are file, HTTP poll, Kafka, SQL (one shot), polling CDC, a documents folder, and a Markdown wiki. Transforms are map, rename, filter, cast, normalize, `spatial_bin`, `rollup`, `spatial_join`, and the LLM steps. The sink is the graph mapping: label, key, props, edges. Upsert is by `(label, key)`.

Sync-out (`src/syncout/`) copies the change log to Neo4j, Memgraph, Postgres, Kafka, Kùzu, or OpenSearch. StreamGraph does not bundle or start Neo4j. Neo4j Community is GPL and stays a program you run yourself. Kafka and OpenSearch are optional and are not configured by this document.

There is no dataset branch and no transaction around a whole flow. A flow can store a per-source cursor, described under Quality gates and incremental runs. The SQL one-shot source still reads its table; a timestamp cursor on that step drops rows already past the watermark. CDC keeps its in-process `updated_at` watermark and can persist a timestamp cursor the same way. HTTP poll and CDC already diff. A re-poll with no cursor still appends a change-log row because `last_ingested_at` changes. That is called out again under gaps.

### 2. Ontology

Four versioned TBoxes live in `ontology/`: maritime, shop, sanctions, and fibo (`version` is semver). The FIBO TBox is `1.1.0` and covers the EDGAR, FDIC, and FFIEC slices added to that demo. `src/shacl/` compiles `$defs` to SHACL with `rdf-validate-shacl` and checks `x-edges` for relationship domain and range. Ingest selects a TBox from the flow name (`retail-knowledge-graph` selects shop), from `STREAMGRAPH_TBOX`, or from the server `tbox` option. A graph with no TBox mapped is not checked.

Modes are `off`, `warn` (the default), and `strict`. `enforce` is `strict`. In `warn` the write proceeds and the violation is kept. In `strict` the node or edge is not written. `GET /api/shacl` on the existing server returns the report. `node src/shacl/report.js --demo shop` prints a strict audit and does not listen.

That check is also the type system for objects. `src/objects.js` reads the same TBox: each `$defs` entry is an object type, each property keeps its type, required flag, and cardinality, and each `x-edges` entry is a link type between object types. An object read is a view of the SQLite row. It returns the typed properties, the links the TBox allows, the provenance stamp, and the valid-time history. An unknown type and a link the TBox does not allow are left out. `GET /api/objects/*` is on the existing server, which binds to `127.0.0.1`. `node src/objects-cli.js` reads a graph file and does not listen. The studio explorer, map, and Q&A read through that view. Details are in [objects.md](objects.md). How to open the screens is under [Studio screens](#studio-screens).

An action is a declared write against those types. The built-in actions are `create`, `set`, `addLink`, and `removeLink`. A schema may add more under `x-actions`, each with a parameter schema, preconditions, and effects. Applying one checks the actor with the existing ABAC engine (`write` on the type; the actor is a local name, and there is no login on this path), checks preconditions, and checks the result with the current SHACL mode. `strict` writes nothing when the result violates a shape. `warn` writes and keeps the violation. `off` does not check. A declared expectation uses the same block/warn gate as a flow: a block writes nothing and mints no dataset version.

A successful action opens a pipeline run and upserts through `GraphStore`, so the change log, the provenance stamp, bitemporal history, and a dataset version are the ones ingest already uses. The server then runs the sync-out cycle. The action does not write a sink itself. Every attempt that is not a dry run appends an audit row: action, parameters, actor, time, before and after, run id, and result. A denial leaves the graph unchanged and records `allow: false`. `GET /api/actions/audit` and `node src/actions-cli.js` read that log. A dry run reports the plan and writes nothing. Agent `graph_upsert` and wiki draft writes are not this action. Wiki graph-to-file write-back stays off. Details are in [actions.md](actions.md).

The platform plan's packs (`x-geo`, `x-time`, `x-measure`) are the intended way to grow the same JSON Schema. They are not on disk. `x-actions` is read when a TBox declares it.

### 3. Storage

| Store | Role today | Bundled? |
| --- | --- | --- |
| SQLite `GraphStore` | Graph of record. Nodes, edges, change log, epoch. Run history is a table in this same file | Yes, in-process. No native addon |
| Kùzu | Optional read-only Cypher mirror for `/api/cypher` and `/api/ask`. Started only with `--kuzu` or `KUZU_DB` | The `kuzu` package is a dependency. A database file is not shipped |
| Neo4j, Memgraph | Sync-out targets. Bolt, password from the environment, not from this repo's config | No. Not started here |
| Postgres, Kafka, OpenSearch | Sync-out and search. OpenSearch tests skip when it is not running | No |
| AllegroGraph | Optional RDF/SPARQL sidecar. Read adapter and sink only. The server is not in this tree | No. Must stay that way. Setup is [allegrograph.md](allegrograph.md) |

AllegroGraph is the optional RDF/SPARQL sidecar. This repository does not vendor the server, ship a native client for it, open a port for it, or start it. SQLite remains the graph of record either way. A sidecar that disagrees with SQLite is a replica, not a second truth. The read path, the sink, and the env vars are in [allegrograph.md](allegrograph.md).

### 4. Lineage and versioning

Per-node provenance has been in the graph since the geo ETL work. With `provenance` omitted or `true`, the sink writes:

| Prop | Meaning |
| --- | --- |
| `source_step`, `source_type`, `source_ref`, `source_vintage` | Last writer. The source step that produced the record |
| `ingested_at` | First write only. A later upsert does not move it |
| `last_ingested_at` | This write. It moves on every upsert, including a re-poll of the same bytes |
| `source_run` | Last writer. The pipeline run id of this upsert |
| `source_runs` | Every run id that has upserted this row, oldest first |

`provenance: false` writes none of those. A mapping that names one of the fields still writes the mapped value. Endpoint nodes created only because an edge needed them are not stamped. Sync-out copies whatever props the graph already has. It does not keep its own create-only column.

What this slice adds, in the same SQLite file, is one **run record** per `Pipeline` execution (`runOnce`, or `start` until `stop`):

- run id (the same id LLM steps already put on a run)
- flow id (`flow.id`, else `flow.name`) and a SHA-256 of the flow definition
- start and end, and status `running`, `succeeded`, or `failed`
- input sources with fingerprints (file bytes hashed; other sources hash the locator, because the payload is not snapshotted)
- output graph targets (`embedded`, or the SQLite path)
- counts written
- SHACL mode and the violation and rejection counts for that run

A failed run is kept, including a run that throws (a missing file), a run that `strict` SHACL refuses, and a run that a block gate stops. `GraphStore.clear()` wipes nodes, edges, the change log, bitemporal versions, the dataset-version index, and the incremental checkpoint and watermarks. It does not wipe run records.

The flow hash covers id, name, kind, provenance, steps, and links. When a flow declares them, expectations, incremental settings, and markings are part of the hash too. A flow that declares none of those hashes as before. The hash ignores `baseDir` and live driver handles such as a PGlite instance. Two runs of an unchanged definition share a hash. A changed step does not. A changed file does not change the hash. It changes the input fingerprint. That fingerprint, with the cursors and the TBox version, is what the dataset version id is made of.

Querying lineage does not add a service. `node src/lineage-cli.js --graph <file> runs|run <id>|node <id>|asof <id>|versions|version <id>|diff <a> <b>|pin <id>|restore <id>|prune` reads the file and does not listen. `GET /api/lineage/runs`, `/api/lineage/run?id=`, `/api/lineage/node?id=`, `/api/lineage/asof`, `/api/lineage/versions`, `/api/lineage/version`, and `/api/lineage/diff` are routes on the existing server, which binds to `127.0.0.1`. Pin, restore, and prune are `POST` on that same server. They go through the same access check as the rest of `/api/` (admin for these). The node query returns the runs whose ids are on the stamp, and each run's inputs. The run query returns the nodes and edges currently stamped with that run. With `provenance: false` the run row still exists and the node lists are empty, because there is no stamp to follow.

`source_step` and `source_ref` are still last-writer. The run list is the part that remembers more than the last write. "Which sources produced this node" is the inputs of those runs, not a union stored on the node.

Valid time is separate from those stamps. A node or edge mapping can name the source fields for `valid_from` and `valid_to`, or a single event time. A missing bound stays open. Ingest time is not used to fill it. When a later write changes properties or validity, the previous version is appended in this same SQLite file with `tx_from`, `tx_to` and the run id. A re-load that only moves `last_ingested_at`, `source_run` or `source_runs` does not append a version and does not append a change-log row. `node src/lineage-cli.js asof` and `GET /api/lineage/asof` read a node, an edge, or its neighborhood as of a valid time, a transaction time, or both. Neo4j sync-out stays the current row. The AllegroGraph sink copies `valid_from` and `valid_to` as `xsd:dateTime` triples (`schema:validFrom`, `schema:validThrough`). The model is [temporal.md](temporal.md).

A dataset version is minted when a run succeeds and its quality gates did not block. The id is the SHA-256 of the flow hash, the input fingerprints, the source cursors, and the TBox id and version. An identical re-run resolves to that id and appends its run id, including a resume chain. A failed, blocked, or interrupted run does not mint one. The version row stores the parent version, those run ids, the counts, and the gate and SHACL results. Each member is `(kind, id, tx_from)`: `temporal_current` while that fact is still current, and the `temporal_versions` row with the same `tx_from` after a later write archives it. The props are not copied. Diff, pin (a tag such as `demo-2026-12` pins the version), restore, and retention are in [versions.md](versions.md). Restore writes a new run through the graph change log so sync-out, including Neo4j and AllegroGraph, sees the same upserts and deletes. It does not delete temporal rows. Retention is off unless the flow sets `retention.datasetVersions.enabled`. A pinned version is never pruned. `GraphStore.clear()` drops the version index with the temporal rows it points at. Run records stay.

## Quality gates and incremental runs

Two batch controls sit on the same run record. Neither runs unless the flow asks for it.

**Expectations** are declared on the flow, one object per check, each `warn` or `block`. The checks are row or node counts, change against the previous succeeded run, null or empty rate, uniqueness, allowed values, numeric ranges (latitude and longitude included), referential integrity of edges, and source freshness. A block gate is decided after the batch is read and before any sink write. The graph, the change log, and anything that tails the change log stay as they were. Warn records the miss and writes. The result list is on the run, so `node src/lineage-cli.js` and `GET /api/lineage/run` show it. No new listen address. How to declare them is in [quality-incremental.md](quality-incremental.md).

The maritime flow (`demo/maritime/flow.json`) and the sanctions loader (`explore/demos/registry-sanctions/flow.json`, applied in `materialize` before the first upsert) use counts, ranges, and freshness taken from the files those loaders actually read.

**Incremental runs** store a cursor per source on the run and in `source_watermarks`: max timestamp, HTTP ETag, Last-Modified, file fingerprint, or ndjson line offset. The next run emits only what is past that cursor. An unchanged fingerprint or a 304 is a no-op: no upsert, so `last_ingested_at` does not move. `runOnce({ fullRefresh: true })` ignores the cursor and reads the whole source. `incremental.batchSize` commits source records in batches and stores the rollup accumulators in `run_checkpoints`. A run stopped after a committed batch (`stopAfterBatches`, or a kill at that boundary) stays `interrupted`. The next run of the same flow hash resumes from that batch, restores the rollup state, and sets `resumedFrom` to the original run. Replaying a committed batch would add the rollup twice. Upserts stay keyed by `(label, key)`, so a replayed node does not become a second node. `GraphStore.clear()` drops checkpoints and watermarks with the graph. It does not drop run records.

Scheduling is not part of this. Neither is writing the graph back out as markdown.

### 5. Security markings

`src/abac/` is an embedded attribute engine. Users have a role and a clearance from 0 to 3. Types have tags (`pii`) and a level. Fields have a sensitivity, and an unreviewed field needs clearance 3. Rules allow or deny `read`, `query`, `export`, `sync-out`, `admin`, and `edit`. Default is deny. A deny wins. Hidden values are `[hidden]`. A hidden key becomes a stable pseudonym. The same check covers Explore, CSV, the advanced API, and sync-out. Decisions are explained and appended to `data/audit.ndjson`. Optional OPA is off unless configured, and a failure there denies.

On top of that, a marking can sit on an object type, one object, or one property. The catalog is `PUBLIC`, `INTERNAL`, `PII`, `DEMO_ONLY`, plus ids declared on the flow or the TBox. The viewer clearance is a local string (`PUBLIC` when unset). An unknown id is hidden. Reads of objects, lineage as-of, explore (and the MCP tools on that guard), graph tools, search, and the Neo4j, AllegroGraph, and merged adapters use the same filter. A marked property the clearance cannot open is `[redacted]`. The stamp `marking` and `property_markings` is what history, dataset versions, and sinks keep, including as triples on the AllegroGraph path. `setMarking` and `setPropertyMarking` are audited actions. `DEMO_ONLY` is omitted from CSV, Cypher, and backup unless the export is explicitly a demo. There is no login, so none of this is a boundary against another person on the network. The bind stays loopback. The declaration and the reads are in [markings.md](markings.md).

The separate `abac/` project at the repo root is a Kafka authorizer stack (Neo4j, OPA, Flink). It is not the engine inside StreamGraph.

### 6. Entity resolution

Two different things share the name.

The mapping upserts by `(label, key)`. Two sources that emit the same key land on one node. That is the only identity rule inside a flow. One key per type. Email and customer id cannot both be the key. Accepting a reviewed link does not merge those keys.

`explore/er/` is a sidecar matcher. Splink (MIT, the studio default) or Duke (Apache-2.0, optional) proposes pairs with a score and a why. A person reviews them (Same thing / Not the same). The property list is the ER config, not the TBox. Splink stays the default. This direction does not add a second matcher and does not vendor a copyleft ER library.

A Splink result can also be stored as a pending proposal in the working graph, with the probability, the compared fields, the source records, and the run id. It is not an edge. Accept, reject, and defer are actions, so they are audited. Accept writes a typed link that names the proposal and the reviewer. Reject remembers the pair until the compared values change. Auto-accept is off unless a threshold is set. The queue is filtered by the same clearance as markings. The CLI and `/api/review/*` are in [review.md](review.md).

### 7. Applications

| App | Where | What it does today |
| --- | --- | --- |
| Studio | `public/`, `src/studio/`, `src/apps.js` | Guided pipeline, access rules, sync-out, and the object screens below. Loopback. The header shows the server clearance |
| Graph explorer | `explore/` | Sigma, layouts, saved views, expand, path, algorithms. The studio Objects tab reads typed objects. The canvas still reads the explore session |
| Map | Studio **Explore → Map**, and `explore/client/map.js` | The studio map plots `lat`/`lon` from the typed object read, with type, property, and as-of filters. It does not load tiles. MapLibre in the graph explorer still walks the session for bbox and grid counts |
| Q&A | Studio **Search and ask**, `/api/studio/apps/answer`, graph tools in `src/agents/` | Answers cite the object id and the run. A property above the clearance is `[redacted]`. Document Q&A and `/api/ask` (Kùzu, when it is on) are unchanged. Agents stay off until `agents.enabled` |

The studio object view shows the runs that wrote the selected object, and links to `/api/lineage/node`. A dataset version that contains the object can be selected. The graph-explorer canvas does not take an object set id.

## Target

```mermaid
flowchart TB
  subgraph integrate [1. Integration]
    src[Sources and CDC]
    flow[Flow: clean, bin, join, rollup, map]
  end
  subgraph ontology [2. Ontology]
    schema[TBox plus SHACL]
    objects[Typed objects and links]
    actions[Actions with an audit trail]
  end
  subgraph storage [3. Storage]
    sql[(SQLite graph of record)]
    neo[Neo4j sync-out, external]
    ag[AllegroGraph SPARQL sidecar, optional and external]
  end
  subgraph govern [4 to 6. Governance]
    lin[Run history and dataset versions]
    mark[Markings and property access]
    er[Splink resolution, reviewed]
  end
  subgraph apps [7. Apps]
    ex[Graph explorer]
    map[Map]
    qa[Q&A]
  end
  src --> flow --> schema --> sql
  objects --> sql
  actions --> sql
  sql --> neo
  sql -. replica .-> ag
  flow --> lin
  sql --> mark
  sql --> er
  sql --> ex
  sql --> map
  sql --> qa
  lin --> qa
```

The solid boxes that already exist are the sources, the flow, the TBox check, typed objects and actions on that TBox, SQLite, Neo4j as an external sync-out, Splink as a sidecar, the studio explorer, map, and Q&A on those objects, dataset versions on the run log, object and property markings, and reviewed Splink links. The AllegroGraph replica is the outline. The dotted edge is the sidecar: it never becomes the store the apps read as truth.

A new subject arrives as a pack, the way [data-agnostic-platform.md](data-agnostic-platform.md) describes: a schema, a flow that projects into it, and a layout of the existing explorer and map. This layering does not add a second UI toolkit to get there.

## Roadmap

Effort here is which code moves and how it is tested. Not a calendar.

| Phase | Ships | How it is tested | State |
| --- | --- | --- | --- |
| A. Run history | A run row per execution. `source_run` / `source_runs` on the existing stamp. CLI and `/api/lineage/*` on `127.0.0.1` | `test/lineage.test.js`: success, failure kept, a node attributed to the run that wrote it and not a different run, `provenance: false` leaves no stamp, an unchanged flow keeps its hash. `test/wrong-lineage.test.js` reruns that file with `STREAMGRAPH_LINEAGE=wrong` (wrong run id, failed runs dropped) and must fail | This change |
| B. Typed objects | A read of objects and links from the TBox the ingest check already uses. No new schema language. Properties keep type, required, and cardinality. `GET /api/objects/*` and `node src/objects-cli.js` on the existing loopback server | `test/objects.test.js`: shop, maritime, and sanctions round-trip. An unknown type and an illegal edge are left out. A read returns typed properties, links, the provenance stamp, and valid-time history. `test/shacl.test.js` still rejects an unknown label and an illegal edge at write time. `test/wrong-shacl-open.test.js` still fails when unknown labels are ignored | Delivered. [objects.md](objects.md) |
| C. Actions | `create`, `set`, `addLink`, `removeLink`, plus optional `x-actions`. Parameter schema, preconditions, SHACL in the current mode, and a block gate before any write. The write is a pipeline run through the change log and sync-out. Append-only audit. Dry run writes nothing | `test/actions.test.js`: an allowed actor is named in the audit, a denied actor leaves the graph unchanged and the allow bit false, SHACL `strict` writes nothing, a block gate mints no version, the change log carries the write, and a sink is not called except by sync-out. `test/wrong-actions.test.js` must fail when a sink is written directly or a rejection skips the audit row | Delivered. [actions.md](actions.md) |
| D. SPARQL sidecar | Read adapter and sink for an AllegroGraph the operator already runs. Not bundled, not started, not bound to a new interface. `source_run` and `source_runs` are written with the other provenance props | Contract tests against a local mock SPARQL endpoint, so CI does not need AllegroGraph. Read-only, injection, direction, and triple mapping. `test/wrong-sparql.test.js` must fail when updates are allowed or edge direction is dropped. No listen address other than loopback. SQLite stays authoritative if the sidecar is down | This change. Setup, env vars, and the backend selector: [allegrograph.md](allegrograph.md) |
| E. Dataset versions | A version id is the flow hash plus the input fingerprints, the cursors, and the TBox version. A rerun of the same bytes is the same version. A blocked or failed run mints none. Diff, pin, and restore use the lineage CLI and `/api/lineage/*` | `test/versions.test.js`: the id is stable, and it moves when the flow, the inputs, the cursors, or the TBox change. Failed and blocked runs mint nothing. Diff, restore (current state matches, the run is kept, history rows stay), and pin-survives-prune. `test/wrong-versions.test.js` must fail when the id ignores fingerprints or restore deletes history | Delivered. [versions.md](versions.md). Entity as-of is the bitemporal row, not this id |
| Bitemporal | Valid time on a node or edge mapping. Transaction time on each kept version. As-of on the lineage CLI and `/api/lineage/asof` | `test/temporal.test.js`: source time rather than ingest time, history on change, no history and no change-log row on an unchanged reload, as-of on both axes, strict SHACL rejects `valid_from` after `valid_to`, `provenance: false` leaves the stamp off. `test/wrong-temporal.test.js` must fail when valid time is copied from ingest time or history is overwritten | This change. [temporal.md](temporal.md) |
| F. Markings | A marking on a type, an object, or a property, from the flow or the TBox, and settable by `setMarking` / `setPropertyMarking`. Clearance is a local string, default `PUBLIC`. Unknown ids are hidden. The same filter covers objects, as-of, explore and its MCP tools, graph tools, search, and the Neo4j, AllegroGraph, and merged reads. Marks are stamped onto the node so history, dataset versions, and sinks keep them. `DEMO_ONLY` is omitted from a non-demo export | `test/markings.test.js`: a property above the clearance is `[redacted]` on the object read and on as-of, search, tools, and explore; neo4j, allegrograph, and both redact the same way; an unknown id is hidden; a non-demo export omits `DEMO_ONLY`; an action audits the change and the previous mark stays in history; a flow stamp survives the mapping. `test/wrong-markings.test.js` must fail when a marked property leaks on the object read or `DEMO_ONLY` is exported | Delivered. [markings.md](markings.md) |
| G. Resolution on the ontology | Splink stays the default. A candidate is a pending proposal (probability, compared fields, source records, run id), not an edge. Accept, reject, and defer are actions from phase C. Accept writes a typed link that names the proposal and the reviewer. Reject is remembered until the compared values change. Auto-accept is off unless a threshold is set. The queue is filtered by the phase F clearance. Keys are not merged | `test/review.test.js`: a planted Splink pair is proposed and is not an edge; accept links it and the audit names the reviewer; reject does not link and a rerun skips the same inputs; defer stays queued; auto-accept stays off; a low clearance does not see a marked compared value. `test/wrong-review.test.js` must fail when candidates are written as edges or the decision skips the audit. The Duke E1 threshold is unchanged | Delivered. [review.md](review.md) |
| H. Apps on the same objects | The studio explorer, map, and Q&A read typed objects. A selected object shows the runs that wrote it, valid-time history, a dataset version, and the actions. The review queue accepts, rejects, or defers a Splink proposal. Clearance is shown and applied on the server | `test/apps.test.js`: a marked property is `[redacted]` on the object route and on ask; the map as-of returns the coordinates that were valid then; provenance on cites the run id and provenance off does not; the review queue shows probability and compared fields; a dry run writes nothing. `test/wrong-apps.test.js` must fail when `STREAMGRAPH_APPS=wrong` (the object route returns the raw property, or the map ignores as-of) | Delivered. [Studio screens](#studio-screens) |
| I. Quality gates | Expectations per dataset or entity: count, change versus the previous run, null rate, uniqueness, allowed values, ranges, edge endpoints, freshness. `warn` or `block`. Block writes nothing | `test/quality-incremental.test.js`: each gate in warn and block, a block that leaves the graph and the change log untouched, maritime and sanctions expectations taken from their loaders. `test/wrong-etl-gaps.test.js` fails when a block writes | Delivered. Declaration: [quality-incremental.md](quality-incremental.md) |
| J. Resumable incremental | Per-source cursor and batch checkpoints. Resume continues after the last committed batch and links `resumedFrom`. Full refresh. Rollup state is restored | Same file: only new rows, unchanged source is a no-op, full refresh, kill-and-resume matches one clean run. The wrong build re-applies the committed batch and the rollup totals move | Delivered |

Phase H is the studio screens on these objects. The platform plan's layouts stay the geospatial sequence. This table is the governance sequence. Neither one replaces the other. A change should say which row it is closing.

## Studio screens

The explorer, the map, Q&A, and the Splink review queue are tabs on the studio that is already there. They call `src/apps.js` on the same server. That server binds to `127.0.0.1`. Nothing in these screens loads a map tile or a script from another host.

From a fresh clone:

```
git clone https://github.com/HudsonSuth/Graph-Engine-ETL.git
cd Graph-Engine-ETL/streamgraph
npm ci
npm start
```

`npm start` is `node explore/combined.js demo/flow.json`. Open http://127.0.0.1:8080 . Do not set `HOST`. The flow name `retail-knowledge-graph` selects the shop object types. The graph is empty until a run. To start that same studio with the sample shop data flowing:

```
npm run demo:combined
```

That is `node explore/combined.js demo/flow.json --demo --run`.

The header shows **Clearance** and the value the server is using. That is `PUBLIC` unless the flow, `STREAMGRAPH_CLEARANCE`, or the server `clearance` option sets another string. The browser does not decide what is hidden. A property above the clearance comes back as `[redacted]`. An object above the clearance is left out of the list, the map, the answer, and the review queue.

- **Explore → Search and ask.** The question builder is unchanged. When a TBox is selected, the cells and the citations come from the typed object read. **Ask about objects** answers a phrase the same way. Each citation is an object id and, when provenance is on, the run id.
- **Explore → Objects.** Pick a type, search, and open an object. The page shows typed properties, linked objects, provenance (source, run, ingested at), and valid-time history. **As of** re-reads the object at that time. **Dataset version** re-reads it at the transaction time of a version that contains it. **Lineage for this object** opens `/api/lineage/node`. **Preview** is a dry run of an action. **Apply** runs it. The audit list is the rows for that object.
- **Explore → Map.** Objects whose type has `lat` and `lon`, or `latitude` and `longitude`, are drawn from the typed object read. Filter by type and by one property, and set an as-of time. A point that did not exist then is omitted. No tile server is contacted.
- **Explore → Review.** Pending Splink proposals show the match probability, the compared fields, and the match run. Accept, reject, and defer are the reviewed-link actions.
- **Explore → Drafts.** An editor opens a named draft, edits a copy-on-write overlay, and submits it. **Draft review** shows the property-level diff. **Audit trail** lists who drafted, who approved, and the comment. Details are in [drafts-and-approval.md](drafts-and-approval.md).

`STREAMGRAPH_APPS=wrong` returns raw properties on the object route and ignores as-of on the map. `test/wrong-apps.test.js` requires `test/apps.test.js` to fail in that mode.

## Gaps, including ones this slice does not close

These are in the code today. Naming them here is so a later phase does not pretend they are already handled.

- **DNS-rebinding gap on `spatial_join`.** `src/geo-join.js` resolves the host and refuses loopback, private, and link-local answers before the request. The connection then uses the hostname. A resolver that changes its answer in that gap is not pinned. `allowPrivate` does not close it.
- **Symlink path escape.** `config.path` is checked lexically against the flow directory. There is no `realpath`. A symlink inside the directory can point outside. `allowOutside` is a separate, explicit opt-in for paths that already fail the lexical check.
- **Re-poll of the same fact.** Without a cursor, `last_ingested_at` still moves, and a new run still appends `source_runs`. That write does not append a change-log row and does not append a version. A change to any other property, or to valid time, does both. A fingerprint cursor or an HTTP 304 emits nothing, so the stamp stays put. `source_runs` still does not grow when the same run writes the row twice.
- **Last writer on source fields.** Two sources in one run leave `source_step` and `source_ref` from whichever record arrived last. The run's input list has both sources. The node does not.
- **Lineage scan.** "What did this run write" walks the nodes and edges currently in the store. There is no index from run id to row. A cleared graph still has the run row and the counts, and it no longer has the nodes.
- **Fingerprint timing.** File bytes are hashed when the run starts. A continuous run that appends to the file after `start` does not update the fingerprint. SQL, HTTP, and Kafka fingerprints are the locator, not a snapshot of the payload.
- **Unstamped endpoints.** A node created only to hold the end of an edge has no run id. A later mapped upsert does not backfill `ingested_at`.
- **No login, loopback only.** Markings and lineage are not a network boundary. Do not set `HOST` to expose them.
- **Entity as-of is not a dataset version.** `asof` reads one node or edge and its neighborhood at a valid time and a transaction time. The dataset version id is the flow hash, the fingerprints, the cursors, and the TBox version. Restore sets the current graph to that version by writing a new run. It does not delete temporal rows. The operations are in [versions.md](versions.md).
- **AllegroGraph the server stays outside this tree.** The optional sidecar is [allegrograph.md](allegrograph.md). Do not vendor the server, add a native client, or open a listen socket for it.
- **Session-sized geo reads.** `nodesInBbox` and grid counts still walk the explore session. The platform plan's indexes are the fix. The studio Map tab does not use that walk: it reads typed objects. Lineage does not touch that path.
- **One key per type.** A reviewed link does not merge keys. Silent merges by a second key are not a feature.

## What this line of work will not do

- It will not vendor Neo4j, AllegroGraph, Kafka, or OpenSearch, and it will not change how the Neo4j password or `initial.dbms.default_database` is handled.
- It will not add a dependency whose license is GPL, AGPL, LGPL, or SSPL, and it will not add a native addon. The run history uses `node:sqlite` and `node:crypto`, which are already in the process.
- It will not open a new listen address. The lineage routes ride the server that already binds to `127.0.0.1`.
- It will not copy Foundry or Gotham types, marks, or APIs. The names in this file are the ones the code already uses, plus the layers above.
