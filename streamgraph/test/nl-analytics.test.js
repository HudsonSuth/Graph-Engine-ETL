// Ask analytics: intent parsing, shared Analyze/insight/motif execution, read-only, access.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseAsk, runAnalytics, answerAsk } from '../explore/shared/nl-analytics.js';
import { runAlgorithm } from '../explore/shared/algorithms.js';
import { surfaceInsights } from '../explore/shared/insights.js';
import { findMotifs } from '../explore/shared/motifs.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/ask-ui.js', import.meta.url), 'utf8');

function graphOf(nodes, edges, types = {}) {
  return {
    nodes: nodes.map(id => ({ id, type: types[id] || 'Thing', label: id })),
    links: edges.map(([s, t], i) => ({ id: `${s}-${t}-${i}`, s, t, directed: false })),
  };
}

function clique(ids) {
  const edges = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) edges.push([ids[i], ids[j]]);
  return edges;
}

test('Explore exposes a visible Ask box without a hidden setting', () => {
  assert.match(html, /id="ask-section"/);
  assert.match(html, /id="ask"/);
  assert.match(html, /id="ask-run"/);
  assert.match(html, /id="ask-answer"/);
  assert.match(html, /id="ask-banner"/);
  assert.match(ui, /\/api\/explore\/nl-ask/);
  assert.doesNotMatch(html, /id="ask"[^>]*hidden/);
});

test('classic Ask shapes still parse', () => {
  const types = ['Customer', 'Product'];
  assert.equal(parseAsk('how many customers', { types }).kind, 'count');
  assert.equal(parseAsk('show customers where city is Boston', { types }).kind, 'query');
  assert.equal(parseAsk('path from Ada to Trail Shoe', { types }).kind, 'path');
  assert.equal(parseAsk('who is connected to Ada', { types }).kind, 'neighbours');
  assert.equal(parseAsk('top 10 most connected', { types }).kind, 'top');
});

test('analytics intents parse, including bridges between communities', () => {
  assert.equal(parseAsk('highest betweenness nodes').kind, 'centrality');
  assert.equal(parseAsk('highest betweenness nodes').metric, 'betweenness');
  assert.equal(parseAsk('top 5 nodes by closeness').metric, 'closeness');
  assert.equal(parseAsk('top 3 nodes by eigenvector').metric, 'eigenvector');
  const bridges = parseAsk('highest-betweenness bridges between community A and B');
  assert.equal(bridges.kind, 'bridges-between');
  assert.equal(bridges.communityA, 'A');
  assert.equal(bridges.communityB, 'B');
  assert.equal(parseAsk('outliers').kind, 'outliers');
  assert.equal(parseAsk('dense clusters').kind, 'clusters');
  assert.equal(parseAsk('hubs').kind, 'motifs');
  assert.equal(parseAsk('triangles').motif, 'triangle');
  assert.equal(parseAsk('graph density').kind, 'density');
});

test('unknown types, communities, and write questions fail clearly', () => {
  const missing = parseAsk('how many widgets', { types: ['Customer'] });
  assert.equal(missing.ok, false);
  assert.match(missing.answer, /couldn't find a type named "widgets"/);
  const write = parseAsk('delete all customers');
  assert.equal(write.kind, 'write');
  assert.match(write.answer, /read-only/);
  const unknown = parseAsk('paint the graph purple');
  assert.equal(unknown.ok, false);
  assert.match(unknown.answer, /could not read that question/);
});

test('highest betweenness uses the same Analyze betweenness values', () => {
  const g = graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'd']]);
  const expected = runAlgorithm('betweenness', { nodes: g.nodes.map(n => n.id), links: g.links });
  const plan = parseAsk('highest betweenness nodes');
  const result = runAnalytics(plan, g, { labels: id => id });
  assert.equal(result.values.b, expected.values.b);
  assert.equal(result.values.c, expected.values.c);
  assert.ok(result.nodeIds.includes('b') || result.nodeIds.includes('c'));
  assert.match(result.answer, /betweenness/i);
  assert.match(result.answer, /\d/);
});

test('bridges, outliers, and dense clusters reuse insight surfacing', () => {
  const path = graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'd']]);
  const insights = surfaceInsights({ nodes: path.nodes.map(n => n.id), links: path.links });
  const bridges = runAnalytics(parseAsk('bridges'), path, { labels: id => id });
  assert.deepEqual(bridges.nodeIds.filter(id => insights.bridges.nodes.some(n => n.id === id)).sort(), insights.bridges.nodes.map(n => n.id).sort());
  assert.match(bridges.answer, /articulation|bridge/i);

  const cluster = graphOf(
    ['a', 'b', 'c', 'd', 'e', 'x'],
    [...clique(['a', 'b', 'c', 'd', 'e']), ['e', 'x']],
  );
  const found = surfaceInsights({ nodes: cluster.nodes.map(n => n.id), links: cluster.links });
  const dense = runAnalytics(parseAsk('dense clusters'), cluster, { labels: id => id });
  assert.equal(found.clusters.length > 0, dense.nodeIds.length > 0);
  if (found.clusters.length) assert.match(dense.answer, /density/);
});

test('triangles and hubs reuse motif detection', () => {
  const g = graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'a'], ['c', 'd']]);
  const motifs = findMotifs({ nodes: g.nodes.map(n => n.id), links: g.links });
  const triangles = runAnalytics(parseAsk('triangles'), g, { labels: id => id });
  assert.equal(motifs.byType.triangle.length, 1);
  assert.match(triangles.answer, /1 triangle/);
  assert.deepEqual(triangles.nodeIds.sort(), ['a', 'b', 'c']);
});

test('bridges between missing communities say so instead of guessing', () => {
  const g = graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c']]);
  const result = runAnalytics(parseAsk('bridges between community Q and Z'), g, { labels: id => id, types: ['Thing'] });
  assert.equal(result.missing, true);
  assert.match(result.answer, /couldn't find community or type/);
});

test('answerAsk stays read-only and explains unsupported questions', () => {
  const g = graphOf(['a', 'b'], [['a', 'b']]);
  const before = JSON.stringify(g);
  const miss = answerAsk('who won the cup', g);
  assert.equal(miss.understood, false);
  const write = answerAsk('delete node a', g);
  assert.match(write.answer, /read-only/);
  assert.equal(JSON.stringify(g), before);
});

test('nl-ask endpoint is read-only and hides nodes the viewer may not see', async () => {
  process.env.STREAMGRAPH_PROCESSING = 'off';
  const { startCombined } = await import('../explore/combined.js');
  const { loadConfig } = await import('../explore/server/app.js');
  const dir = mkdtempSync(join(tmpdir(), 'sg-nl-ask-'));
  const app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')) });
  const base = `http://127.0.0.1:${app.port}`;
  const g = app.sg.app.graph;
  const call = async (m, p, b, as) => {
    const r = await fetch(base + p, { method: m, headers: { 'content-type': 'application/json', ...(as ? { 'x-sg-as': as } : {}) }, body: b === undefined ? undefined : JSON.stringify(b) });
    const t = await r.text();
    let j; try { j = JSON.parse(t); } catch { j = t; }
    return { code: r.status, body: j, text: t };
  };
  try {
    g.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada Lovelace', city: 'Boston' });
    g.upsertNode('Customer:c2', 'Customer', 'c2', { name: 'Bob Stone', city: 'Austin' });
    g.upsertNode('Product:p1', 'Product', 'p1', { name: 'Trail Shoe', price: 90 });
    g.upsertNode('Secret:s1', 'Secret', 's1', { name: 'Project X', code: 'zz-top-secret' });
    g.upsertEdge('BOUGHT', 'Customer:c1', 'Product:p1', {});
    g.upsertEdge('BOUGHT', 'Customer:c2', 'Product:p1', {});
    g.upsertEdge('KNOWS', 'Customer:c1', 'Secret:s1', {});
    await call('GET', '/api/studio/home');
    for (const [e, f, s] of [['Customer', 'name', 'low'], ['Customer', 'city', 'low'], ['Product', 'name', 'low'], ['Product', 'price', 'low']]) {
      await call('POST', '/api/studio/access/field', { entity: e, field: f, sensitivity: s });
    }
    await call('POST', '/api/studio/access/rule', { rule: { name: 'Analysts cannot see secrets', effect: 'deny', subjects: { roles: ['analyst'] }, actions: ['*'], resources: { entities: ['Secret'] } } });

    const seq0 = g.maxSeq();
    const nodes0 = g.nodes().length;
    const classic = await call('POST', '/api/explore/nl-ask', { question: 'how many customers' });
    assert.equal(classic.code, 200, classic.text);
    assert.match(classic.body.answer, /2 Customers/);

    const connected = await call('POST', '/api/explore/nl-ask', { question: 'who is connected to Ada Lovelace' }, 'analyst');
    assert.equal(connected.code, 200, connected.text);
    assert.ok(!connected.text.includes('Secret') && !connected.text.includes('Project X') && !connected.text.includes('zz-top-secret'));

    const secretAsk = await call('POST', '/api/explore/nl-ask', { question: 'who is connected to Project X' }, 'analyst');
    assert.equal(secretAsk.code, 200, secretAsk.text);
    assert.match(secretAsk.body.answer, /couldn't find "Project X"/);
    assert.ok(!secretAsk.text.includes('Secret') && !secretAsk.text.includes('zz-top-secret'));

    const analytics = await call('POST', '/api/explore/nl-ask', { question: 'highest betweenness nodes' }, 'analyst');
    assert.equal(analytics.code, 200, analytics.text);
    assert.ok(!analytics.text.includes('Secret') && !analytics.text.includes('Project X'));
    assert.match(analytics.body.answer, /betweenness/i);

    const write = await call('POST', '/api/explore/nl-ask', { question: 'delete all customers' }, 'analyst');
    assert.equal(write.code, 200);
    assert.match(write.body.answer, /read-only/);
    assert.equal(g.nodes().length, nodes0);
    assert.equal(g.maxSeq(), seq0);
    assert.ok(g.hasNode('Customer:c1'));
  } finally {
    await app.close();
    // Windows can keep the data dir locked for a moment after close.
    for (let i = 0; i < 10; i++) {
      try { rmSync(dir, { recursive: true, force: true }); break; }
      catch { await new Promise(r => setTimeout(r, 100 * (i + 1))); }
    }
  }
});
