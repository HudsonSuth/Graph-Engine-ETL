// LANGEXTRACT_IMPL=wrong skips the LangExtract sidecar, drops spans, and skips span validation.
// This file asserts the correct behaviour, so it fails when that switch is set and passes in a normal run.
import { test, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GOOD_KEY } from './fixtures/fake-chat-model.js';
import { createHarness } from '../src/llm/index.js';
import { Pipeline } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { extractWithLangextract, validateSpan } from '../src/llm/langextract.js';
import { pendingReviews } from '../src/agents/review.js';

const ENV_KEYS = ['STREAMGRAPH_LANGEXTRACT_URL', 'LANGEXTRACT_URL', 'STREAMGRAPH_LANGEXTRACT_EXTRACTOR', 'LANGEXTRACT_EXTRACTOR'];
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
  properties: { person: { type: 'string' }, intent: { type: 'string', enum: ['refund', 'other'] } },
  required: ['person', 'intent'],
};

function listen(handler) {
  const srv = http.createServer(handler);
  return new Promise(resolve => srv.listen(0, '127.0.0.1', () => {
    const { port } = srv.address();
    resolve({ srv, url: `http://127.0.0.1:${port}`, close: () => new Promise(r => srv.close(r)) });
  }));
}

function spanAt(text, quote, field) {
  const start = text.indexOf(quote);
  return { field, class: field, text: quote, quote, start, end: start + quote.length, alignment: 'exact' };
}

async function mockSidecar() {
  return listen(async (req, res) => {
    if (req.method === 'GET') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, engine: 'langextract', provider: 'ollama', model: 'gemma2:2b' }));
      return;
    }
    req.resume();
    const body = JSON.stringify({
      status: 'success', extractor: 'langextract', provider: 'ollama', model: 'gemma2:2b',
      fields: { person: 'Ada', intent: 'refund' },
      candidates: [
        spanAt(SOURCE, 'Ada', 'person'),
        spanAt(SOURCE, 'refund', 'intent'),
        { field: 'clause', class: 'clause', text: 'Ada', quote: 'Ada', start: 10, end: 13, alignment: 'exact' },
      ],
    });
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(body);
  });
}

test('langextract keeps validated exact spans and marks mismatched offsets unaligned', async () => {
  const mismatch = validateSpan(SOURCE, { field: 'person', quote: 'Ada', start: 4, end: 7, alignment: 'exact' });
  assert.equal(mismatch.alignment, 'unaligned', 'Node must re-check sidecar offsets against the source text');
  const mock = await mockSidecar();
  try {
    const packed = await extractWithLangextract(SOURCE, SCHEMA, { extractor: 'langextract', langextractUrl: mock.url });
    assert.equal(packed.extractor, 'langextract', 'LangExtract must extract; the wrong build bypasses the sidecar');
    assert.ok(packed.spans.length >= 2, 'spans must be kept');
    assert.equal(packed.spans.find(s => s.field === 'person').alignment, 'exact');
    assert.equal(SOURCE.slice(packed.spans.find(s => s.field === 'person').start, packed.spans.find(s => s.field === 'person').end), 'Ada');
    assert.equal(packed.spans.find(s => s.field === 'clause').alignment, 'unaligned');

    const policy = new PolicyStore(), engine = new AbacEngine(policy);
    const h = createHarness({ dataDir: mkdtempSync(join(tmpdir(), 'sglx-w-')), env: { FAKE_KEY: GOOD_KEY }, engine });
    harnesses.push(h);
    const cfg = h.models();
    cfg.models['fake-x'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:FAKE_KEY', transport: 'direct' };
    h.saveModels(cfg, { isAdmin: true });
    const ensure = (label, f) => policy.register({ nodeTypes: [{ label, props: f }], edgeTypes: [] });
    const dir = mkdtempSync(join(tmpdir(), 'sglx-wsrc-'));
    writeFileSync(join(dir, 'in.ndjson'), JSON.stringify({ id: 'n1', note: SOURCE }) + '\n');
    const flow = {
      name: 'lx-wrong', baseDir: dir, models: { default: 'fake-x' },
      steps: [
        { id: 'src', type: 'file', config: { path: 'in.ndjson', topic: 'notes' } },
        { id: 'ext', type: 'llm_extract', config: { field: 'note', schema: SCHEMA, extractor: 'langextract', langextractUrl: mock.url } },
        { id: 'sink', type: 'graph', config: { mapping: { notes: { nodes: [{ label: 'Note', key: 'id', props: '*' }] } } } },
      ],
      links: [{ from: 'src', to: 'ext' }, { from: 'ext', to: 'sink' }],
    };
    const g = new GraphStore(), p = new Pipeline(flow, { graph: g, ctx: { llm: { harness: h, engine, subject: engine.subject('owner'), ensure } } });
    const errs = [];
    p.on('error-event', e => errs.push(e));
    await p.runOnce();
    assert.deepEqual(errs, []);
    const n = g.getNode('Note:n1').props;
    assert.equal(n._llm.extractor, 'langextract');
    assert.ok(n._llm.spans?.length, 'provenance must keep the span list');
    const reviews = pendingReviews(g);
    assert.ok(reviews[0].spans.length, 'the review queue must carry spans');
    assert.match(reviews[0].spans.find(s => s.field === 'person').highlightHtml, /<mark>Ada<\/mark>/);
  } finally { await mock.close(); }
});
