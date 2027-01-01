# Pattern queries (Cypher subset)

The built-in SQLite graph runs a practical openCypher-style read subset. Kùzu is not required. `POST /api/query` still accepts the old chain patterns such as `(c:Customer)-[:PLACED]->(o:Order)`. A body with `cypher`, or a `pattern` that starts with `MATCH`, uses this engine.

`PATTERN_QUERY_IMPL=wrong` treats `OR` as `AND` and ignores a variable-length upper bound. `test/wrong-pattern-query.test.js` fails that build.

## Before this change

| Feature | Built-in graph on main |
| --- | --- |
| Pattern shape | One chain: `(a:Label {k:"v"})-[:TYPE]->(b)` |
| Comma joins / multiple MATCH | No |
| Label or type alternation `:A\|B` | No |
| Direction | In or out only; no undirected `-[]-` |
| Variable-length paths | No |
| WHERE | Optional list of equality / inequality / contains, AND only |
| OR, NOT, parentheses, IN, ranges | No |
| RETURN projection, DISTINCT, aggregates | No (rows were alias maps of nodes and edges) |
| ORDER BY, SKIP, parameters | No |
| Read-only guard, timeouts, expansion caps | No |
| Access rules on `/api/query` | Mask after the match; hidden fields could still affect a match |

## Supported syntax

One read statement:

```
MATCH pattern [, pattern ...]
[MATCH pattern ...]
[WHERE expr]
RETURN [DISTINCT] item [, item ...]
[ORDER BY item [ASC|DESC] [, ...]]
[SKIP n] [LIMIT n]
```

- Nodes: `(n)`, `(n:Label)`, `(n:A|B)`, `(n:Label {key: "c1", tier: $tier})`
- Relationships: `-[r:TYPE]->`, `<-[r:TYPE]-`, `-[r:TYPE]-`, `-[r:A|B]->`
- Variable-length: `-[:TYPE*1..3]->`. Unbounded `*` is capped. Default hop cap is 8. Paths do not reuse a relationship or revisit a node.
- WHERE: `AND` `OR` `NOT`, parentheses, `=` `<>` `<` `<=` `>` `>=`, `IN` lists, `STARTS WITH` `ENDS WITH` `CONTAINS`, `IS NULL` `IS NOT NULL`. ISO date and time strings compare as timestamps.
- RETURN: variables, `n.prop`, aliases, `DISTINCT`, `count(*)`, `count(n)`, `sum` `avg` `min` `max`
- Parameters: `$name` in maps, WHERE, SKIP and LIMIT

## Safety

- Writes are rejected: `CREATE` `MERGE` `SET` `DELETE` `DETACH` `REMOVE` `CALL` `DROP`
- Default timeout 3 s, default 100 rows (hard cap 1000), expansion cap, hop cap
- Cost estimate uses `explore/shared/cost.js`. A high estimate is returned in `warnings`
- Access rules and markings apply during the match. A hidden node or link is not walked. A hidden field cannot be used in WHERE. Returned properties are masked
- Per-dataset roles apply on the same path. A user with no `viewer` role on a node's dataset gets nothing from that node. The owner is a superuser.
- Parse errors include line and column

## API

`POST /api/query`

```json
{ "cypher": "MATCH (c:Customer) WHERE c.tier = $tier RETURN c.name AS name LIMIT 20", "params": { "tier": "gold" } }
```

Legacy:

```json
{ "pattern": "(c:Customer)-[:PLACED]->(o:Order)", "limit": 100 }
```

Explore Query tab: edit the Cypher, press **Run Cypher**. Matching nodes are added and highlighted; rows appear in the query table.

When Kùzu is enabled (`--kuzu`), the same read queries on the shared fixture agree with `/api/cypher` for labels, hops, ranges and `count(*)`.

## Not supported yet

`OPTIONAL MATCH`, `WITH`, `UNION`, `UNWIND`, `CASE`, `MERGE`, path variables (`p = ...`), shortestPath, list/map functions, `EXISTS` subqueries, write clauses, and full Cypher schema commands.
