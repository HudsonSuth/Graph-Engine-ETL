# AllegroGraph sidecar

AllegroGraph is an optional external RDF store. StreamGraph does not bundle it, vendor it, or start it. The graph of record stays the embedded SQLite store. Question answering keeps reading Neo4j unless you select this backend. If `ALLEGROGRAPH_PASSWORD` is unset and the backend stays `neo4j`, nothing in this path runs.

AllegroGraph is commercial software from Franz Inc. The Free Edition needs no license key and caps a repository at 5 million triples. That cap is the vendor's limit, not one this process enforces.

## Run the Free Edition

Docker, with the published ports bound to loopback. Pick your own superuser and password. Do not commit them.

```bash
docker run -d --name agraph \
  -e AGRAPH_SUPER_USER=admin \
  -e AGRAPH_SUPER_PASSWORD \
  -p 127.0.0.1:10000-10035:10000-10035 \
  --shm-size 2g \
  franzinc/agraph
```

`-e AGRAPH_SUPER_PASSWORD` with no `=` copies the variable from the shell, so the password is not written into a file you commit. Open `http://127.0.0.1:10035`, create a repository named `streamgraph` in the root catalog, and stop there. The image is `franzinc/agraph` ([Franz's Docker page](https://franz.com/agraph/support/documentation/docker.html)). A version pin such as `franzinc/agraph:v9.1.0` is fine.

On Windows, the same command runs inside WSL. Franz's server install on WSL is the ordinary Linux install ([server installation](https://franz.com/agraph/support/documentation/server-installation.html)). Do not publish port 10035 on `0.0.0.0`.

The SPARQL endpoint for that repository is `http://127.0.0.1:10035/repositories/streamgraph`.

## Environment

| Variable | Role |
| --- | --- |
| `ALLEGROGRAPH_PASSWORD` | Required. The only place the password is read. A password in a flow, a sink form, or the endpoint URL is rejected and is not logged. |
| `ALLEGROGRAPH_USER` | User name. Default `admin`. |
| `ALLEGROGRAPH_URL` | SPARQL endpoint. Default `http://127.0.0.1:10035/repositories/streamgraph`. `ALLEGROGRAPH_ENDPOINT` is the same setting. |
| `ALLEGROGRAPH_ALLOW_REMOTE` | Set to `1` to allow an endpoint that is not `127.0.0.1` or `localhost`. Otherwise any other host is refused. |
| `STREAMGRAPH_READ_BACKEND` | `neo4j` (default), `allegrograph`, or `both`. |

Nothing here opens a listen socket. The client calls the endpoint with `fetch`.

## Read backend

Retrieval already takes `config.source`. `graph` is the in-process store and ignores this selector. `neo4j` is the external read, and it stays on Neo4j until one of these is set:

- `config.readBackend`: `neo4j`, `allegrograph`, or `both`
- `config.source`: `allegrograph` or `both`
- `STREAMGRAPH_READ_BACKEND`, when the flow did not name a backend

`both` unions the two result sets and keeps edge direction. The same question still goes through the read-only adapter: a query that is an update (`INSERT`, `DELETE`, `LOAD`, `CLEAR`, `DROP`, and the rest) is refused before it is sent. Search text is sent only as escaped SPARQL literals.

Connection fields live under `config.allegrograph` (`url`, `user`). Not `password`.

## Sink

The studio output type is AllegroGraph. The form stores the endpoint and the user. It does not store a password.

Each node and edge is written as RDF in the same IRIs as the graph export (`urn:streamgraph:node:`, `type:`, `field:`, `rel:`). When the batch names a TBox (`shop`, `maritime`, `sanctions`), the sink also asserts that TBox's class and property IRIs (`https://streamgraph.local/kb/<pack>#…`). Writes are SPARQL Update (`DELETE` then `INSERT DATA`) to the endpoint.

Provenance is copied with the other fields: `source_step`, `source_type`, `source_ref`, `source_vintage`, `ingested_at`, `last_ingested_at`, `source_run`, and `source_runs`. `source_run` is the pipeline run id from the lineage stamp. `source_runs` is the list of run ids that have upserted the row, one triple per id. `ingested_at` stays the value already on the node. The sink does not invent a new one.

SQLite remains authoritative. If the sidecar is down, the in-process graph is unchanged and that sink goes red like any other output.
