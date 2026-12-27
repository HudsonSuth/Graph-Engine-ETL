#!/usr/bin/env python3
# Optional StreamGraph Docling sidecar. MIT.
# Docling (https://github.com/docling-project/docling) is MIT-licensed and is not bundled with StreamGraph.
# This process listens on loopback by default and exposes GET /health and POST /parse.
# npm test does not start this server and does not need Python or docling.

from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import traceback
from email.parser import BytesParser
from email.policy import default as email_policy
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from urllib.parse import urlparse

MAX_UPLOAD_BYTES = int(os.environ.get("STREAMGRAPH_DOCLING_MAX_UPLOAD", str(20 * 1024 * 1024)))
HOST_DEFAULT = os.environ.get("STREAMGRAPH_DOCLING_HOST", "127.0.0.1")
PORT_DEFAULT = int(os.environ.get("STREAMGRAPH_DOCLING_PORT", "5001"))

_converter = None


def converter():
    global _converter
    if _converter is None:
        from docling.document_converter import DocumentConverter

        _converter = DocumentConverter()
    return _converter


def json_bytes(payload, status=200):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    return status, body, "application/json; charset=utf-8"


def parse_multipart(content_type: str, body: bytes):
    header = f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n".encode("utf-8")
    message = BytesParser(policy=email_policy).parsebytes(header + body)
    filename, data = "document.bin", b""
    if not message.is_multipart():
        return filename, body
    for part in message.iter_parts():
        name = part.get_param("name", header="content-disposition")
        if name in ("file", "files"):
            filename = part.get_filename() or filename
            payload = part.get_payload(decode=True)
            data = payload if isinstance(payload, (bytes, bytearray)) else b""
            break
    return filename, bytes(data)


def read_request_file(handler: BaseHTTPRequestHandler, body: bytes):
    ctype = handler.headers.get("Content-Type", "")
    if ctype.startswith("application/json"):
        payload = json.loads(body.decode("utf-8") or "{}")
        filename = str(payload.get("filename") or payload.get("name") or "document.bin")
        raw = payload.get("content_base64") or payload.get("base64") or ""
        return filename, base64.b64decode(raw)
    if "multipart/form-data" in ctype:
        return parse_multipart(ctype, body)
    filename = handler.headers.get("X-Filename") or "document.bin"
    return filename, body


def page_count_of(doc_dict, document) -> int:
    pages = doc_dict.get("pages") or {}
    if isinstance(pages, dict) and pages:
        return len(pages)
    try:
        return int(getattr(document, "num_pages", 0) or 0)
    except Exception:
        return 0


def ocr_used(doc_dict) -> bool:
    for item in doc_dict.get("texts") or []:
        if item.get("from_ocr") or item.get("ocr"):
            return True
    return False


def convert_bytes(filename: str, data: bytes) -> dict:
    from docling.datamodel.base_models import DocumentStream

    source = DocumentStream(name=filename, stream=BytesIO(data))
    result = converter().convert(source)
    document = result.document
    exported = document.export_to_dict()
    text = ""
    try:
        text = document.export_to_markdown()
    except Exception:
        text = ""
    pages = []
    page_map = exported.get("pages") or {}
    texts = exported.get("texts") or []
    by_page = {}
    for item in texts:
        prov = (item.get("prov") or [{}])[0]
        page_no = int(prov.get("page_no") or 1)
        by_page.setdefault(page_no, []).append(str(item.get("text") or "").strip())
    page_nos = sorted(set(list(by_page) + [int(k) for k in page_map.keys() if str(k).isdigit()]))
    for n in page_nos:
        pages.append({"page": n, "text": "\n".join(t for t in by_page.get(n, []) if t)})
    tables = []
    for i, table in enumerate(exported.get("tables") or []):
        data = table.get("data") or {}
        tables.append({"name": f"Table {i + 1}", "page": ((table.get("prov") or [{}])[0].get("page_no") or 1), "data": data})
    return {
        "status": "success",
        "parser": "docling",
        "ocrUsed": ocr_used(exported),
        "pageCount": page_count_of(exported, document) or len(pages),
        "text": text,
        "pages": pages,
        "tables": tables,
        "document": {"filename": filename, "json_content": exported, "md_content": text, "text_content": text},
        "schema_name": exported.get("schema_name") or "DoclingDocument",
    }


class Handler(BaseHTTPRequestHandler):
    server_version = "StreamGraphDoclingSidecar/1.0"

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
            status, body, ctype = json_bytes({"ok": True, "engine": "docling", "parser": "docling"})
            self._send(status, body, ctype)
            return
        status, body, ctype = json_bytes({"ok": False, "error": "not found"}, 404)
        self._send(status, body, ctype)

    def do_POST(self):
        path = urlparse(self.path).path.rstrip("/") or "/"
        if path not in ("/parse", "/v1/convert/file"):
            status, body, ctype = json_bytes({"ok": False, "error": "not found"}, 404)
            self._send(status, body, ctype)
            return
        length = int(self.headers.get("Content-Length") or "0")
        if length <= 0:
            status, body, ctype = json_bytes({"status": "failure", "errors": ["empty body"]}, 400)
            self._send(status, body, ctype)
            return
        if length > MAX_UPLOAD_BYTES:
            status, body, ctype = json_bytes({"status": "failure", "errors": ["file too large"]}, 413)
            self._send(status, body, ctype)
            return
        body_in = self.rfile.read(length)
        try:
            filename, data = read_request_file(self, body_in)
            if not data:
                raise ValueError("no file in the request")
            payload = convert_bytes(filename, data)
            status, body, ctype = json_bytes(payload)
        except Exception as err:
            traceback.print_exc()
            status, body, ctype = json_bytes({"status": "failure", "errors": [str(err)[:240]]}, 500)
        self._send(status, body, ctype)


def main():
    parser = argparse.ArgumentParser(description="Optional StreamGraph Docling sidecar (MIT).")
    parser.add_argument("--host", default=HOST_DEFAULT)
    parser.add_argument("--port", type=int, default=PORT_DEFAULT)
    args = parser.parse_args()
    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    print(f"Docling sidecar listening on http://{args.host}:{args.port}", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped", flush=True)
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
