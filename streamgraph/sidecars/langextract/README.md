# Optional LangExtract sidecar

StreamGraph's built-in `llm_extract` path stays the default. This folder is an optional Python sidecar that extracts structured fields with exact character-offset grounding to the source text.

[LangExtract](https://github.com/google/langextract) is Apache-2.0. StreamGraph does not vendor it, does not add a native npm addon, and does not start this process. `npm test` uses an in-process mock HTTP server and does not need Python, LangExtract, or a model key.

## Setup

Python 3.10 or newer.

```bash
cd streamgraph/sidecars/langextract
python3 -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r requirements.txt
python server.py --host 127.0.0.1 --port 5002
```

`GET /health` returns `{ "ok": true, "engine": "langextract", "provider", "model" }`. `POST /extract` accepts JSON `{ "text", "schema", "instructions?" }` and returns `{ "status": "success", "fields", "candidates" }` with `start`, `end`, quoted text, and alignment.

## Model backends

The sidecar uses Gemini when a key is in the environment, otherwise local Ollama.

| Variable | Role |
| --- | --- |
| `LANGEXTRACT_API_KEY` / `GOOGLE_API_KEY` / `GEMINI_API_KEY` | Gemini API key. Never logged. |
| `STREAMGRAPH_LANGEXTRACT_PROVIDER` | `gemini` or `ollama`. Unset picks Gemini when a key is set, otherwise Ollama. |
| `STREAMGRAPH_LANGEXTRACT_MODEL` | Model id. Default `gemini-3.5-flash` or `gemma2:2b`. |
| `STREAMGRAPH_LANGEXTRACT_OLLAMA_URL` / `OLLAMA_HOST` | Ollama URL. Default `http://127.0.0.1:11434`. |

## Point StreamGraph at the sidecar

```bash
export STREAMGRAPH_LANGEXTRACT_URL=http://127.0.0.1:5002
# LANGEXTRACT_URL is accepted as the same setting
```

| Variable | Role |
| --- | --- |
| `STREAMGRAPH_LANGEXTRACT_URL` / `LANGEXTRACT_URL` | Sidecar base URL. Unset keeps built-in `llm_extract`. |
| `STREAMGRAPH_LANGEXTRACT_EXTRACTOR` / `LANGEXTRACT_EXTRACTOR` | `builtin`, `langextract`, or `auto`. Unset is `auto` when a URL is set, otherwise `builtin`. |
| `STREAMGRAPH_LANGEXTRACT_TIMEOUT_MS` | Extract timeout. Default 60000. |
| `STREAMGRAPH_LANGEXTRACT_MAX_BYTES` | Response size cap. Default 8 MB. |
| `STREAMGRAPH_LANGEXTRACT_ALLOW_REMOTE` | Set to `1` to allow a host other than `127.0.0.1` or `localhost`. |
| `STREAMGRAPH_LANGEXTRACT_API_KEY` | Optional `X-Api-Key` header for the sidecar HTTP process. Do not put credentials in the URL. |

```js
{ id: 'ext', type: 'llm_extract', config: { field: 'note', extractor: 'auto', schema: { type: 'object', properties: { intent: { type: 'string' } } } } }
```

`extractor: 'langextract'` requires a healthy sidecar and throws a structured error (`code`: `missing_url`, `unreachable`, `timeout`, `http_error`, `oversized_response`, `malformed_json`, `invalid_payload`) when it cannot extract. `extractor: 'auto'` falls back to the built-in extractor and records `fallbackReason`.

The sidecar URL must be `http` or `https`. Loopback is the default. Redirects are refused. Node re-checks every returned span against the source text and marks a mismatch `unaligned`. It never invents offsets.

## License

This sidecar wrapper is MIT, matching StreamGraph. LangExtract is Apache-2.0. Install LangExtract yourself; it is not part of the npm package.
