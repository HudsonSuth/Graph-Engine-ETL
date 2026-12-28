# Optional LangExtract source-grounded extraction

The built-in `llm_extract` step stays the default: JSON Schema fields from the bring-your-own-model harness, with the same masking, locality gate, and provenance as before. Nothing in that path changes when LangExtract is not configured.

LangExtract is an optional Apache-2.0 Python sidecar. StreamGraph talks to it over HTTP. There is no native addon and no extra npm package.

## Modes

`llm_extract` accepts `config.extractor`:

| Mode | Behavior |
| --- | --- |
| `builtin` | Built-in harness extraction only. Default when no LangExtract URL is set. |
| `langextract` | Sidecar required. Missing URL, unreachable host, timeout, HTTP error, oversized body, or invalid JSON throws. |
| `auto` | Try the sidecar when a URL is set. On failure, fall back to the built-in extractor and record `fallbackReason`. |

Set `STREAMGRAPH_LANGEXTRACT_URL` or `LANGEXTRACT_URL`. `STREAMGRAPH_LANGEXTRACT_EXTRACTOR` selects the mode when the step does not.

## Result shape

Successful LangExtract runs keep the schema fields and add:

- `_llm.extractor`: `'langextract'`
- `_llm.provider` and `_llm.model` from the sidecar
- `_llm.spans`: `{ field, start, end, quote, alignment }` per candidate (`exact`, `fuzzy`, or `unaligned`)
- `_llm.sourceText`: the text that was sent, used to highlight spans in review

Node checks every span against that source text. Offsets must be in range, and `source.slice(start, end)` must equal the quoted text for an exact match. A mismatch is marked `unaligned`. Offsets are never invented.

The graph sink copies `llm_extractor`, `llm_provider`, `llm_spans`, and `llm_source` onto the node with the existing unverified provenance stamps. `GET /api/agents/reviews` returns those spans and an HTML-escaped highlighted snippet so a reviewer can check the source before approval.

## Run the sidecar

See [sidecars/langextract/README.md](../sidecars/langextract/README.md).
