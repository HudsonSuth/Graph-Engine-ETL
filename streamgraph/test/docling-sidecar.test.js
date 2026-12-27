// Optional Docling sidecar: default built-in parser, docling / auto modes, fallbacks, errors,
// Docling Serve JSON, and the documents ETL / chunking path. A mock HTTP sidecar keeps the suite
// offline. Python and the real docling package are not required.
import { test, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readDocument, listDocuments } from '../src/documents/index.js';
import { assertDoclingUrl, resolveParser, normalizeDoclingPayload } from '../src/documents/docling.js';
import { DocumentsSource } from '../src/sources/documents.js';
import { documentsMapping } from '../src/studio/compile.js';
import { Mapper } from '../src/mapper.js';
import { GraphStore } from '../src/graph.js';
import { loadFolder } from '../src/agents/loaders.js';
import { makePdf, pdfPage, makeDocx } from './fixtures/make-documents.mjs';
import { limitsFrom } from '../src/documents/limits.js';

const ENV_KEYS = [
  'STREAMGRAPH_DOCLING_URL', 'DOCLING_URL', 'STREAMGRAPH_DOCLING_PARSER', 'DOCLING_PARSER',
  'STREAMGRAPH_DOCLING_ALLOW_REMOTE', 'DOCLING_ALLOW_REMOTE', 'DOCLING_SIDECAR_IMPL',
  'STREAMGRAPH_DOCLING_TIMEOUT_MS', 'STREAMGRAPH_OCR',
];
const saved = Object.fromEntries(ENV_KEYS.map(k => [k, process.env[k]]));
function clearDoclingEnv() { for (const k of ENV_KEYS) delete process.env[k]; }
beforeEach(clearDoclingEnv);
after(() => { for (const k of ENV_KEYS) { if (saved[k] == null) delete process.env[k]; else process.env[k] = saved[k]; } });

const tmp = () => mkdtempSync(join(tmpdir(), 'sg-docling-'));
const pdfBuf = () => makePdf([pdfPage({ title: 'Built-in invoice', paragraphs: ['Payment is due within 30 days.'] })]);
const blankPdf = n => makePdf(Array.from({ length: n }, () => []));

function listen(handler) {
  const srv = http.createServer(handler);
  return new Promise(resolve => srv.listen(0, '127.0.0.1', () => {
    const { port } = srv.address();
    resolve({ srv, url: `http://127.0.0.1:${port}`, close: () => new Promise(r => srv.close(r)) });
  }));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

const MULTI_COL = 'Left column first: berth assignment for Anne.\nRight column second: cargo tally after the left column.';
const MERGED = {
  name: 'Page 1 table 1', page: 1, location: 'page 1',
  header: ['Region', 'Q1', 'Q2'],
  rows: [{ cells: ['North', '10', '12'], row: 1 }, { cells: ['South', '8', '9'], row: 2 }],
  merges: [{ row: 0, col: 1, rowSpan: 1, colSpan: 2, text: 'Half year' }],
};

function sidecarPayload({ pages = 2, ocrUsed = false, text } = {}) {
  const pageList = Array.from({ length: pages }, (_, i) => ({
    page: i + 1,
    text: i === 0 ? (text || MULTI_COL) : `Scanned page ${i + 1} of ${pages} from Docling OCR.`,
    ocr: ocrUsed,
  }));
  return {
    status: 'success', parser: 'docling', ocrUsed, pageCount: pages,
    text: pageList.map(p => p.text).join('\n\n'),
    pages: pageList,
    tables: [MERGED],
  };
}

function servePayload() {
  return {
    status: 'success',
    document: {
      filename: 'columns.pdf',
      text_content: MULTI_COL,
      json_content: {
        schema_name: 'DoclingDocument',
        name: 'columns.pdf',
        pages: { 1: { page_no: 1, size: { width: 612, height: 792 } } },
        texts: [
          { self_ref: '#/texts/0', label: 'text', text: 'Left column first: berth assignment for Anne.', prov: [{ page_no: 1 }] },
          { self_ref: '#/texts/1', label: 'text', text: 'Right column second: cargo tally after the left column.', prov: [{ page_no: 1 }] },
        ],
        tables: [{
          self_ref: '#/tables/0',
          prov: [{ page_no: 1 }],
          data: {
            num_rows: 3, num_cols: 3,
            table_cells: [
              { text: 'Region', start_row_offset_idx: 0, end_row_offset_idx: 1, start_col_offset_idx: 0, end_col_offset_idx: 1, row_span: 1, col_span: 1, column_header: true },
              { text: 'Half year', start_row_offset_idx: 0, end_row_offset_idx: 1, start_col_offset_idx: 1, end_col_offset_idx: 3, row_span: 1, col_span: 2, column_header: true },
              { text: 'North', start_row_offset_idx: 1, end_row_offset_idx: 2, start_col_offset_idx: 0, end_col_offset_idx: 1, row_span: 1, col_span: 1 },
              { text: '10', start_row_offset_idx: 1, end_row_offset_idx: 2, start_col_offset_idx: 1, end_col_offset_idx: 2, row_span: 1, col_span: 1 },
              { text: '12', start_row_offset_idx: 1, end_row_offset_idx: 2, start_col_offset_idx: 2, end_col_offset_idx: 3, row_span: 1, col_span: 1 },
              { text: 'South', start_row_offset_idx: 2, end_row_offset_idx: 3, start_col_offset_idx: 0, end_col_offset_idx: 1, row_span: 1, col_span: 1 },
              { text: '8', start_row_offset_idx: 2, end_row_offset_idx: 3, start_col_offset_idx: 1, end_col_offset_idx: 2, row_span: 1, col_span: 1 },
              { text: '9', start_row_offset_idx: 2, end_row_offset_idx: 3, start_col_offset_idx: 2, end_col_offset_idx: 3, row_span: 1, col_span: 1 },
            ],
          },
        }],
        body: { children: [{ $ref: '#/texts/0' }, { $ref: '#/texts/1' }, { $ref: '#/tables/0' }] },
      },
    },
    errors: [],
  };
}

async function mockSidecar(opts = {}) {
  const hits = { health: 0, parse: 0, serve: 0 };
  const handle = await listen(async (req, res) => {
    const url = req.url.split('?')[0];
    if (req.method === 'GET' && (url === '/health' || url === '/')) { hits.health++; res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ ok: true, engine: 'docling' })); return; }
    await readBody(req);
    if (opts.hang) return;
    if (opts.status && url !== '/health') { hits.parse++; res.writeHead(opts.status, { 'content-type': 'application/json' }); res.end(opts.body || JSON.stringify({ status: 'failure' })); return; }
    if (opts.raw) { hits.parse++; res.writeHead(200, { 'content-type': 'application/json' }); res.end(opts.raw); return; }
    if (url === '/parse') {
      hits.parse++;
      const payload = typeof opts.payload === 'function' ? opts.payload() : (opts.payload || sidecarPayload(opts.sidecar || {}));
      const body = JSON.stringify(payload);
      res.writeHead(200, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(body) });
      res.end(body);
      return;
    }
    if (url === '/v1/convert/file') {
      hits.serve++;
      const body = JSON.stringify(opts.serve || servePayload());
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(body);
      return;
    }
    res.writeHead(404); res.end('no');
  });
  return { ...handle, hits };
}

test('default built-in parser stays unchanged when Docling is not configured', async () => {
  assert.equal(resolveParser({}), 'builtin');
  const r = await readDocument(pdfBuf(), 'invoice.pdf');
  assert.equal(r.meta.page_count, 1);
  assert.match(r.sections[0].text, /Payment is due within 30 days/);
  assert.equal(r.meta.parser, undefined);
  assert.equal(r.provenance, undefined);
  const scan = await readDocument(blankPdf(1), 'scan.pdf', {}, { ocr: false });
  assert.match(scan.notes.join(' '), /scanned PDF.*OCR, which is not included/);
  await assert.rejects(readDocument(Buffer.from('PK\u0003\u0004xxxx'), 'deck.pptx'), /not supported/);
  const dir = tmp();
  try {
    writeFileSync(join(dir, 'a.pdf'), pdfBuf());
    writeFileSync(join(dir, 'b.pptx'), Buffer.from('PK\u0003\u0004xxxx'));
    const listed = await listDocuments(dir);
    assert.deepEqual(listed.files.map(f => f.name), ['a.pdf']);
    assert.ok(listed.skipped.includes('b.pptx'));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('docling mode parses multi-column layout, merged tables, and a 35-page scan', async () => {
  const mock = await mockSidecar({ sidecar: { pages: 35, ocrUsed: true } });
  try {
    const r = await readDocument(blankPdf(35), 'scan.pdf', {}, { parser: 'docling', doclingUrl: mock.url });
    assert.equal(r.meta.parser, 'docling');
    assert.equal(r.meta.ocrUsed, true);
    assert.equal(r.meta.page_count, 35);
    assert.equal(r.provenance.parser, 'docling');
    assert.equal(r.provenance.pageCount, 35);
    assert.equal(r.sections.length, 35);
    assert.match(r.sections[0].text, /Left column first/);
    assert.ok(r.sections[0].text.indexOf('Left column first') < r.sections[0].text.indexOf('Right column second'));
    assert.match(r.sections[34].text, /Scanned page 35 of 35/);
    assert.equal(r.tables.length, 1);
    assert.deepEqual(r.tables[0].header, ['Region', 'Q1', 'Q2']);
    assert.equal(r.tables[0].merges[0].colSpan, 2);
    assert.equal(r.tables[0].merges[0].text, 'Half year');
    assert.ok(mock.hits.parse >= 1);
  } finally { await mock.close(); }
});

test('docling mode accepts a Docling Serve json_content payload in reading order', async () => {
  const mock = await mockSidecar();
  try {
    const r = await readDocument(pdfBuf(), 'columns.pdf', {}, { parser: 'docling', doclingUrl: `${mock.url}/v1/convert/file` });
    assert.equal(r.meta.parser, 'docling');
    assert.match(r.sections[0].text, /Left column first/);
    assert.ok(r.sections[0].text.indexOf('Left column first') < r.sections[0].text.indexOf('Right column second'));
    assert.equal(r.tables[0].merges.some(m => m.colSpan === 2), true);
    assert.ok(mock.hits.serve >= 1);
  } finally { await mock.close(); }
});

test('auto mode uses Docling when healthy and falls back when the sidecar is down, 500, or times out', async () => {
  const healthy = await mockSidecar({ sidecar: { pages: 2, ocrUsed: true } });
  try {
    const r = await readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'auto', doclingUrl: healthy.url });
    assert.equal(r.meta.parser, 'docling');
    assert.match(r.sections[0].text, /Left column first/);
  } finally { await healthy.close(); }

  const down = await readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'auto', doclingUrl: 'http://127.0.0.1:1' });
  assert.equal(down.meta.parser, 'builtin');
  assert.ok(down.meta.fallbackReason);
  assert.match(down.notes.join(' '), /built-in parser/);
  assert.match(down.sections[0].text, /Payment is due within 30 days/);

  const failing = await mockSidecar({ status: 500, body: 'nope' });
  try {
    const r = await readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'auto', doclingUrl: failing.url });
    assert.equal(r.meta.parser, 'builtin');
    assert.match(r.provenance.fallbackReason, /HTTP 500/);
    assert.match(r.sections[0].text, /Payment is due within 30 days/);
  } finally { await failing.close(); }

  const hung = await mockSidecar({ hang: true });
  try {
    const r = await readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'auto', doclingUrl: hung.url, timeoutMs: 150 });
    assert.equal(r.meta.parser, 'builtin');
    assert.match(r.meta.fallbackReason, /timed out/);
  } finally { hung.srv.closeAllConnections?.(); await hung.close(); }
});

test('docling mode surfaces clear errors for unreachable, HTTP, timeout, oversized, and malformed JSON', async () => {
  await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling' }), err => err.code === 'missing_url' && /URL is not set/.test(err.message));
  await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling', doclingUrl: 'http://127.0.0.1:1' }), err => err.code === 'unreachable');

  const failing = await mockSidecar({ status: 503, body: 'busy' });
  try {
    await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling', doclingUrl: failing.url }), err => err.code === 'http_error' && err.status === 503);
  } finally { await failing.close(); }

  const hung = await mockSidecar({ hang: true });
  try {
    await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling', doclingUrl: hung.url, timeoutMs: 150 }), err => err.code === 'timeout');
  } finally { hung.srv.closeAllConnections?.(); await hung.close(); }

  const huge = await mockSidecar({ raw: 'x'.repeat(5000) });
  try {
    await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling', doclingUrl: huge.url, maxResponseBytes: 100 }), err => err.code === 'oversized_response');
  } finally { await huge.close(); }

  const bad = await mockSidecar({ raw: '{not json' });
  try {
    await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling', doclingUrl: bad.url }), err => err.code === 'malformed_json');
  } finally { await bad.close(); }

  const empty = await mockSidecar({ payload: { status: 'success' } });
  try {
    await assert.rejects(readDocument(pdfBuf(), 'invoice.pdf', {}, { parser: 'docling', doclingUrl: empty.url }), err => err.code === 'invalid_payload');
  } finally { await empty.close(); }
});

test('sidecar URL must be http(s); credentials and remote hosts are refused by default', () => {
  assert.equal(assertDoclingUrl('http://127.0.0.1:5001').hostname, '127.0.0.1');
  assert.throws(() => assertDoclingUrl('file:///tmp/docling'), /http or https/);
  assert.throws(() => assertDoclingUrl('http://user:pass@127.0.0.1:5001'), /username or password/);
  assert.throws(() => assertDoclingUrl('http://example.com:5001'), /127.0.0.1 or localhost/);
  assert.equal(assertDoclingUrl('https://docling.internal:5001', { allowRemote: true }).hostname, 'docling.internal');
});

test('documents ETL and chunking consume Docling sections, tables, and provenance', async () => {
  const mock = await mockSidecar({ sidecar: { pages: 2, ocrUsed: true } });
  const dir = tmp();
  try {
    writeFileSync(join(dir, 'scan.pdf'), blankPdf(2));
    const src = new DocumentsSource({ folder: dir, topic: 'docs', parser: 'docling', doclingUrl: mock.url }, { onError: () => {} });
    const g = new GraphStore(), m = new Mapper(documentsMapping({ id: 'docs', tables: [] }));
    await src.poll(async ev => { await m.apply(ev, g); });
    const docs = g.nodes('Document');
    assert.equal(docs.length, 1);
    assert.equal(docs[0].props.parser, 'docling');
    assert.equal(docs[0].props.page_count, 2);
    assert.ok(g.nodes('Section').length >= 2);
    assert.equal(g.nodes('Table').length, 1);
  } finally { await mock.close(); rmSync(dir, { recursive: true, force: true }); }

  const mock2 = await mockSidecar({ sidecar: { pages: 2, ocrUsed: true, text: MULTI_COL } });
  const dir2 = tmp();
  process.env.STREAMGRAPH_DOCLING_URL = mock2.url;
  process.env.STREAMGRAPH_DOCLING_PARSER = 'docling';
  try {
    writeFileSync(join(dir2, 'scan.pdf'), blankPdf(2));
    const loaded = await loadFolder(dir2, { chunkSize: 800, chunkOverlap: 0 });
    assert.ok(loaded.docs.length >= 1);
    assert.match(loaded.docs.map(d => d.pageContent).join('\n'), /Left column first/);
    assert.equal(loaded.failed.length, 0);
  } finally {
    clearDoclingEnv();
    await mock2.close();
    rmSync(dir2, { recursive: true, force: true });
  }
});

test('normalizeDoclingPayload keeps merge metadata from a bare DoclingDocument', () => {
  const packed = normalizeDoclingPayload(servePayload().document.json_content, limitsFrom());
  assert.equal(packed.meta.parser, 'docling');
  assert.equal(packed.tables[0].merges[0].colSpan, 2);
});

test('docx still uses the built-in reader in builtin mode even if a sidecar URL is passed with parser builtin', async () => {
  const mock = await mockSidecar();
  try {
    const buf = makeDocx([{ h: 'Plan' }, { p: 'Keep the built-in reader.' }]);
    const r = await readDocument(buf, 'plan.docx', {}, { parser: 'builtin', doclingUrl: mock.url });
    assert.equal(r.sections[0].heading, 'Plan');
    assert.equal(mock.hits.parse, 0);
  } finally { await mock.close(); }
});
