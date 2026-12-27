# Optional Docling sidecar

StreamGraph's built-in document parser stays the default. This folder is an optional Python sidecar for layouts the built-in reader misses: scanned PDFs longer than the 25-page local OCR cap, multi-column reading order, and tables with merged cells.

[Docling](https://github.com/docling-project/docling) is MIT-licensed. StreamGraph does not vendor it, does not add a native npm addon, and does not start this process. `npm test` uses an in-process mock HTTP server and does not need Python or `docling`.

## Setup

Python 3.10 or newer.

```bash
cd streamgraph/sidecars/docling
python3 -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r requirements.txt
python server.py --host 127.0.0.1 --port 5001
```

`GET /health` returns `{ "ok": true, "engine": "docling" }`. `POST /parse` accepts a multipart `file` field (or JSON `{ "filename", "content_base64" }`) and returns structured pages and tables.

You can also point StreamGraph at a [Docling Serve](https://github.com/docling-project/docling-serve) instance (`POST /v1/convert/file`). The Node connector accepts both response shapes.

## Point StreamGraph at the sidecar

```bash
export STREAMGRAPH_DOCLING_URL=http://127.0.0.1:5001
# DOCLING_URL is accepted as the same setting
```

| Variable | Role |
| --- | --- |
| `STREAMGRAPH_DOCLING_URL` / `DOCLING_URL` | Sidecar base URL. Unset keeps the built-in parser. |
| `STREAMGRAPH_DOCLING_PARSER` / `DOCLING_PARSER` | `builtin`, `docling`, or `auto`. Unset is `auto` when a URL is set, otherwise `builtin`. |
| `STREAMGRAPH_DOCLING_TIMEOUT_MS` | Parse timeout. Default 60000. |
| `STREAMGRAPH_DOCLING_MAX_BYTES` | Response size cap. Default 32 MB. |
| `STREAMGRAPH_DOCLING_ALLOW_REMOTE` | Set to `1` to allow a host other than `127.0.0.1` or `localhost`. |
| `STREAMGRAPH_DOCLING_API_KEY` / `DOCLING_SERVE_API_KEY` | Optional `X-Api-Key` header. Do not put credentials in the URL. |

```js
import { readDocument } from './src/documents/index.js';

const parsed = await readDocument(buf, 'scan.pdf', {}, { parser: 'auto' });
// parsed.meta.parser === 'docling' when the sidecar answered
// parsed.tables[0].merges holds rowSpan / colSpan when Docling found merged cells
```

`parser: 'docling'` requires a healthy sidecar and throws a structured error (`code`: `missing_url`, `unreachable`, `timeout`, `http_error`, `oversized_response`, `malformed_json`, `invalid_payload`) when it cannot parse. `parser: 'auto'` falls back to the built-in parser and records `fallbackReason`.

The sidecar URL must be `http` or `https`. Loopback is the default. Redirects are refused.

## License

This sidecar wrapper is MIT, matching StreamGraph. Docling is MIT. Install Docling yourself; it is not part of the npm package.
