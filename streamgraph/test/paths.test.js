// K-shortest paths (Yen's algorithm) and constrained path search for Explore.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kShortestPaths, pathSatisfiesConstraints, shortestConstrainedPath } from '../explore/shared/paths.js';

const nodes = ['a', 'b', 'c', 'd', 'e', 'f', 'x'].map(id => ({ id }));
const links = [
  { id: 'ab', fromId: 'a', toId: 'b', type: 'ROAD', directed: true, properties: { cost: 1 } },
  { id: 'bd', fromId: 'b', toId: 'd', type: 'ROAD', directed: true, properties: { cost: 1 } },
  { id: 'ac', fromId: 'a', toId: 'c', type: 'ROAD', directed: true, properties: { cost: 4 } },
  { id: 'cd', fromId: 'c', toId: 'd', type: 'ROAD', directed: true, properties: { cost: 1 } },
  { id: 'ae', fromId: 'a', toId: 'e', type: 'TRAIL', directed: true, properties: { cost: 1 } },
  { id: 'ef', fromId: 'e', toId: 'f', type: 'TRAIL', directed: true, properties: { cost: 1 } },
  { id: 'fd', fromId: 'f', toId: 'd', type: 'TRAIL', directed: true, properties: { cost: 1 } },
  { id: 'bc', fromId: 'b', toId: 'c', type: 'ROAD', directed: true, properties: { cost: 1 } },
  { id: 'ax', fromId: 'a', toId: 'x', type: 'ROAD', directed: true, properties: { cost: 1 } },
  { id: 'xd', fromId: 'x', toId: 'd', type: 'FERRY', directed: true, properties: { cost: 1 } },
  { id: 'da', fromId: 'd', toId: 'a', type: 'ROAD', directed: true, properties: { cost: 1 } },
];
const graph = { nodes, links };

function oraclePaths({ directed = true, maxHops = 6, allowed = null, blocked = null, mustPass = [], avoid = [], weightProperty = null } = {}) {
  const adj = new Map();
  const add = (u, v, link) => { if (!adj.has(u)) adj.set(u, []); adj.get(u).push({ v, link }); };
  for (const link of links) {
    if (allowed && !allowed.includes(link.type)) continue;
    if (blocked && blocked.includes(link.type)) continue;
    add(link.fromId, link.toId, link);
    if (!directed || link.directed === false) add(link.toId, link.fromId, link);
  }
  const costOf = link => {
    if (!weightProperty) return 1;
    const w = Number(link.properties?.[weightProperty]);
    return Number.isFinite(w) ? w : 1;
  };
  const out = [], pathN = ['a'], pathL = [];
  const go = (u, cost) => {
    if (u === 'd') {
      if (mustPass.every(id => pathN.includes(id)) && !avoid.some(id => id !== 'a' && id !== 'd' && pathN.includes(id))) {
        out.push({ nodeIds: [...pathN], linkIds: [...pathL], hops: pathL.length, cost });
      }
      return;
    }
    if (pathL.length >= maxHops) return;
    for (const { v, link } of adj.get(u) || []) {
      if (pathN.includes(v) || (avoid.includes(v) && v !== 'd')) continue;
      pathN.push(v); pathL.push(link.id); go(v, cost + costOf(link)); pathN.pop(); pathL.pop();
    }
  };
  go('a', 0);
  return out.sort((p, q) => p.cost - q.cost || p.hops - q.hops || p.nodeIds.join().localeCompare(q.nodeIds.join()));
}

test('k-shortest paths are ordered from shortest to longest and capped at k', () => {
  const want = oraclePaths({ maxHops: 6 });
  const r = kShortestPaths(graph, { from: 'a', to: 'd', k: 3, maxHops: 6, directed: true });
  assert.equal(r.found, true);
  assert.equal(r.paths.length, 3);
  assert.deepEqual(r.paths.map(p => p.nodeIds), want.slice(0, 3).map(p => p.nodeIds));
  for (let i = 1; i < r.paths.length; i++) assert.ok(r.paths[i - 1].cost <= r.paths[i].cost);
  assert.equal(r.paths[0].hops, 2);
});

test('k-shortest count never exceeds the number of simple paths', () => {
  const want = oraclePaths({ maxHops: 4 });
  const r = kShortestPaths(graph, { from: 'a', to: 'd', k: 50, maxHops: 4, directed: true });
  assert.equal(r.paths.length, want.length);
  assert.deepEqual(r.paths.map(p => p.nodeIds), want.map(p => p.nodeIds));
});

test('weighted cost prefers the cheaper long route over a costly short hop', () => {
  const hop = kShortestPaths(graph, { from: 'a', to: 'd', k: 1, maxHops: 6, directed: true });
  assert.deepEqual(hop.paths[0].nodeIds, ['a', 'b', 'd']);
  assert.equal(hop.paths[0].cost, 2);
  const weighted = kShortestPaths(graph, { from: 'a', to: 'd', k: 3, maxHops: 6, directed: true, weightProperty: 'cost' });
  const want = oraclePaths({ maxHops: 6, weightProperty: 'cost' });
  assert.deepEqual(weighted.paths.map(p => p.nodeIds), want.slice(0, 3).map(p => p.nodeIds));
  assert.equal(weighted.paths[0].cost, 2);
  assert.ok(weighted.paths.every((p, i) => i === 0 || weighted.paths[i - 1].cost <= p.cost));
  const cheapDetour = weighted.paths.find(p => p.nodeIds.join() === 'a,e,f,d');
  const costlyShort = weighted.paths.find(p => p.nodeIds.join() === 'a,c,d');
  if (cheapDetour && costlyShort) assert.ok(cheapDetour.cost < costlyShort.cost);
});

test('allowed link types keep only those relationships', () => {
  const r = kShortestPaths(graph, { from: 'a', to: 'd', k: 10, maxHops: 6, directed: true, linkTypes: ['TRAIL'] });
  assert.ok(r.paths.length >= 1);
  assert.deepEqual(r.paths[0].nodeIds, ['a', 'e', 'f', 'd']);
  for (const p of r.paths) assert.equal(pathSatisfiesConstraints(p, { links, linkTypes: ['TRAIL'] }), true);
  assert.ok(r.paths.every(p => p.linkIds.every(id => links.find(l => l.id === id).type === 'TRAIL')));
});

test('blocked link types drop those relationships', () => {
  const r = kShortestPaths(graph, { from: 'a', to: 'd', k: 10, maxHops: 6, directed: true, blockedLinkTypes: ['FERRY', 'TRAIL'] });
  assert.ok(r.paths.length >= 1);
  assert.ok(!r.paths.some(p => p.nodeIds.includes('x') || p.nodeIds.includes('e')));
  for (const p of r.paths) assert.equal(pathSatisfiesConstraints(p, { links, blockedLinkTypes: ['FERRY', 'TRAIL'] }), true);
});

test('must-pass nodes appear on every returned path', () => {
  const r = kShortestPaths(graph, { from: 'a', to: 'd', k: 10, maxHops: 6, directed: true, mustPass: ['c'] });
  assert.ok(r.paths.length >= 1);
  assert.ok(r.paths.every(p => p.nodeIds.includes('c')));
  const want = oraclePaths({ maxHops: 6, mustPass: ['c'] });
  assert.deepEqual(r.paths.map(p => p.nodeIds), want.slice(0, r.paths.length).map(p => p.nodeIds));
});

test('avoid nodes never appear on a returned path', () => {
  const r = kShortestPaths(graph, { from: 'a', to: 'd', k: 10, maxHops: 6, directed: true, avoid: ['b'] });
  assert.ok(r.paths.length >= 1);
  assert.ok(r.paths.every(p => !p.nodeIds.includes('b')));
  assert.ok(!r.paths.some(p => p.nodeIds.join() === 'a,b,d'));
});

test('directed search follows link direction and undirected search does not', () => {
  const directed = kShortestPaths(graph, { from: 'd', to: 'a', k: 5, maxHops: 4, directed: true });
  assert.equal(directed.found, true);
  assert.deepEqual(directed.paths[0].nodeIds, ['d', 'a']);
  const noBackwards = kShortestPaths(graph, { from: 'a', to: 'd', k: 20, maxHops: 4, directed: true });
  for (const p of noBackwards.paths) {
    for (let i = 0; i < p.linkIds.length; i++) {
      const link = links.find(l => l.id === p.linkIds[i]);
      assert.equal(link.fromId, p.nodeIds[i]);
      assert.equal(link.toId, p.nodeIds[i + 1]);
    }
  }
  const against = shortestConstrainedPath(graph, { from: 'd', to: 'b', maxHops: 1, directed: true });
  assert.equal(against, null);
  const undirected = kShortestPaths(graph, { from: 'b', to: 'a', k: 3, maxHops: 4, directed: false });
  assert.equal(undirected.found, true);
  assert.deepEqual(undirected.paths[0].nodeIds, ['b', 'a']);
});

test('shortest constrained path matches the first k-shortest path', () => {
  const one = shortestConstrainedPath(graph, { from: 'a', to: 'd', maxHops: 6, directed: true, avoid: ['b'], mustPass: ['c'] });
  const many = kShortestPaths(graph, { from: 'a', to: 'd', k: 1, maxHops: 6, directed: true, avoid: ['b'], mustPass: ['c'] });
  assert.deepEqual(one.nodeIds, many.paths[0].nodeIds);
  assert.ok(one.nodeIds.includes('c'));
  assert.ok(!one.nodeIds.includes('b'));
});
