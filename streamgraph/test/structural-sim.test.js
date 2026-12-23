// Role-based structural similarity: neighbourhood degree profiles next to Jaccard.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { algorithms as A } from '../explore/shared/algorithms-impl.js';
import { degreeProfiles, profileSimilarity, structuralSim } from '../explore/shared/structural-sim-impl.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/core-loop.js', import.meta.url), 'utf8');

function inputOf(nodes, edges) {
  return { nodes, links: edges.map(([s, t], i) => ({ id: `${s}|${t}|${i}`, s, t, directed: false })) };
}

/** Two disjoint stars: same hub / leaf roles, no shared neighbours. */
function twoStars() {
  return inputOf(
    ['hubA', 'a1', 'a2', 'a3', 'a4', 'hubB', 'b1', 'b2', 'b3', 'b4'],
    [
      ['hubA', 'a1'], ['hubA', 'a2'], ['hubA', 'a3'], ['hubA', 'a4'],
      ['hubB', 'b1'], ['hubB', 'b2'], ['hubB', 'b3'], ['hubB', 'b4'],
    ],
  );
}

/** Degree-3 nodes whose neighbour roles differ: leaves versus hubs. */
function mixedRoles() {
  return inputOf(
    ['leafHub', 'l1', 'l2', 'l3', 'twin', 't1', 't2', 't3', 'bridge', 'h1', 'h2', 'h3', 'x1', 'x2', 'y1', 'y2', 'z1', 'z2'],
    [
      ['leafHub', 'l1'], ['leafHub', 'l2'], ['leafHub', 'l3'],
      ['twin', 't1'], ['twin', 't2'], ['twin', 't3'],
      ['bridge', 'h1'], ['bridge', 'h2'], ['bridge', 'h3'],
      ['h1', 'x1'], ['h1', 'x2'], ['h2', 'y1'], ['h2', 'y2'], ['h3', 'z1'], ['h3', 'z2'],
    ],
  );
}

function independentScore(input, u, v) {
  const N = new Map(input.nodes.map(id => [id, new Set()]));
  for (const l of input.links) { if (l.s === l.t) continue; N.get(l.s).add(l.t); N.get(l.t).add(l.s); }
  const deg = id => N.get(id).size;
  const hist = id => { const h = new Map(); for (const n of N.get(id)) h.set(deg(n), (h.get(deg(n)) || 0) + 1); return h; };
  const cosine = (A, B) => {
    if (!A.size && !B.size) return 1;
    if (!A.size || !B.size) return 0;
    let dot = 0, na = 0, nb = 0;
    for (const [k, va] of A) { na += va * va; if (B.has(k)) dot += va * B.get(k); }
    for (const vb of B.values()) nb += vb * vb;
    return na && nb ? dot / Math.sqrt(na * nb) : 0;
  };
  const du = deg(u), dv = deg(v);
  const ratio = du === 0 && dv === 0 ? 1 : Math.min(du, dv) / Math.max(du, dv, 1);
  return cosine(hist(u), hist(v)) * ratio;
}

test('Explore offers role similarity next to Jaccard and a compare action', () => {
  assert.match(html, /id="algo-result"/);
  assert.match(ui, /Similar nodes \(Jaccard\)/);
  assert.match(ui, /Similar nodes \(role\)/);
  assert.match(ui, /Compare Jaccard and role/);
  assert.match(ui, /structural_sim/);
  assert.match(ui, /sim-compare/);
  assert.match(ui, /Jaccard \(shared neighbours\)/);
  assert.match(ui, /Role \(degree profiles\)/);
});

test('Jaccard top-k still ranks shared-neighbour nodes and ignores a disjoint hub', () => {
  const input = twoStars();
  const jac = A.runAlgorithm('jaccard', input, { node: 'hubA', k: 8 });
  assert.equal(jac.level, 'node');
  assert.ok(!('hubB' in jac.values), 'Jaccard must not list the disjoint hub');
  assert.ok(Object.keys(jac.values).every(id => id.startsWith('a')), 'Jaccard stays inside hubA\'s two-hop leaves');
});

test('role similarity ranks the disjoint hub with hubA even though they share no neighbours', () => {
  const input = twoStars();
  const role = A.runAlgorithm('structural_sim', input, { node: 'hubA', k: 5 });
  assert.equal(role.algo, 'structural_sim');
  assert.equal(role.level, 'node');
  assert.ok(role.values.hubB > 0.99, `disjoint hub score ${role.values.hubB}`);
  assert.ok(role.values.hubB > (role.values.a1 ?? 0), 'the other hub must outrank a leaf');
  const jac = A.runAlgorithm('jaccard', input, { node: 'hubA', k: 8 });
  assert.notDeepEqual(Object.keys(role.values).sort(), Object.keys(jac.values).sort());
});

test('role similarity ranks a matching leaf above a hub when the query is a leaf', () => {
  const input = twoStars();
  const role = A.runAlgorithm('structural_sim', input, { node: 'a1', k: 6 });
  assert.ok(role.values.b1 > 0.99, `matching leaf score ${role.values.b1}`);
  assert.ok(role.values.b1 > (role.values.hubA ?? 0));
  assert.ok(role.values.b1 > (role.values.hubB ?? 0));
});

test('neighbourhood degree profiles separate same-degree nodes with different neighbour roles', () => {
  const input = mixedRoles();
  const role = structuralSim(input, { node: 'leafHub', k: 8 });
  assert.ok(role.values.twin > 0.99, `twin star score ${role.values.twin}`);
  assert.ok(role.values.twin > role.values.bridge, `twin ${role.values.twin} should beat bridge ${role.values.bridge}`);
  const P = degreeProfiles(input);
  assert.ok(profileSimilarity(P.get('leafHub'), P.get('twin')) > profileSimilarity(P.get('leafHub'), P.get('bridge')));
});

test('role scores match an independent neighbourhood degree-profile recompute', () => {
  const input = mixedRoles();
  const role = structuralSim(input, { node: 'leafHub', k: 20 });
  for (const [id, value] of Object.entries(role.values)) {
    assert.ok(Math.abs(value - independentScore(input, 'leafHub', id)) < 1e-12, `${id}: ${value}`);
  }
});

test('role similarity needs a node that is in the scope', () => {
  assert.throws(() => A.runAlgorithm('structural_sim', twoStars(), { node: 'missing' }), /not in the scope/);
});

test('role similarity endpoint is read-only and hides nodes the viewer may not see', async () => {
  process.env.STREAMGRAPH_PROCESSING = 'off';
  const { startCombined } = await import('../explore/combined.js');
  const { loadConfig } = await import('../explore/server/app.js');
  const dir = mkdtempSync(join(tmpdir(), 'sg-structural-sim-'));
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
    g.upsertNode('Customer:hubA', 'Customer', 'hubA', { name: 'Ada Lovelace' });
    g.upsertNode('Customer:a1', 'Customer', 'a1', { name: 'Ann' });
    g.upsertNode('Customer:a2', 'Customer', 'a2', { name: 'Al' });
    g.upsertNode('Customer:hubB', 'Customer', 'hubB', { name: 'Bob Stone' });
    g.upsertNode('Customer:b1', 'Customer', 'b1', { name: 'Bea' });
    g.upsertNode('Customer:b2', 'Customer', 'b2', { name: 'Ben' });
    g.upsertNode('Secret:hubS', 'Secret', 'hubS', { name: 'Project X', code: 'zz-top-secret' });
    g.upsertNode('Secret:s1', 'Secret', 's1', { name: 'Project Y' });
    g.upsertNode('Secret:s2', 'Secret', 's2', { name: 'Project Z' });
    g.upsertEdge('KNOWS', 'Customer:hubA', 'Customer:a1', {});
    g.upsertEdge('KNOWS', 'Customer:hubA', 'Customer:a2', {});
    g.upsertEdge('KNOWS', 'Customer:hubB', 'Customer:b1', {});
    g.upsertEdge('KNOWS', 'Customer:hubB', 'Customer:b2', {});
    g.upsertEdge('KNOWS', 'Secret:hubS', 'Secret:s1', {});
    g.upsertEdge('KNOWS', 'Secret:hubS', 'Secret:s2', {});
    g.upsertEdge('KNOWS', 'Customer:hubA', 'Secret:hubS', {});
    await call('GET', '/api/studio/home');
    for (const [e, f, s] of [['Customer', 'name', 'low']]) {
      await call('POST', '/api/studio/access/field', { entity: e, field: f, sensitivity: s });
    }
    await call('POST', '/api/studio/access/rule', { rule: { name: 'Analysts cannot see secrets', effect: 'deny', subjects: { roles: ['analyst'] }, actions: ['*'], resources: { entities: ['Secret'] } } });

    const seq0 = g.maxSeq();
    const nodes0 = g.nodes().length;
    const hubA = 'sg:node:Customer:hubA';
    const role = await call('POST', '/api/explore/algo/run', { algo: 'structural_sim', params: { node: hubA, k: 10 }, scope: { kind: 'all' } }, 'analyst');
    assert.equal(role.code, 200, role.text);
    assert.equal(role.body.algo, 'structural_sim');
    assert.ok(!role.text.includes('Secret') && !role.text.includes('Project X') && !role.text.includes('zz-top-secret'));
    assert.ok(!Object.keys(role.body.values).some(id => id.includes('Secret')));
    const jac = await call('POST', '/api/explore/algo/run', { algo: 'jaccard', params: { node: hubA, k: 10 }, scope: { kind: 'all' } }, 'analyst');
    assert.equal(jac.code, 200, jac.text);
    assert.ok(!jac.text.includes('Secret') && !jac.text.includes('zz-top-secret'));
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
