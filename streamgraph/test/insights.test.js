// Bridges, outliers, and dense clusters on small graphs with known answers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { surfaceInsights, visibleInsightGraph } from '../explore/shared/insights.js';

function graphOf(nodes, edges) {
  return {
    nodes,
    links: edges.map(([s, t], i) => ({ id: `${s}-${t}-${i}`, s, t })),
  };
}

function clique(ids) {
  const edges = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) edges.push([ids[i], ids[j]]);
  return edges;
}

test('a path graph has internal articulation points and every link is a bridge', () => {
  const input = graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'd']]);
  const r = surfaceInsights(input);
  assert.equal(r.directed, false);
  assert.deepEqual(r.bridges.nodes.map(item => item.id).sort(), ['b', 'c']);
  assert.equal(r.bridges.links.length, 3);
  assert.ok(r.bridges.nodes.every(item => /splits the visible graph/.test(item.explanation)));
  assert.ok(!r.bridges.nodes.some(item => item.id === 'a' || item.id === 'd'), 'path ends are not bridges');
});

test('a cycle has no bridges and no articulation points', () => {
  const input = graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a']]);
  const r = surfaceInsights(input);
  assert.deepEqual(r.bridges.nodes, []);
  assert.deepEqual(r.bridges.links, []);
});

test('a graph with one cut vertex reports that vertex and its bridge links', () => {
  // Two triangles joined by a single cut vertex m.
  const input = graphOf(
    ['a', 'b', 'm', 'c', 'd'],
    [['a', 'b'], ['b', 'm'], ['m', 'a'], ['m', 'c'], ['c', 'd'], ['d', 'm']],
  );
  const r = surfaceInsights(input);
  assert.deepEqual(r.bridges.nodes.map(item => item.id), ['m']);
  assert.equal(r.bridges.links.length, 0, 'triangle edges are not bridges');
  assert.match(r.bridges.nodes[0].explanation, /Removing m splits/);
});

test('two cliques joined by one node keep that node as the only cut vertex', () => {
  const left = ['a', 'b', 'c', 'j'];
  const right = ['j', 'd', 'e', 'f'];
  const input = graphOf([...new Set([...left, ...right])], [...clique(left), ...clique(right)]);
  const r = surfaceInsights(input);
  assert.deepEqual(r.bridges.nodes.map(item => item.id), ['j']);
  assert.equal(r.bridges.links.length, 0);
  const clusterSets = r.clusters.map(item => item.nodeIds.slice().sort().join(','));
  assert.ok(clusterSets.some(set => set === 'a,b,c,j' || set === 'a,b,c'), 'left clique is dense');
  assert.ok(clusterSets.some(set => set === 'd,e,f,j' || set === 'd,e,f'), 'right clique is dense');
  assert.ok(r.clusters.every(item => item.density >= 0.5 && item.size >= 3));
  assert.ok(r.clusters.every(item => /density/.test(item.explanation)));
});

test('a hub on a cycle is an outlier by degree and a typical cycle node is not', () => {
  const cycle = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const edges = cycle.map((id, i) => [id, cycle[(i + 1) % cycle.length]]);
  for (const id of cycle) edges.push(['hub', id]);
  const input = graphOf(['hub', ...cycle], edges);
  const r = surfaceInsights(input);
  assert.ok(r.outliers.some(item => item.id === 'hub'), 'hub is an outlier');
  assert.ok(!r.outliers.some(item => item.id === 'a'), 'a typical cycle node is not an outlier');
  const hub = r.outliers.find(item => item.id === 'hub');
  assert.match(hub.explanation, /robust deviations/);
  assert.ok(Math.abs(hub.degreeZ) >= 3.5 || Math.abs(hub.betweennessZ) >= 3.5);
});

test('a path of five has no dense cluster and no degree outlier under the documented rule', () => {
  const input = graphOf(['a', 'b', 'c', 'd', 'e'], [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e']]);
  const r = surfaceInsights(input);
  assert.equal(r.clusters.length, 0);
  assert.equal(r.outliers.length, 0);
});

test('a triangle is a dense cluster even when it is the whole graph', () => {
  const input = graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['c', 'a']]);
  const r = surfaceInsights(input);
  assert.equal(r.clusters.length, 1);
  assert.deepEqual(r.clusters[0].nodeIds, ['a', 'b', 'c']);
  assert.equal(r.clusters[0].density, 1);
  assert.match(r.clusters[0].explanation, /density 1/);
});

test('visible supernodes are analysed as single nodes and hidden members are left out', () => {
  const input = {
    nodes: ['sn:1', 'x', 'y', 'hidden'],
    links: [
      { id: 'sx', s: 'sn:1', t: 'x' },
      { id: 'xy', s: 'x', t: 'y' },
      { id: 'hid', s: 'hidden', t: 'x' },
    ],
    hiddenIds: ['hidden'],
  };
  const visible = visibleInsightGraph(input);
  assert.deepEqual(visible.nodes.sort(), ['sn:1', 'x', 'y']);
  const r = surfaceInsights(input);
  assert.deepEqual(r.supernodes, ['sn:1']);
  assert.ok(r.bridges.nodes.some(item => item.id === 'x'));
  assert.ok(!r.bridges.nodes.some(item => item.id === 'hidden'));
  assert.match(r.rules.supernodes, /single nodes/);
});

test('parallel links are not bridges', () => {
  const input = {
    nodes: ['a', 'b', 'c'],
    links: [
      { id: 'ab1', s: 'a', t: 'b' },
      { id: 'ab2', s: 'a', t: 'b' },
      { id: 'bc', s: 'b', t: 'c' },
    ],
  };
  const r = surfaceInsights(input);
  assert.ok(!r.bridges.links.some(item => item.id === 'ab1' || item.id === 'ab2'));
  assert.ok(r.bridges.links.some(item => item.id === 'bc'));
  assert.deepEqual(r.bridges.nodes.map(item => item.id), ['b']);
});
