# Typed objects

An object is a node in the SQLite working graph, read through the TBox the ingest check already uses. There is no second store and no new schema language. Shop, maritime, and sanctions are the TBoxes on disk (`ontology/<id>.schema.json`).

`src/objects.js` derives the model from that file.

| TBox field | Object model |
| --- | --- |
| `$defs` entry | One object type |
| `properties` | Typed properties. `type`, `format`, `minLength`, `minimum`, `maximum`, and `enum` are kept |
| `required` | The property is required. Cardinality is `1..1` for a scalar and at least 1 for an array |
| A property that is not required | Cardinality `0..1` for a scalar. An array uses `minItems` (default 0) and `maxItems` (unbounded when omitted) |
| `x-edges` | A link type. `from` and `to` are the object types it may connect. Cardinality between the types is unbounded. Edge `props` are the link's properties, and `required: true` on one of those is a required link property |

The same link type listed twice is one link. That is the same merge the SHACL edge index already does.

Provenance stamps (`source_run`, `source_runs`, `ingested_at`, `last_ingested_at`, and the other `source_*` fields) are not properties of the type. They come back on the object as `provenance`. Valid time is the history: each kept version from `temporal_versions`, then the current row with `tx_to` null. A property named `valid_from` or `valid_to` on the type is also a typed property.

## What a read returns

`type` and `id` select one object. `id` may be the business key or the graph id `Type:key`.

The object carries:

- `properties`: every property the type declares. A missing value is null
- `links`: one hop. Each entry is the link type, `out` or `in`, the link properties, and the other object's type, id, key, and typed properties
- `provenance`: the stamp on the node
- `history`: older versions, then the current row

An unknown type is refused. A node whose label is not that type is not found. A link whose type or endpoints are not in `x-edges` is omitted. That is the same closed rule the write-time check uses.

## Commands

The CLI does not listen. The HTTP routes are on the existing server, bound to `127.0.0.1`, and use the same admin check as the other `/api/` routes.

```
node src/objects-cli.js --graph graph.db --tbox shop types
node src/objects-cli.js --graph graph.db --tbox shop objects Customer
node src/objects-cli.js --graph graph.db --tbox shop object Customer ada
```

| Method | Path | |
| --- | --- | --- |
| GET | `/api/objects/types?tbox=` | The model. `tbox` defaults to the server's selected TBox |
| GET | `/api/objects?type=&tbox=` | Ids of the current objects of that type |
| GET | `/api/objects/object?type=&id=&tbox=` | One object |

The studio explorer, map, and Q&A read objects through `src/apps.js` (`/api/studio/apps/*` on the same loopback server). The screen guide is in [ARCHITECTURE.md](ARCHITECTURE.md#studio-screens).
