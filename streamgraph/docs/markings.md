# Markings

A marking is a label on an object type, one object, or one property. The built-in ids are `PUBLIC`, `INTERNAL`, `PII`, and `DEMO_ONLY`. A flow or a TBox can add more.

`PUBLIC`, `INTERNAL`, and `PII` are a ladder. A clearance of `PII` can open `PUBLIC` and `INTERNAL`. `DEMO_ONLY` is a compartment: the clearance string has to name it. A user-defined id with a `rank` joins the ladder. A user-defined id without a rank is a compartment. An id that is not in the catalog is unknown. Unknown is hidden, including from a clearance that names it.

There is no login and no OAuth. The clearance is a local string: the server `clearance` option, `flow.markings.clearance`, or `STREAMGRAPH_CLEARANCE`. When none of those is set, the clearance is `PUBLIC`.

## Where a marking is declared

On a TBox, `x-markings`. On a flow, `markings`. The flow wins when both set the same type or property. An object marking replaces the type default for that object. A property marking on the object replaces the type's property default.

```json
{
  "markings": {
    "clearance": "INTERNAL",
    "catalog": [{ "id": "FINANCE", "rank": 4 }],
    "types": { "Customer": "INTERNAL" },
    "properties": { "Customer.email": "PII" }
  }
}
```

The sink stamps `marking` and `property_markings` onto the node. `property_markings` is a JSON string. A later change keeps the previous values in bitemporal history. A dataset version points at the row that holds them. Sync-out copies both fields even when the sink user cannot read an unclassified field, so Neo4j properties and AllegroGraph triples (`urn:streamgraph:field:marking`, `urn:streamgraph:field:property_markings`) still carry the marks.

## Setting one

`setMarking` and `setPropertyMarking` are actions. They use the same audit, change log, SHACL mode, and dataset version as any other action. The marking must be in the catalog. A name that is not a declared property is rejected.

```
node src/actions-cli.js --graph graph.db --tbox shop apply --actor owner --json '{"action":"setMarking","parameters":{"type":"Customer","id":"ada","marking":"PII"}}'
```

## What a read returns

These reads use the same decision: `/api/objects/*`, lineage as-of, the explore guard (and the MCP tools that call it), in-process graph tools, search (OpenSearch hits are re-checked, and the built-in fallback is too), and the Neo4j, AllegroGraph, and merged read adapters.

An object the clearance cannot open is left out. A property the clearance cannot open is `[redacted]`. The value is not in the payload. A count of explore items does not include an object that was left out.

## Export

`DEMO_ONLY` is for data that may be on this machine for a demo, such as a demo extract, and must not leave in an ordinary export. CSV export, Cypher export, and a project backup omit it unless the export is explicitly a demo (`demo: true` on the CSV body, `?demo=1` on `/api/export.cypher`, or a workspace that is already the demo). A demo export still hides anything the clearance cannot open.

`STREAMGRAPH_MARKINGS=wrong` returns a marked property from the object read and includes `DEMO_ONLY` in a non-demo export. `test/wrong-markings.test.js` requires the markings suite to fail in that mode.
