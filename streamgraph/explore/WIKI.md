# Markdown wiki (Vault-LD + OKF) in StreamGraph Integrated

A folder of Markdown notes becomes part of the graph. **The files are the source of truth**: the graph is a rebuildable
index of them, and edits always go to the file first. Graph-to-file write-back is **off** (the `wiki.writeBack` flag exists
but is ignored).

## Two dialects, one mapper
| | Vault-LD (folder has a root `context.jsonld`) | OKF v0.2 (no root context) |
|---|---|---|
| A note is | a file with YAML-LD frontmatter (`type` makes it an RDF subject; untyped notes are plain `Note` nodes) | every `.md` except `index.md` / `log.md` (`type` required) |
| Identity | governing `@base` + file name (folders never enter the IRI) or an explicit absolute `id` | bundle path (`/tables/customers`) under `https://streamgraph.local/wiki/<vault>/` |
| Edges | frontmatter `[[wikilinks]]` (field `requiresIngredient` -> `REQUIRES_INGREDIENT`, `type` -> `IS_A`); body links -> `LINKS_TO` (navigational, never RDF) | body Markdown links -> `LINKS_TO` |
| Trust | `sources`, `generated {by, at}`, `verified [{by, at}]`, `status` (draft/stable/deprecated), `stale_after` — read in both dialects |

Graph node ids are `<Type>:<vault>:<name or path>`; every wiki item carries `wiki_vault`, `wiki_path`, `wiki_sha256`,
`wiki_iri`, `trust_tier`, `status`, `stale_after`, `body` (first 20,000 chars), and `wiki_problems` when validation failed.
Unresolved links become `WikiStub` nodes; sources, generators and verifiers become `Source` / `Actor` nodes.

**Trust tier** (display and filtering only, never access control): no `verified` = `unverified`; any = `machine-confirmed`;
verified by a recognised human (only `human:whsutherland` by default) = `human-reviewed`. **Agents can never write a
`human:` actor.** A content change made through the write tools clears earlier verifications. `is_stale` is computed at read time.

## Start
```
node explore/combined.js demo/flow.json --wiki demo/wiki/maritime-kb --wiki demo/wiki/app-docs
STREAMGRAPH_WIKI=/path/to/vault1,notes=/path/to/vault2 npm start
npm run demo:wiki          # seed wiki + scripted MCP agent session, then keeps serving (copies the vaults; repo untouched)
npm run seed:wiki          # regenerate demo/wiki from demo/maritime + this repo (deterministic, rules only)
```
or `explore.config.json`: `"wiki": { "vaults": [{ "dir": "...", "slug": "notes" }], "humans": ["human:whsutherland"],
"humanSubjects": { "owner": "human:whsutherland" }, "agentActor": "grokbot/reverse-engineering-analyst", "watch": true }`.
A file watcher re-imports on change (300 ms debounce); `POST /api/explore/x/wiki/reindex` forces a full deterministic rescan.

## HTTP (`/api/explore/x/wiki/*`, ABAC-filtered like the rest of /api/explore)
`GET vaults | outline?vault= | search?q=&types=&tier=&stale= | note?id= (or vault=&path=) | backlinks?id= | stale | export?vault=&format=turtle|nquads|jsonld|yamlld`
`POST note {vault, path, frontmatter, body, expectedSha}` (write) · `POST verify {id, note}` (recognised human only; "Test as" previews refused) ·
`POST log {vault, text, kind, refs}` · admin: `POST vaults {dir, slug}`, `POST reindex {vault}`, `POST import-rdf {vault, text, format}`.
`GET /api/explore/x/rdf?format=jsonld|yamlld` adds JSON-LD / YAML-LD to the graph-wide RDF export.

## MCP tools (combined app)
Read: `wiki_vaults`, `wiki_outline`, `wiki_search`, `wiki_get`, `wiki_backlinks`, `wiki_stale`, `wiki_export`,
`history_timeline`, `history_at`, `history_compare`, `export_rdf`, `query_cypher`, `schema_to_context`.
Write (only with `mcp.wikiWrites: true` or `mcp.allowWrites: true`): `wiki_write_note`, `wiki_append_log`, `wiki_verify`
(machine confirmation by `mcp.wikiAgent`, default `grokbot/reverse-engineering-analyst`).
All use `mcp.actAs`'s access rules and the same egress filter as the UI. Note text is data, not instructions.

## RDF
`wiki_export` / `GET .../wiki/export`: Vault-LD notes expand as JSON-LD against the composed context (local contexts only;
remote `@context` URLs are refused), with `vld:path` for non-default placement. `POST .../wiki/import-rdf` writes one file
per subject (Vault-LD §5.5), keeps existing bodies and host keys, and flags predicates with no short name.

## Neo4j read index (plan W7)

Off unless `wiki.neo4j.enabled` is true. Markdown stays the source of truth. Graph-to-file write-back stays off. The `ki` program is not installed.

The confirmed server is Neo4j Community **2026.10.2**. StreamGraph does not download, start, or embed it (the server is GPL; the client is the already-shipped `neo4j-driver`, Apache-2.0). You run Neo4j yourself and point `wiki.neo4j.url` at it, usually `bolt://127.0.0.1:7687`. The password comes from the env var named by `passwordEnv` (`NEO4J_PASSWORD` if omitted). The default database name is `okf`, not the database live sync-out uses.

Neo4j Community cannot run `CREATE DATABASE` (error 51N27), so the `okf` database does not exist on Community Edition. Set `NEO4J_DATABASE=neo4j` and use the default `neo4j` database. Sharing that database with sync-out is safe: each sync deletes only `MATCH (n {vault: $vault}) WHERE n.sg_wiki = true` and never touches `:StreamGraph` nodes.

On each vault import, and on `POST /api/explore/x/wiki/neo4j`, the send-as user (`asUser`, or the admin's `asUser` on that POST) is applied first. A note is sent only when that user has `read` and `sync-out` on its type. If the Bolt host is not loopback, `export` is required too. Otherwise the note is omitted and, on the next successful sync, removed from that vault's `sg_wiki` nodes. Other nodes in the database, including sync-out's `:StreamGraph` nodes, are not deleted. Fields the user cannot see are `[hidden]`.

The graph shape is the published neo4j-okf profile, written here and not copied from that repo: `Bundle`, `Concept` plus a secondary label from `type`, `Source`, `Actor`, `Section`, `Tag`, and `LINKS_TO`, `DERIVES_FROM`, `GENERATED_BY`, `VERIFIED_BY`, `HAS_SECTION`, `NEXT`, `TAGGED`, `IN_BUNDLE`. A link with no target becomes a `Concept` with `stub: true`. Trust tier is stored on the concept. This is not the live-graph sync-out sink.

## Validation
`src/wiki/schemas/okf-concept.v02.json` checks the trust families (and `type` for OKF). A vault can add
`schemas/<Type>.json`: it validates notes of that type **and** (via the `jsonld-from-schema` package at the repo root, the only converter) supplies JSON-LD terms
for fields the vault context does not define. The hint keyword on a schema is one `x-jsonld` object. Problems never block the import; they appear in `wiki_problems` with the JSON pointer.

## LLM-assisted extraction (L5b, D4 / D10)

Off per vault until `extract: { enabled, model?, types? }` is set on the vault. The rules import is unchanged and stays the deterministic base. When extraction is on, changed notes are sent to the harness (local Ollama by default; `--fake` in the demo) with the vault's entity and relation vocabulary. The extractor has no tools. Anything outside the vocabulary, or without an evidence quote found verbatim in the body, is dropped. Note bodies are untrusted input.

Candidates are **generated and unverified**, stamped `grokbot/wiki-extractor`. They live in a separate graph slice `<slug>#llm` and in `data/wiki-extract/<vault>.jsonl`. They never go into the rules slice. In the studio they show an **AI-extracted** badge. Graph-to-file write-back stays off during this pass: every `.md` hash is unchanged.

The studio panel **Extracted, awaiting review** (`GET /api/explore/x/wiki/extracts`) lists candidates with the evidence quote highlighted in the note body. Actions: Accept, Edit and accept, Reject, Accept all from this note. Only a recognised human acting through the UI (`human:whsutherland`; the studio owner, not a "Test as" preview, not MCP) can accept. Rejected suggestions are tombstoned for that note hash so they are not re-proposed until the note changes.

**Accept is the one write-back exception (D10):** the candidate is written into markdown as a frontmatter wikilink or a new note under `Extracted/<Type>/`, with provenance (model, run id, accepted-by `human:whsutherland`, date). The rules slice is then re-imported from the files. Pending and rejected candidates never touch markdown.

`POST /api/explore/x/wiki/extract` (admin) runs the pass. `POST /api/explore/x/wiki/extracts/review` accepts or rejects. MCP wiki tools cannot accept. `npm run demo:wiki-extract -- --fake` is the offline walkthrough; add `--accept` to write one candidate as the owner.

