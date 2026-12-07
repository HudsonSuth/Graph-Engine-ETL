# Dataset versions

A dataset version is the graph a successful pipeline run left behind. The id is a SHA-256. It is derived from the flow hash, the input fingerprints, the source cursors, and the TBox id and version. The same inputs produce the same id. A later run with that id is recorded on the existing version. It does not mint another one, and it does not replace the member list.

A run mints a version only when its status is `succeeded` and the quality report did not block. `failed`, `blocked`, and `interrupted` leave no version. A warn gate still succeeds, so it mints one and stores the warning on the version.

The row stores the parent version (the previous version of that flow), the run ids, the counts, the gate results, and the SHACL mode and counts. A resumed run keeps the interrupted run on that list. `resumedFrom` on the run row is how the chain is found.

## What a version contains

Members are references, not copies. Each one is `kind` (`node` or `edge`), the entity id, and `tx_from`.

| Where the fact is | How the reference is read |
| --- | --- |
| Still the current row | `temporal_current.tx_from` matches. The props are the current node or edge. |
| Archived by a later write | `temporal_versions` has the same id and `tx_from`. The props are that history row. `seq` is the history row's id. |

`last_ingested_at`, `source_run`, `source_runs`, and `ingested_at` are transaction stamps. They are not a dataset change. Diff ignores them. A change to any other property, including `valid_from` and `valid_to`, is listed per property.

With provenance on, a version contains the nodes and edges stamped by that flow's runs, plus endpoint nodes an included edge needs. With `provenance: false` there is no stamp to follow, so the version contains the whole store.

`GraphStore.clear()` deletes the version index together with the temporal rows. Pipeline run records stay. A version cannot be restored after that wipe, because the rows it names are gone.

## Commands

The CLI does not listen. The HTTP routes are on the existing server, bound to `127.0.0.1`, and use the same admin check as the other `/api/lineage` routes.

```
node src/lineage-cli.js --graph graph.db versions [--flow id] [--dataset name]
node src/lineage-cli.js --graph graph.db version <id-or-tag> [--flow id]
node src/lineage-cli.js --graph graph.db diff <left> <right> [--flow id]
node src/lineage-cli.js --graph graph.db pin <id-or-tag> [--tag demo-2026-12] [--flow id]
node src/lineage-cli.js --graph graph.db restore <id-or-tag> [--dry-run] [--flow id]
node src/lineage-cli.js --graph graph.db prune [--keep N] [--max-age-days N]
```

| Method | Path | Body |
| --- | --- | --- |
| GET | `/api/lineage/versions?flowId=&dataset=` | |
| GET | `/api/lineage/version?id=` | `id` may be a version id or a tag |
| GET | `/api/lineage/diff?left=&right=` | `from` is the left version, `to` is the right |
| POST | `/api/lineage/pin` | `{ "id", "tag": "demo-2026-12" }` |
| POST | `/api/lineage/restore` | `{ "id", "dryRun": true }` |
| POST | `/api/lineage/prune` | `{ "enabled": true, "keep": 0 }` |

A tag is unique per flow. Naming one pins that version. `demo-2026-12` is a valid tag. Letters, numbers, dots, underscores, and dashes, up to 64 characters.

## Diff

`diff` reports nodes and edges that were added, removed, or changed. A changed entry lists each property whose value differs, with `from` and `to`. Transaction stamps are omitted. An entity whose only difference is those stamps is not changed.

## Restore

Restore writes a new pipeline run whose `restoreOf` is the version id, and appends that run id to the version. Current rows are replaced or deleted so their fact content matches the version. The writes use `replaceNode`, `replaceEdge`, `deleteNode`, and `deleteEdge`, which append the change log. On the server, the sync-out cycle runs after those writes, so Neo4j, AllegroGraph, and the other sinks take the same path as an ordinary ingest. The CLI has no sink configured; a later sync-out cycle reads the same change log.

`--dry-run` and `"dryRun": true` return the plan and write nothing. No run row is stored.

Temporal rows are kept. The newer fact is archived when the current row is overwritten or deleted. The older history row stays, so the version still resolves after the restore.

## Retention

Off by default. A flow opts in:

```json
"retention": {
  "datasetVersions": { "enabled": true, "keep": 20, "maxAgeDays": 90 }
}
```

`enabled` must be true. `keep` is how many older unpinned versions to retain, newest first. `maxAgeDays` drops unpinned versions older than that. Either may be omitted. The newest version of a flow is kept. A pinned version is kept. Pruning deletes version metadata and tags. It does not delete temporal rows or pipeline runs.

`prune` with no `--keep` and no `--max-age-days` deletes nothing. A successful run applies the flow's policy when it is enabled.
