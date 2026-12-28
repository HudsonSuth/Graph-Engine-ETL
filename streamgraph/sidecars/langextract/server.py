#!/usr/bin/env python3
# Optional StreamGraph LangExtract sidecar. MIT wrapper.
# LangExtract (https://github.com/google/langextract) is Apache-2.0 and is not bundled with StreamGraph.
# This process listens on loopback by default and exposes GET /health and POST /extract.
# npm test does not start this server and does not need Python, LangExtract, or a model key.
# API keys are read from the environment and are never logged.

from __future__ import annotations

import argparse
import json
import os
import sys
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

MAX_BODY_BYTES = int(os.environ.get("STREAMGRAPH_LANGEXTRACT_MAX_UPLOAD", str(2 * 1024 * 1024)))
HOST_DEFAULT = os.environ.get("STREAMGRAPH_LANGEXTRACT_HOST", "127.0.0.1")
PORT_DEFAULT = int(os.environ.get("STREAMGRAPH_LANGEXTRACT_PORT", "5002"))


def env_first(*names: str) -> str:
    for name in names:
        value = os.environ.get(name)
        if value is not None and str(value).strip():
            return str(value).strip()
    return ""


def api_key() -> str:
    return env_first("LANGEXTRACT_API_KEY", "GOOGLE_API_KEY", "GEMINI_API_KEY")


def provider_name() -> str:
    explicit = env_first("STREAMGRAPH_LANGEXTRACT_PROVIDER", "LANGEXTRACT_PROVIDER").lower()
    if explicit in ("gemini", "google", "ollama"):
        return "gemini" if explicit == "google" else explicit
    return "gemini" if api_key() else "ollama"


def model_id() -> str:
    explicit = env_first("STREAMGRAPH_LANGEXTRACT_MODEL", "LANGEXTRACT_MODEL")
    if explicit:
        return explicit
    return "gemini-3.5-flash" if provider_name() == "gemini" else "gemma2:2b"


def ollama_url() -> str:
    return env_first("STREAMGRAPH_LANGEXTRACT_OLLAMA_URL", "OLLAMA_HOST", "OLLAMA_URL") or "http://127.0.0.1:11434"


def json_bytes(payload, status=200):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    return status, body, "application/json; charset=utf-8"


def schema_classes(schema) -> list[str]:
    props = schema.get("properties") if isinstance(schema, dict) else None
    if isinstance(props, dict) and props:
        return [str(k) for k in props.keys()]
    return ["entity"]


def make_examples(schema):
    import langextract as lx

    classes = schema_classes(schema)[:8]
    bits = []
    extractions = []
    for name in classes:
        token = "Example" + "".join(part.title() for part in str(name).replace("-", "_").split("_") if part)
        bits.append(token)
        extractions.append(lx.data.Extraction(extraction_class=str(name), extraction_text=token))
    text = " ".join(bits) or "Example entity"
    if not extractions:
        extractions = [lx.data.Extraction(extraction_class="entity", extraction_text="Example")]
    return [lx.data.ExampleData(text=text, extractions=extractions)]


def alignment_of(extraction) -> str:
    status = getattr(extraction, "alignment_status", None)
    value = getattr(status, "value", status)
    raw = str(value or "").lower()
    if raw in ("match_exact", "exact"):
        return "exact"
    if raw in ("match_fuzzy", "fuzzy", "match_greater", "match_lesser"):
        return "fuzzy"
    interval = getattr(extraction, "char_interval", None)
    if interval is None or getattr(interval, "start_pos", None) is None:
        return "unaligned"
    return "exact"


def candidate_of(extraction) -> dict:
    interval = getattr(extraction, "char_interval", None)
    start = getattr(interval, "start_pos", None) if interval is not None else None
    end = getattr(interval, "end_pos", None) if interval is not None else None
    text = str(getattr(extraction, "extraction_text", "") or "")
    klass = str(getattr(extraction, "extraction_class", "") or "")
    alignment = alignment_of(extraction)
    if start is None or end is None:
        alignment = "unaligned"
        start, end = None, None
    attrs = getattr(extraction, "attributes", None)
    row = {
        "field": klass,
        "class": klass,
        "text": text,
        "quote": text,
        "start": start,
        "end": end,
        "alignment": alignment,
    }
    if isinstance(attrs, dict) and attrs:
        row["attributes"] = attrs
    return row


def fields_from_candidates(schema, candidates: list[dict]) -> dict:
    props = schema.get("properties") if isinstance(schema, dict) else None
    if not isinstance(props, dict):
        return {}
    out = {}
    for name, spec in props.items():
        hits = [c for c in candidates if c.get("field") == name or c.get("class") == name]
        if not hits:
            continue
        spec = spec if isinstance(spec, dict) else {}
        if spec.get("type") == "array":
            items = spec.get("items") if isinstance(spec.get("items"), dict) else {}
            if items.get("type") == "object":
                rows = []
                item_props = items.get("properties") if isinstance(items.get("properties"), dict) else {}
                for hit in hits:
                    row = dict(hit.get("attributes") or {})
                    if "what" in item_props and "what" not in row:
                        row["what"] = hit.get("text")
                    if "text" in item_props and "text" not in row:
                        row["text"] = hit.get("text")
                    if "name" in item_props and "name" not in row:
                        row["name"] = hit.get("text")
                    if "value" in item_props and "value" not in row:
                        row["value"] = hit.get("text")
                    if not row:
                        row["value"] = hit.get("text")
                    rows.append(row)
                out[name] = rows
            else:
                out[name] = [hit.get("text") for hit in hits]
        elif spec.get("type") == "object":
            out[name] = {**(hits[0].get("attributes") or {}), "text": hits[0].get("text")}
        elif spec.get("type") in ("number", "integer"):
            try:
                out[name] = float(hits[0].get("text")) if spec.get("type") == "number" else int(float(hits[0].get("text")))
            except (TypeError, ValueError):
                out[name] = hits[0].get("text")
        else:
            out[name] = hits[0].get("text")
    return out


def extract_text(text: str, schema, instructions: str | None) -> dict:
    import langextract as lx

    classes = ", ".join(schema_classes(schema))
    prompt = (instructions or "Extract the requested fields from the record.").strip()
    prompt += (
        f" Extract these classes: {classes}."
        " Use exact text from the source. Do not paraphrase."
        " Leave a class empty if it is not stated."
    )
    kwargs = {
        "text_or_documents": text,
        "prompt_description": prompt,
        "examples": make_examples(schema),
        "model_id": model_id(),
        "show_progress": False,
        "fetch_urls": False,
    }
    key = api_key()
    if provider_name() == "gemini":
        if not key:
            raise RuntimeError("Gemini needs LANGEXTRACT_API_KEY, GOOGLE_API_KEY, or GEMINI_API_KEY in the environment.")
        kwargs["api_key"] = key
    else:
        kwargs["model_url"] = ollama_url()
    result = lx.extract(**kwargs)
    extractions = list(getattr(result, "extractions", None) or [])
    candidates = [candidate_of(item) for item in extractions]
    return {
        "status": "success",
        "extractor": "langextract",
        "provider": provider_name(),
        "model": model_id(),
        "fields": fields_from_candidates(schema or {}, candidates),
        "candidates": candidates,
    }


class Handler(BaseHTTPRequestHandler):
    server_version = "StreamGraphLangExtractSidecar/1.0"

    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

    def _send(self, status, body, content_type):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlparse(self.path).path.rstrip("/") or "/"
        if path in ("/health", "/"):
            installed = True
            try:
                import langextract  # noqa: F401
            except Exception:
                installed = False
            status, body, ctype = json_bytes({
                "ok": True,
                "engine": "langextract",
                "extractor": "langextract",
                "provider": provider_name(),
                "model": model_id(),
                "locality": "remote" if provider_name() == "gemini" else "local",
                "installed": installed,
            })
            self._send(status, body, ctype)
            return
        status, body, ctype = json_bytes({"ok": False, "error": "not found"}, 404)
        self._send(status, body, ctype)

    def do_POST(self):
        path = urlparse(self.path).path.rstrip("/") or "/"
        if path != "/extract":
            status, body, ctype = json_bytes({"ok": False, "error": "not found"}, 404)
            self._send(status, body, ctype)
            return
        length = int(self.headers.get("Content-Length") or "0")
        if length <= 0:
            status, body, ctype = json_bytes({"status": "failure", "errors": ["empty body"]}, 400)
            self._send(status, body, ctype)
            return
        if length > MAX_BODY_BYTES:
            status, body, ctype = json_bytes({"status": "failure", "errors": ["text too large"]}, 413)
            self._send(status, body, ctype)
            return
        body_in = self.rfile.read(length)
        try:
            payload = json.loads(body_in.decode("utf-8") or "{}")
            text = str(payload.get("text") or "")
            if not text:
                raise ValueError("no text in the request")
            schema = payload.get("schema") if isinstance(payload.get("schema"), dict) else {}
            instructions = payload.get("instructions") or payload.get("prompt")
            result = extract_text(text, schema, instructions if isinstance(instructions, str) else None)
            status, body, ctype = json_bytes(result)
        except Exception as err:
            traceback.print_exc()
            status, body, ctype = json_bytes({"status": "failure", "errors": [str(err)[:240]]}, 500)
        self._send(status, body, ctype)


def main():
    parser = argparse.ArgumentParser(description="Optional StreamGraph LangExtract sidecar.")
    parser.add_argument("--host", default=HOST_DEFAULT)
    parser.add_argument("--port", type=int, default=PORT_DEFAULT)
    args = parser.parse_args()
    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"LangExtract sidecar listening on http://{args.host}:{args.port}", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped", flush=True)
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
