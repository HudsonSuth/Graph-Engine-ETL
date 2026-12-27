# Optional Docling document parser

The built-in readers in `src/documents/` stay the default: PDF, Word, Excel, CSV, and email, plus optional local `pdftoppm` + `tesseract` OCR capped at 25 pages. Nothing in that path changes when Docling is not configured.

Docling is an optional MIT Python sidecar. StreamGraph talks to it over HTTP. There is no native addon and no extra npm package.

## Modes

`readDocument(buf, name, limits, { parser })` and the documents source (`config.parser`) accept:

| Mode | Behavior |
| --- | --- |
| `builtin` | Built-in parsers only. Default when no Docling URL is set. |
| `docling` | Sidecar required. Missing URL, unreachable host, timeout, HTTP error, oversized body, or invalid JSON throws. |
| `auto` | For PDF, DOCX, PPTX, HTML, and images, try the sidecar when a URL is set. On failure, fall back to the built-in parser and record `fallbackReason`. |

Set `STREAMGRAPH_DOCLING_URL` or `DOCLING_URL`. `STREAMGRAPH_DOCLING_PARSER` selects the mode when the caller does not.

## Result shape

Successful Docling reads keep `{ meta, sections, tables, notes }` and add:

- `meta.parser`: `'docling'`
- `meta.ocrUsed`, `meta.page_count` (no 25-page cap)
- `tables[].merges`: `{ row, col, rowSpan, colSpan }`
- `provenance`: `{ parser, ocrUsed, pageCount, fallbackReason? }`

Page sections follow Docling's body order, which is the layout-aware reading order for multi-column pages.

## Run the sidecar

See [sidecars/docling/README.md](../sidecars/docling/README.md).
