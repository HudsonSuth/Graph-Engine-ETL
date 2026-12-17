# Natural language to Cypher

A question becomes one **read-only** Cypher query. The query is checked against the caller's allowed schema before anything runs. Results are filtered again on the way out.

`SG_NL_CYPHER_IMPL=wrong` skips the read-only check, the schema check, the access filter and the remote-model export gate. `test/wrong-nl-cypher.test.js` runs the suite in that mode and passes only when those checks fail.

## What the model is allowed to see

The planner reads the live graph: node labels, relationship types, and property keys. It then drops anything the caller cannot read or query.

- Access rules (`src/abac/engine.js`) hide a label or relationship type unless the caller has both `read` and `query`. A property the caller's clearance cannot see is left out of the prompt. Unlisted fields stay hidden.
- Object and property markings (`src/markings.js`) do the same. A type or field above the caller's clearance is not named in the prompt.

The model is the configured chat model from the [model harness](llm-harness.md). A **remote** model also needs an explicit export opt-in (`exportOptIn: true`) and ABAC `export` on every label and relationship type placed in the prompt. If that check fails, the model is not called.

## Validation

The validator rejects the query, and does not run it, when it finds any of:

- `CREATE`, `MERGE`, `DELETE`, `DETACH`, `SET`, `REMOVE`, `DROP`, `CALL`, `FOREACH`, `APOC`, or `LOAD CSV`
- more than one statement (a `;` in the middle)
- a write keyword split by a comment (`DEL/**/ETE`, `/*comment*/ DELETE`)
- a label, relationship type, or property that is not in the allowed schema
- `LIMIT` above 100, or a query with no `LIMIT` (one is added at 100 and reported in `warnings`)

Words inside a quoted string are values, not clauses. `` `DELETE` `` as a name is still refused.

## Where it runs

If a Neo4j driver is passed, or Explore is configured with `nlCypher.neo4j.enabled` and `NEO4J_PASSWORD` is set, the validated query runs in a read session (`executeRead`). Neo4j is not started or bundled. The password is read from the environment only.

Otherwise a single `MATCH ... WHERE ... RETURN ... LIMIT ...` runs on the built-in SQLite graph. Parameters stay parameters. A more complex read (for example `OPTIONAL MATCH` or `UNION`) is refused on SQLite with a clear error instead of being guessed.

Every node, edge, and property in the result is masked again. Hidden labels are removed. Hidden fields come back as `[hidden]` (access rules) or `[redacted]` (markings).

## API

`POST /api/explore/nl-cypher` (the same handler is also at `POST /api/explore/x/nl/cypher`)

```json
{ "question": "who is in Boston", "exportOptIn": false, "model": "local-llama" }
```

Success:

```json
{
  "cypher": "MATCH (p:Person) WHERE p.city = $city RETURN p LIMIT 10",
  "params": { "city": "Boston" },
  "validated": true,
  "backend": "sqlite",
  "nodes": [],
  "edges": [],
  "rows": [],
  "warnings": []
}
```

`backend` is `sqlite` or `neo4j`. A rejected query is HTTP 422 (403 when a remote model lacks export) and looks like:

```json
{ "error": "Only read-only Cypher is allowed (found \"DELETE\").", "code": "write", "cypher": "MATCH (n) DELETE n", "params": {}, "validated": false }
```

`code` is `write`, `schema`, `limit`, `export_denied`, `unsupported`, or `no_model`.

## Explore

In the graph explorer, Analyze → Questions has **Natural language to Cypher**. Ask runs the question through this endpoint. The query is shown in a copyable text block (`textContent`, not HTML). Matching nodes and links are added to the view and selected. **Allow a remote model to read this schema** is the export opt-in. It does not grant export by itself; the access rules still have to allow it.
