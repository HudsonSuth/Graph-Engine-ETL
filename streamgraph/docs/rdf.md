# RDF layer

The SQLite property graph stays the store of record. This layer reads that graph as RDF triples and writes JSON-LD, N-Triples, and Turtle. It does not replace the JSON-LD paths that already exist, and it does not require AllegroGraph.

## What JSON-LD already did

| Path | Role |
| --- | --- |
| `jsonld-from-schema/` | Clean-room JSON Schema to JSON-LD 1.1. Hint keyword is one `x-jsonld` object. Produces `@context`, RDFS/OWL vocabulary, SHACL shapes, annotated instances, and canonical N-Quads. |
| `ontology/*.schema.json` | Versioned TBoxes. Class and property IRIs come from `x-jsonld`. SHACL is generated from the same schemas. |
| `src/wiki/rdf.js` | Vault-LD / OKF notes expand as JSON-LD against a local `@context`, then export as N-Quads, Turtle, JSON-LD, or YAML-LD. Remote contexts are refused. |
| `explore/server/rdf.js` | Explorer items export as Turtle or N-Triples (`urn:streamgraph:` IRIs). `GET /api/explore/x/rdf?format=jsonld` compacts that export. |
| `src/rdf/terms.js` | Shared IRIs for nodes, types, fields, and relationships. AllegroGraph sync-out and the SPARQL read adapter use these terms. |
| Documents, OCR, `.eml` | A file becomes a `Document`. Sections, tables, emails, people, and attachments are graph nodes. Edges such as `HAS_SECTION`, `HAS_EMAIL`, and `HAS_ATTACHMENT` already join a node to that artifact. Provenance lives on `source_file`, `source_run`, and the other ingest stamps. |

## What this layer adds

`src/rdf/layer.js` turns graph nodes and edges into triples with those same IRIs. `source_run` also places the facts in the named graph `urn:streamgraph:run:<id>`. JSON-LD import and export keep the caller's `@context`, so a shop TBox term such as `name` still means `shop:name` after JSON-LD → triples → JSON-LD. N-Triples and Turtle use `n3`, which is already a dependency.

A multimodal link is a graph edge (`LINKS_MEDIA`, or an existing document/email edge) plus triples:

- `<node> <urn:streamgraph:rel:LINKS_MEDIA> <artifact>`
- `<node> <urn:streamgraph:media> <artifact>`
- the reified edge carries `media_kind` and provenance (`source_file`, `source_run`, …)

Those triples go through the same ABAC export check as the rest of the graph. A field the caller cannot see is left out. `STREAMGRAPH_RDF=wrong` drops provenance and skips that filter; `test/wrong-rdf.test.js` requires the suite to fail in that mode.

AllegroGraph remains optional. See [allegrograph.md](allegrograph.md).
