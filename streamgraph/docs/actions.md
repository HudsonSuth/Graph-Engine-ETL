# Actions

An action is a declared write against an object type. It does not edit a sink, a source file, or the wiki. A successful action opens a pipeline run and writes through `GraphStore`, so the change log, the provenance stamp, bitemporal history, quality gates, and dataset versions are the ones a flow already uses. The server then runs the sync-out cycle. That cycle is what copies the change log to Neo4j, AllegroGraph, or any other configured sink.

The actor is a local name (`owner`, `analyst`). There is no login and no OAuth on this path. The existing ABAC engine decides `write` on each type the action names. A type is registered on that check the way the studio registers a type that has just appeared, and the decision stays default-deny. An admin may write. An analyst may not. A denied attempt does not change the graph, and the audit row has `allow: false`.

## Action types

Four actions are always available.

| Action | Parameters | Preconditions |
| --- | --- | --- |
| `create` | `type`, `key`, `properties` | The type is in the TBox, the object is absent, and every property is declared on the type |
| `set` | `type`, `id`, `properties` | The object exists, and every property is declared |
| `addLink` | `type`, `from`, `to`, optional `properties` | Both objects exist. `from` and `to` are `{ "type", "id" }` |
| `removeLink` | `type`, `from`, `to` | The link exists |

`id` may be the business key or `Type:key`.

A TBox may add actions under `x-actions`. A caller may also pass `declarations`. A declared action names one object type, a parameter schema, preconditions, and effects. Effects are `create`, `set`, `addLink`, and `removeLink`. A string `$name` in an effect is that parameter. Built-in names cannot be redeclared.

```json
{
  "name": "promote",
  "object": "Customer",
  "parameters": { "id": { "type": "string" }, "tier": { "type": "string" } },
  "preconditions": [
    { "op": "exists" },
    { "op": "property", "name": "tier", "equals": "silver" }
  ],
  "effects": [{ "op": "set", "properties": { "tier": "$tier" } }]
}
```

Precondition `op` is one of `known-type`, `exists`, `absent`, `declared-properties`, `property` (`equals` or `in`), `endpoints-exist`, `link-exists`, or `link` (`type`, `from`, `to`, `exists`).

## Checks before a write

Order, after the actor name is accepted:

1. ABAC `write`. A denial stops here.
2. The parameter schema, then the preconditions. A miss is `rejected-precondition`. The graph is unchanged.
3. Expectations, when the action or the call declares them. They are the same gates as a flow (`warn` or `block`). A block is `blocked`: a run row is stored, nothing is written, and no dataset version is minted.
4. SHACL, in the mode already on the graph (`off`, `warn`, or `strict`). `strict` is `rejected-validation` and writes nothing. `warn` writes and keeps the violation. `off` does not check. An illegal link is a SHACL failure, not a silent extra edge.

## What a success writes

The run id is stamped with `ingestStamp`, including `source_run` and `source_runs`. The upsert and delete go through `GraphStore`, which appends the change log and, when the fact changed, the previous bitemporal version. `finishRun` stores the run and, because the run succeeded, mints or reuses a dataset version. The version id includes a fingerprint of the parameters, so the same parameters reuse the id and a different value mints another. The flow id is `action:<tbox>:<action>`.

On the server, `sync.cycle()` runs after that. The CLI has no sink. A later sync-out cycle reads the same change log.

## Audit

Every attempt that is not a dry run appends one row in `action_audit` in the same SQLite file. Rows are not updated or deleted. `GraphStore.clear()` leaves them, as it leaves pipeline runs.

| Field | Meaning |
| --- | --- |
| `action`, `parameters`, `actor`, `at` | What was asked, and the local name |
| `before`, `after` | The typed values that would change, per object or link |
| `runId` | The pipeline run. Null when the attempt was rejected before a run |
| `result` | `applied`, `rejected-precondition`, `rejected-validation`, `denied`, or `blocked` |
| `allow` | The ABAC bit. False on a denial |

## Dry run

`dryRun: true` or `--dry-run` runs the same checks and returns `would-apply` (or the rejection) plus `changes`. It does not write the graph, a run, an audit row, or a sink.

## Commands

```
node src/actions-cli.js --graph graph.db --tbox shop types
node src/actions-cli.js --graph graph.db --tbox shop apply --actor owner --mode strict --json '{"action":"set","parameters":{"type":"Customer","id":"ada","properties":{"tier":"gold"}}}'
node src/actions-cli.js --graph graph.db --tbox shop apply --actor owner --dry-run --json '{...}'
node src/actions-cli.js --graph graph.db audit [--actor owner] [--action set]
```

| Method | Path | Body |
| --- | --- | --- |
| GET | `/api/actions/types?tbox=` | |
| POST | `/api/actions/apply` | `{ "action", "actor", "parameters", "dryRun", "declarations", "expectations" }` |
| GET | `/api/actions/audit?actor=&action=&result=` | |

These routes are on the existing server, bound to `127.0.0.1`, behind the same admin check as the other `/api/` routes. The `actor` in the body is the subject of the ABAC check, not a second login.

`STREAMGRAPH_ACTIONS=wrong` writes a sink adapter directly and skips the audit row when the attempt is rejected. `test/wrong-actions.test.js` requires the actions suite to fail in that mode.
