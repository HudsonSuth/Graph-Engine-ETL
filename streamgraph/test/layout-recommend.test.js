// Layout and grouping recommendations: signals, reasons, apply-only UI, access.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { measureGraph, recommendLayout } from '../explore/shared/layout-recommend.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/layout-recommend-ui.js', import.meta.url), 'utf8');
const main = readFileSync(new URL('../explore/client/main.js', import.meta.url), 'utf8');

function graphOf(nodes, edges, extra = {}) {
  return {
    nodes: nodes.map(n => (typeof n === 'string' ? { id: n, type: extra.types?.[n] || 'Thing', label: n, properties: extra.properties?.[n] || {}, eventTime: extra.times?.[n] } : n)),
    links: edges.map(([s, t], i) => ({ id: `${s}-${t}-${i}`, s, t, directed: extra.directed !== false })),
  };
}

function treeGraph() {
  return graphOf(
    ['root', 'a', 'b', 'c', 'd', 'e', 'f'],
    [['root', 'a'], ['root', 'b'], ['a', 'c'], ['a', 'd'], ['b', 'e'], ['b', 'f']],
  );
}

function timeGraph() {
  const nodes = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8'];
  const times = Object.fromEntries(nodes.map((id, i) => [id, `2026-01-0${(i % 8) + 1}T00:00:00Z`]));
  return graphOf(nodes, [['n1', 'n2'], ['n2', 'n1'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n3']], { times, directed: true });
}

function denseGraph() {
  const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const edges = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) edges.push([ids[i], ids[j]]);
  return graphOf(ids, edges, { directed: false });
}

function geoGraph() {
  const nodes = [
    { id: 'p1', type: 'Place', properties: { lat: 40.7, lon: -74.0 } },
    { id: 'p2', type: 'Place', properties: { lat: 34.0, lon: -118.2 } },
    { id: 'p3', type: 'Place', properties: { lat: 51.5, lon: -0.12 } },
    { id: 'p4', type: 'Place', properties: { lat: 35.6, lon: 139.7 } },
    { id: 'p5', type: 'Place', properties: { lat: -33.9, lon: 151.2 } },
    { id: 'p6', type: 'Place', properties: { latitude: 48.8, longitude: 2.3 } },
  ];
  return { nodes, links: [{ s: 'p1', t: 'p2', directed: false }, { s: 'p3', t: 'p4', directed: false }] };
}

function sparseGraph() {
  return graphOf(['a', 'b', 'c', 'd', 'e', 'f'], [['a', 'b'], ['b', 'c'], ['d', 'e']], { directed: false });
}

test('Explore offers a layout recommendation with Apply and Ignore', () => {
  assert.match(html, /id="layout-reco"/);
  assert.match(html, /Apply it, or ignore it/);
  assert.match(ui, /layout-reco-apply/);
  assert.match(ui, /layout-reco-ignore/);
  assert.match(ui, /\/api\/explore\/layout-recommend/);
  assert.match(ui, /S\.scale\?\.hidden/);
  assert.match(ui, /applyRecommendation/);
  assert.doesNotMatch(ui, /applyLayoutRecommendation\(/);
  assert.match(main, /applyLayoutRecommendation/);
  assert.match(main, /#layout-kind/);
});

test('a clear hierarchy recommends hierarchy and cites levels and counts', () => {
  const g = treeGraph();
  const before = JSON.stringify(g);
  const signals = measureGraph(g);
  const rec = recommendLayout(g);
  assert.equal(JSON.stringify(g), before);
  assert.equal(signals.nodes, 7);
  assert.equal(signals.links, 6);
  assert.equal(signals.dag, true);
  assert.ok(signals.levels >= 3);
  assert.equal(rec.layout, 'hierarchy');
  assert.match(rec.reason, /7 nodes/);
  assert.match(rec.reason, /6 links/);
  assert.match(rec.reason, /levels/);
  assert.match(rec.reason, /roots?/);
});

test('a graph with time fields recommends timeline and cites the share with times', () => {
  const rec = recommendLayout(timeGraph());
  assert.equal(rec.layout, 'timeline');
  assert.match(rec.reason, /8 nodes|of 8 nodes/);
  assert.match(rec.reason, /%/);
  assert.match(rec.reason, /time/i);
  assert.ok(rec.signals.timeUnionShare >= 0.55);
});

test('a dense graph recommends a dense-friendly layout and cites density', () => {
  const rec = recommendLayout(denseGraph());
  assert.ok(['circular', 'bundle'].includes(rec.layout), rec.layout);
  assert.match(rec.reason, /density/);
  assert.match(rec.reason, /8 nodes/);
  assert.ok(rec.signals.density >= 0.22);
});

test('a geographic graph recommends geo and cites the share with coordinates', () => {
  const rec = recommendLayout(geoGraph());
  assert.equal(rec.layout, 'geo');
  assert.match(rec.reason, /6 of 6 nodes/);
  assert.match(rec.reason, /latitude and longitude/);
  assert.equal(rec.signals.geoCount, 6);
});

test('a small sparse graph recommends force and cites size and density', () => {
  const rec = recommendLayout(sparseGraph());
  assert.equal(rec.layout, 'force');
  assert.match(rec.reason, /6 nodes/);
  assert.match(rec.reason, /density/);
});

test('the same graph always gets the same recommendation', () => {
  const g = treeGraph();
  const a = recommendLayout(g);
  const shuffled = {
    nodes: [...g.nodes].reverse(),
    links: [...g.links].reverse(),
  };
  const b = recommendLayout(shuffled);
  assert.equal(a.layout, b.layout);
  assert.equal(a.reason, b.reason);
  assert.deepEqual(a.signals, b.signals);
});

test('recommendations stay read-only and name a known layout', () => {
  const rec = recommendLayout(treeGraph());
  assert.equal(rec.readOnly, true);
  assert.ok(['force', 'hierarchy', 'radial', 'circular', 'grid', 'structural', 'timeline', 'geo', 'community', 'bundle', 'symmetric', 'hyperbolic', 'embedding'].includes(rec.layout));
});

test('layout-recommend endpoint hides nodes the viewer may not see', async () => {
  process.env.STREAMGRAPH_PROCESSING = 'off';
  const { startCombined } = await import('../explore/combined.js');
  const { loadConfig } = await import('../explore/server/app.js');
  const dir = mkdtempSync(join(tmpdir(), 'sg-layout-reco-'));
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
    g.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada Lovelace' });
    g.upsertNode('Customer:c2', 'Customer', 'c2', { name: 'Bob Stone' });
    g.upsertNode('Product:p1', 'Product', 'p1', { name: 'Trail Shoe' });
    g.upsertNode('Secret:s1', 'Secret', 's1', { name: 'Project X', lat: 10, lon: 20, code: 'zz-top-secret' });
    g.upsertNode('Secret:s2', 'Secret', 's2', { name: 'Project Y', lat: 11, lon: 21 });
    g.upsertNode('Secret:s3', 'Secret', 's3', { name: 'Project Z', lat: 12, lon: 22 });
    g.upsertNode('Secret:s4', 'Secret', 's4', { name: 'Project W', lat: 13, lon: 23 });
    g.upsertEdge('BOUGHT', 'Customer:c1', 'Product:p1', {});
    g.upsertEdge('BOUGHT', 'Customer:c2', 'Product:p1', {});
    g.upsertEdge('KNOWS', 'Secret:s1', 'Secret:s2', {});
    g.upsertEdge('KNOWS', 'Secret:s2', 'Secret:s3', {});
    g.upsertEdge('KNOWS', 'Secret:s3', 'Secret:s4', {});
    await call('GET', '/api/studio/home');
    for (const [e, f, s] of [['Customer', 'name', 'low'], ['Product', 'name', 'low']]) {
      await call('POST', '/api/studio/access/field', { entity: e, field: f, sensitivity: s });
    }
    await call('POST', '/api/studio/access/rule', { rule: { name: 'Analysts cannot see secrets', effect: 'deny', subjects: { roles: ['analyst'] }, actions: ['*'], resources: { entities: ['Secret'] } } });

    const seq0 = g.maxSeq();
    const nodes0 = g.nodes().length;
    const visible = ['sg:node:Customer:c1', 'sg:node:Customer:c2', 'sg:node:Product:p1', 'sg:node:Secret:s1', 'sg:node:Secret:s2', 'sg:node:Secret:s3', 'sg:node:Secret:s4'];
    const rec = await call('POST', '/api/explore/layout-recommend', { ids: visible }, 'analyst');
    assert.equal(rec.code, 200, rec.text);
    assert.equal(rec.body.readOnly, true);
    assert.ok(!rec.text.includes('Secret') && !rec.text.includes('Project X') && !rec.text.includes('zz-top-secret'));
    assert.equal(rec.body.signals.nodes, 3);
    assert.notEqual(rec.body.layout, 'geo');
    assert.equal(g.nodes().length, nodes0);
    assert.equal(g.maxSeq(), seq0);
  } finally {
    await app.close();
    for (let i = 0; i < 10; i++) {
      try { rmSync(dir, { recursive: true, force: true }); break; }
      catch { await new Promise(r => setTimeout(r, 100 * (i + 1))); }
    }
  }
});
