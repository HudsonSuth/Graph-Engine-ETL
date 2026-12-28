// Optional LangExtract sidecar: default built-in llm_extract, langextract / auto modes, span
// validation, fallbacks, structured errors, and review-queue snippets. A mock HTTP sidecar keeps
// the suite offline. Python, LangExtract, and model keys are not required.
import { test, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { FakeChatModel, GOOD_KEY } from './fixtures/fake-chat-model.js';
import { createHarness } from '../src/llm/index.js';
import { Pipeline, validateFlow } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { pendingReviews } from '../src/agents/review.js';
import {
  resolveExtractor, validateSpan, extractWithLangextract, assertLangextractUrl, escapeHtml,
} from '../src/llm/langextract.js';

const ENV_KEYS = [
  'STREAMGRAPH_LANGEXTRACT_URL', 'LANGEXTRACT_URL', 'STREAMGRAPH_LANGEXTRACT_EXTRACTOR', 'LANGEXTRACT_EXTRACTOR',
  'STREAMGRAPH_LANGEXTRACT_ALLOW_REMOTE', 'LANGEXTRACT_ALLOW_REMOTE', 'LANGEXTRACT_IMPL',
  'STREAMGRAPH_LANGEXTRACT_TIMEOUT_MS',
];
const saved = Object.fromEntries(ENV_KEYS.map(k => [k, process.env[k]]));
function clearLangextractEnv() { for (const k of ENV_KEYS) delete process.env[k]; }
beforeEach(clearLangextractEnv);
const harnesses = [];
after(async () => {
  for (const k of ENV_KEYS) { if (saved[k] == null) delete process.env[k]; else process.env[k] = saved[k]; }
  for (const h of harnesses) await h.close();
});

const SOURCE = 'Ada wants a refund of $12.50 on 2026-03-01.';
const SCHEMA = {
  type: 'object',
  properties: {
    person: { type: 'string' },
    intent: { type: 'string', enum: ['refund', 'other'] },
    amount: { type: 'string' },
    when: { type: 'string' },
  },
  required: ['person', 'intent'],
};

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

function spanAt(text, quote, field) {
  const start = text.indexOf(quote);
  return { field, class: field, text: quote, quote, start, end: start + quote.length, alignment: 'exact' };
}

function sidecarPayload(text = SOURCE, extra = {}) {
  return {
    status: 'success', extractor: 'langextract', provider: 'ollama', model: 'gemma2:2b',
    fields: { person: 'Ada', intent: 'refund', amount: '$12.50', when: '2026-03-01' },
    candidates: [
      spanAt(text, 'Ada', 'person'),
      spanAt(text, 'refund', 'intent'),
      spanAt(text, '$12.50', 'amount'),
      spanAt(text, '2026-03-01', 'when'),
      ...(extra.candidates || []),
    ],
    ...extra.payload,
  };
}

async function mockSidecar(opts = {}) {
  const hits = { health: 0, extract: 0 };
  const handle = await listen(async (req, res) => {
    const url = req.url.split('?')[0];
    if (req.method === 'GET' && (url === '/health' || url === '/')) {
      hits.health++;
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, engine: 'langextract', provider: opts.provider || 'ollama', model: opts.model || 'gemma2:2b', locality: opts.locality || 'local' }));
      return;
    }
    const body = await readBody(req);
    if (opts.hang) return;
    if (opts.status && url !== '/health') { hits.extract++; res.writeHead(opts.status, { 'content-type': 'application/json' }); res.end(opts.body || JSON.stringify({ status: 'failure' })); return; }
    if (opts.raw) { hits.extract++; res.writeHead(200, { 'content-type': 'application/json' }); res.end(opts.raw); return; }
    if (url === '/extract') {
      hits.extract++;
      let text = SOURCE;
      try { text = JSON.parse(body.toString('utf8') || '{}').text || SOURCE; } catch { /* keep */ }
      const payload = typeof opts.payload === 'function' ? opts.payload(text) : (opts.payload || sidecarPayload(text, opts.sidecar || {}));
      const out = JSON.stringify(payload);
      res.writeHead(200, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(out) });
      res.end(out);
      return;
    }
    res.writeHead(404); res.end('no');
  });
  return { ...handle, hits };
}

const ENV = { FAKE_KEY: GOOD_KEY };
function setup() {
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const h = createHarness({ dataDir: mkdtempSync(join(tmpdir(), 'sglx-h-')), env: ENV, engine });
  harnesses.push(h);
  const cfg = h.models();
  cfg.models['fake-x'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:FAKE_KEY', transport: 'direct' };
  h.saveModels(cfg, { isAdmin: true });
  const ensure = (label, f) => policy.register({ nodeTypes: [{ label, props: f }], edgeTypes: [] });
  return { llm: { harness: h, engine, subject: engine.subject('owner'), ensure } };
}

function ndjson(rows) {
  const d = mkdtempSync(join(tmpdir(), 'sglx-src-'));
  writeFileSync(join(d, 'in.ndjson'), rows.map(r => JSON.stringify(r)).join('\n') + '\n');
  return d;
}

function flowOf(dir, extractCfg) {
  const steps = [
    { id: 'src', type: 'file', config: { path: 'in.ndjson', topic: 'notes' } },
    { id: 'ext', type: 'llm_extract', config: { field: 'note', schema: SCHEMA, ...extractCfg } },
    { id: 'sink', type: 'graph', config: { mapping: { notes: { nodes: [{ label: 'Note', key: 'id', props: '*' }] } } } },
  ];
  return { name: 'lx-test', baseDir: dir, models: { default: 'fake-x' }, steps, links: [{ from: 'src', to: 'ext' }, { from: 'ext', to: 'sink' }] };
}

async function runFlow(flow, llm) {
  const g = new GraphStore(), p = new Pipeline(flow, { graph: g, ctx: { llm } });
  const errs = [];
  p.on('error-event', e => errs.push(e));
  await p.runOnce();
  return { g, p, errs };
}

test('default builtin llm_extract stays unchanged when LangExtract is not configured', async () => {
  assert.equal(resolveExtractor({}), 'builtin');
  const dir = ndjson([{ id: 'n1', note: SOURCE }]);
  const { llm } = setup();
  const flow = flowOf(dir, {});
  assert.deepEqual(validateFlow(flow), []);
  const { g, errs } = await runFlow(flow, llm);
  assert.deepEqual(errs, []);
  const n = g.getNode('Note:n1').props;
  assert.equal(n.intent, 'refund');
  assert.equal(typeof n.person, 'string');
  assert.equal(n._llm.extractor, undefined);
  assert.equal(n._llm.spans, undefined);
  assert.equal(n.llm_extractor, undefined);
  assert.ok(n._llm.generated.by.startsWith('grokbot/'));
});

test('langextract mode returns candidates with validated exact spans', async () => {
  const mock = await mockSidecar();
  try {
    const packed = await extractWithLangextract(SOURCE, SCHEMA, { extractor: 'langextract', langextractUrl: mock.url });
    assert.equal(packed.extractor, 'langextract');
    assert.equal(packed.fields.person, 'Ada');
    assert.equal(packed.spans.length, 4);
    for (const span of packed.spans) {
      assert.equal(span.alignment, 'exact');
      assert.equal(SOURCE.slice(span.start, span.end), span.quote);
    }
    assert.ok(mock.hits.health >= 1);
    assert.ok(mock.hits.extract >= 1);

    const dir = ndjson([{ id: 'n1', note: SOURCE }]);
    const { llm } = setup();
    const { g, errs } = await runFlow(flowOf(dir, { extractor: 'langextract', langextractUrl: mock.url }), llm);
    assert.deepEqual(errs, []);
    const n = g.getNode('Note:n1').props;
    assert.equal(n.person, 'Ada');
    assert.equal(n._llm.extractor, 'langextract');
    assert.equal(n._llm.provider, 'ollama');
    assert.equal(n._llm.model, 'gemma2:2b');
    assert.equal(n.llm_extractor, 'langextract');
    assert.ok(n._llm.spans.every(s => s.alignment === 'exact'));
    assert.equal(n._llm.generated.by, 'grokbot/lx-test/ext');
    assert.equal(n.trust_tier, 'unverified');
  } finally { await mock.close(); }
});

test('mismatched and out-of-range spans become unaligned and are not rewritten', () => {
  const exact = validateSpan(SOURCE, spanAt(SOURCE, 'Ada', 'person'));
  assert.equal(exact.alignment, 'exact');
  const mismatch = validateSpan(SOURCE, { field: 'person', quote: 'Ada', start: 4, end: 7, alignment: 'exact' });
  assert.equal(mismatch.alignment, 'unaligned');
  assert.equal(mismatch.start, 4);
  assert.equal(mismatch.end, 7);
  const oob = validateSpan(SOURCE, { field: 'person', quote: 'Ada', start: 0, end: 400, alignment: 'exact' });
  assert.equal(oob.alignment, 'unaligned');
  const missing = validateSpan(SOURCE, { field: 'person', quote: 'Ada', alignment: 'exact' });
  assert.equal(missing.alignment, 'unaligned');
  assert.equal(missing.start, null);
});

test('langextract mode marks sidecar span mismatches unaligned', async () => {
  const mock = await mockSidecar({
    payload: text => sidecarPayload(text, {
      candidates: [
        { field: 'clause', class: 'clause', text: 'Ada', quote: 'Ada', start: 10, end: 13, alignment: 'exact' },
        { field: 'ghost', class: 'ghost', text: 'nope', quote: 'nope', start: 0, end: 999, alignment: 'exact' },
      ],
    }),
  });
  try {
    const packed = await extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: mock.url });
    const bad = packed.spans.filter(s => s.field === 'clause' || s.field === 'ghost');
    assert.equal(bad.length, 2);
    assert.ok(bad.every(s => s.alignment === 'unaligned'));
    assert.equal(packed.spans.find(s => s.field === 'person').alignment, 'exact');
  } finally { await mock.close(); }
});

test('auto mode uses LangExtract when healthy and falls back when the sidecar is down, 500, or times out', async () => {
  const healthy = await mockSidecar();
  try {
    const dir = ndjson([{ id: 'n1', note: SOURCE }]);
    const { llm } = setup();
    const { g, errs } = await runFlow(flowOf(dir, { extractor: 'auto', langextractUrl: healthy.url }), llm);
    assert.deepEqual(errs, []);
    assert.equal(g.getNode('Note:n1').props._llm.extractor, 'langextract');
  } finally { await healthy.close(); }

  const dirDown = ndjson([{ id: 'n1', note: SOURCE }]);
  const setupDown = setup();
  const down = await runFlow(flowOf(dirDown, { extractor: 'auto', langextractUrl: 'http://127.0.0.1:1' }), setupDown.llm);
  assert.deepEqual(down.errs, []);
  const downNode = down.g.getNode('Note:n1').props;
  assert.equal(downNode.intent, 'refund');
  assert.equal(downNode._llm.extractor, 'builtin');
  assert.ok(downNode._llm.fallbackReason);

  const failing = await mockSidecar({ status: 500, body: 'nope' });
  try {
    const dir = ndjson([{ id: 'n1', note: SOURCE }]);
    const { llm } = setup();
    const { g, errs } = await runFlow(flowOf(dir, { extractor: 'auto', langextractUrl: failing.url }), llm);
    assert.deepEqual(errs, []);
    assert.equal(g.getNode('Note:n1').props._llm.extractor, 'builtin');
    assert.match(g.getNode('Note:n1').props._llm.fallbackReason, /HTTP 500/);
  } finally { await failing.close(); }

  const hung = await mockSidecar({ hang: true });
  try {
    const dir = ndjson([{ id: 'n1', note: SOURCE }]);
    const { llm } = setup();
    const { g, errs } = await runFlow(flowOf(dir, { extractor: 'auto', langextractUrl: hung.url, timeoutMs: 150 }), llm);
    assert.deepEqual(errs, []);
    assert.equal(g.getNode('Note:n1').props._llm.extractor, 'builtin');
    assert.match(g.getNode('Note:n1').props._llm.fallbackReason, /timed out/);
  } finally { hung.srv.closeAllConnections?.(); await hung.close(); }
});

test('langextract mode surfaces structured errors for missing URL, unreachable, HTTP, timeout, oversized, and malformed JSON', async () => {
  await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { extractor: 'langextract' }), err => err.code === 'missing_url');
  await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: 'http://127.0.0.1:1' }), err => err.code === 'unreachable');

  const failing = await mockSidecar({ status: 503, body: 'busy' });
  try {
    await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: failing.url }), err => err.code === 'http_error' && err.status === 503);
  } finally { await failing.close(); }

  const hung = await mockSidecar({ hang: true });
  try {
    await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: hung.url, timeoutMs: 150 }), err => err.code === 'timeout');
  } finally { hung.srv.closeAllConnections?.(); await hung.close(); }

  const huge = await mockSidecar({ raw: 'x'.repeat(5000) });
  try {
    await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: huge.url, maxResponseBytes: 100 }), err => err.code === 'oversized_response');
  } finally { await huge.close(); }

  const bad = await mockSidecar({ raw: '{not json' });
  try {
    await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: bad.url }), err => err.code === 'malformed_json');
  } finally { await bad.close(); }

  const empty = await mockSidecar({ payload: { status: 'success' } });
  try {
    await assert.rejects(extractWithLangextract(SOURCE, SCHEMA, { langextractUrl: empty.url }), err => err.code === 'invalid_payload');
  } finally { await empty.close(); }

  const dir = ndjson([{ id: 'n1', note: SOURCE }]);
  const { llm } = setup();
  const { errs } = await runFlow(flowOf(dir, { extractor: 'langextract' }), llm);
  assert.ok(errs.length >= 1);
  assert.match(String(errs[0].message || ''), /URL is not set|LangExtract/);
});

test('sidecar URL must be http(s); credentials and remote hosts are refused by default', () => {
  assert.equal(assertLangextractUrl('http://127.0.0.1:5002').hostname, '127.0.0.1');
  assert.throws(() => assertLangextractUrl('file:///tmp/langextract'), /http or https/);
  assert.throws(() => assertLangextractUrl('http://user:pass@127.0.0.1:5002'), /username or password/);
  assert.throws(() => assertLangextractUrl('http://example.com:5002'), /127.0.0.1 or localhost/);
  assert.equal(assertLangextractUrl('https://langextract.internal:5002', { allowRemote: true }).hostname, 'langextract.internal');
});

test('review queue data carries spans and escapes HTML in snippets', async () => {
  const source = 'Ada <script>alert(1)</script> wants a refund.';
  const g = new GraphStore();
  g.upsertNode('Note:xss', 'Note', 'xss', {
    text: source,
    trust_tier: 'unverified',
    status: 'draft',
    generated_by: 'grokbot/lx-test/ext',
    llm_model: 'gemma2:2b',
    llm_extractor: 'langextract',
    llm_source: source,
    llm_spans: [{
      field: 'person', class: 'person', text: 'Ada', quote: 'Ada', start: 0, end: 3, alignment: 'exact',
    }, {
      field: 'note', class: 'note', text: '<script>alert(1)</script>', quote: '<script>alert(1)</script>',
      start: source.indexOf('<script>'), end: source.indexOf('<script>') + '<script>alert(1)</script>'.length, alignment: 'exact',
    }],
  });
  const rows = pendingReviews(g);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].spans.length, 2);
  assert.equal(rows[0].spans[0].alignment, 'exact');
  assert.match(rows[0].spans[0].highlightHtml, /<mark>Ada<\/mark>/);
  assert.match(rows[0].spans[1].highlightHtml, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(rows[0].spans[1].highlightHtml, /<script>/);
  assert.equal(escapeHtml('<b>'), '&lt;b&gt;');
});

test('builtin extractor ignores a configured sidecar URL', async () => {
  const mock = await mockSidecar();
  try {
    const dir = ndjson([{ id: 'n1', note: SOURCE }]);
    const { llm } = setup();
    const { g, errs } = await runFlow(flowOf(dir, { extractor: 'builtin', langextractUrl: mock.url }), llm);
    assert.deepEqual(errs, []);
    assert.equal(g.getNode('Note:n1').props.intent, 'refund');
    assert.equal(g.getNode('Note:n1').props._llm.extractor, undefined);
    assert.equal(mock.hits.extract, 0);
  } finally { await mock.close(); }
});
