// DOCLING_SIDECAR_IMPL=wrong bypasses the Docling sidecar, drops merged-table metadata, and
// truncates at 25 pages. This file asserts the correct behaviour, so it fails when that switch is set
// and passes in a normal run.
import { test, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readDocument } from '../src/documents/index.js';
import { makePdf } from './fixtures/make-documents.mjs';

const ENV_KEYS = ['STREAMGRAPH_DOCLING_URL', 'DOCLING_URL', 'STREAMGRAPH_DOCLING_PARSER', 'DOCLING_PARSER', 'STREAMGRAPH_OCR'];
const saved = Object.fromEntries(ENV_KEYS.map(k => [k, process.env[k]]));
function clearDoclingEnv() { for (const k of ENV_KEYS) delete process.env[k]; }
beforeEach(clearDoclingEnv);
after(() => { for (const k of ENV_KEYS) { if (saved[k] == null) delete process.env[k]; else process.env[k] = saved[k]; } });

const blankPdf = n => makePdf(Array.from({ length: n }, () => []));

function listen(handler) {
  const srv = http.createServer(handler);
  return new Promise(resolve => srv.listen(0, '127.0.0.1', () => {
    const { port } = srv.address();
    resolve({ srv, url: `http://127.0.0.1:${port}`, close: () => new Promise(r => srv.close(r)) });
  }));
}

function sidecarPayload() {
  const pages = Array.from({ length: 35 }, (_, i) => ({
    page: i + 1,
    text: i === 0
      ? 'Left column first: berth assignment for Anne.\nRight column second: cargo tally after the left column.'
      : `Scanned page ${i + 1} of 35 from Docling OCR.`,
    ocr: true,
  }));
  return {
    status: 'success', parser: 'docling', ocrUsed: true, pageCount: 35,
    pages,
    tables: [{
      name: 'Page 1 table 1', page: 1, header: ['Region', 'Q1', 'Q2'],
      rows: [{ cells: ['North', '10', '12'], row: 1 }],
      merges: [{ row: 0, col: 1, rowSpan: 1, colSpan: 2, text: 'Half year' }],
    }],
  };
}

async function mockSidecar() {
  return listen(async (req, res) => {
    if (req.method === 'GET') { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ok: true })); return; }
    req.resume();
    const body = JSON.stringify(sidecarPayload());
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(body);
  });
}

test('docling sidecar keeps multi-column order, merged tables, and pages past the 25-page OCR cap', async () => {
  const mock = await mockSidecar();
  try {
    const r = await readDocument(blankPdf(35), 'scan.pdf', {}, { parser: 'docling', doclingUrl: mock.url, ocr: false });
    assert.equal(r.meta.parser, 'docling', 'Docling must parse the file; the wrong build bypasses the sidecar');
    assert.equal(r.meta.page_count, 35, 'Docling is not capped at 25 pages');
    assert.equal(r.sections.length, 35);
    assert.match(r.sections[34].text, /Scanned page 35 of 35/);
    assert.ok(r.sections[0].text.indexOf('Left column first') < r.sections[0].text.indexOf('Right column second'));
    assert.ok(r.tables[0].merges?.length, 'merged-table metadata must be kept');
    assert.equal(r.tables[0].merges[0].colSpan, 2);
    assert.equal(r.provenance.parser, 'docling');
    assert.equal(r.provenance.ocrUsed, true);
  } finally { await mock.close(); }
});
