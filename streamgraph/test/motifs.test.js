// Small motif detection on graphs with known answers, plus Explore UI hooks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  HUB_MIN_DEGREE, MAX_INSTANCES_PER_TYPE, STAR_MIN_LEAVES,
  findMotifs, motifHighlight, participationValues, visibleMotifGraph,
} from '../explore/shared/motifs.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const studio = readFileSync(new URL('../explore/public/studio.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/motifs-ui.js', import.meta.url), 'utf8');

function graphOf(nodes, edges, { directed = true } = {}) {
  return {
    nodes,
    links: edges.map(([s, t], i) => ({ id: `${s}-${t}-${i}`, s, t, directed })),
  };
}

function idsOf(result, type) {
  return (result.byType[type] || []).map(item => item.nodeIds.join(','));
}

test('Explore and studio expose a Motifs section with Prev/Next, All, and Clear', () => {
  for (const page of [html, studio]) {
    assert.match(page, /id="motifs-section"/);
    assert.match(page, /id="motifs-run"/);
    assert.match(page, /id="motifs-clear"/);
    assert.match(page, /id="motifs-prev"/);
    assert.match(page, /id="motifs-next"/);
    assert.match(page, /id="motifs-map-size"/);
    assert.match(page, /id="motifs-map-color"/);
  }
  assert.match(ui, /highlightMotifType/);
  assert.match(ui, /data-motif-all/);
});

test('documented rules name each motif and how direction, parallels, and self-links are treated', () => {
  const r = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['c', 'a']]));
  assert.match(r.rules.triangle, /every pair/);
  assert.match(r.rules.openTriad, /two of the three/);
  assert.match(r.rules.star, new RegExp(String(STAR_MIN_LEAVES)));
  assert.match(r.rules.hub, new RegExp(String(HUB_MIN_DEGREE)));
  assert.match(r.rules.square, /4-cycle|cycle/);
  assert.match(r.rules.feedForward, /A→B/);
  assert.match(r.rules.directedCycle, /C→A/);
  assert.match(r.rules.chain, /A→B→C/);
  assert.match(r.rules.selfLinks, /ignored/);
  assert.match(r.rules.parallelLinks, /collapsed/);
  assert.match(r.rules.undirected, /undirected/);
  assert.match(r.rules.directed, /direction/);
  assert.equal(r.caps.perType, MAX_INSTANCES_PER_TYPE);
});

test('a triangle is one closed triple and is not an open triad', () => {
  const r = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['c', 'a']], { directed: false }));
  assert.equal(r.byType.triangle.length, 1);
  assert.deepEqual(r.byType.triangle[0].nodeIds, ['a', 'b', 'c']);
  assert.equal(r.byType['open-triad'].length, 0);
  assert.match(r.byType.triangle[0].explanation, /triangle/);
  assert.equal(r.participation.a.triangle, 1);
});

test('an open triad is a wedge whose two leaves are unlinked', () => {
  const r = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['a', 'c']], { directed: false }));
  assert.equal(r.byType.triangle.length, 0);
  assert.equal(r.byType['open-triad'].length, 1);
  assert.deepEqual(r.byType['open-triad'][0].nodeIds, ['a', 'b', 'c']);
  assert.match(r.byType['open-triad'][0].explanation, /not linked/);
});

test('a star needs at least three independent leaves; a triangle is not a star', () => {
  const star = findMotifs(graphOf(['h', 'a', 'b', 'c'], [['h', 'a'], ['h', 'b'], ['h', 'c']], { directed: false }));
  assert.equal(star.byType.star.length, 1);
  assert.equal(star.byType.star[0].nodeIds[0], 'h');
  assert.equal(star.byType.star[0].leaves, 3);
  const triangle = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['c', 'a']], { directed: false }));
  assert.equal(triangle.byType.star.length, 0);
});

test('a hub is a node with undirected degree at least 4', () => {
  const r = findMotifs(graphOf(
    ['h', 'a', 'b', 'c', 'd'],
    [['h', 'a'], ['h', 'b'], ['h', 'c'], ['h', 'd'], ['a', 'b']],
    { directed: false },
  ));
  assert.equal(r.byType.hub.length, 1);
  assert.equal(r.byType.hub[0].id, 'hub:h');
  assert.equal(r.byType.hub[0].degree, 4);
  assert.equal(r.byType.star.length, 0, 'linked leaves keep this from being a star');
});

test('a square is a 4-cycle and a path of four nodes is not', () => {
  const square = findMotifs(graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'a']], { directed: false }));
  assert.equal(square.byType.square.length, 1);
  assert.deepEqual([...square.byType.square[0].nodeIds].sort(), ['a', 'b', 'c', 'd']);
  const path = findMotifs(graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'd']], { directed: false }));
  assert.equal(path.byType.square.length, 0);
});

test('a feed-forward loop needs the shortcut arc; a plain chain does not count', () => {
  const ffl = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['a', 'c']]));
  assert.equal(ffl.byType['feed-forward'].length, 1);
  assert.deepEqual(ffl.byType['feed-forward'][0].nodeIds, ['a', 'b', 'c']);
  const chain = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c']]));
  assert.equal(chain.byType['feed-forward'].length, 0);
  assert.equal(chain.byType.chain.length, 1);
  assert.deepEqual(chain.byType.chain[0].nodeIds, ['a', 'b', 'c']);
});

test('a directed 3-cycle is found only when every arc follows the cycle', () => {
  const cycle = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['c', 'a']]));
  assert.equal(cycle.byType['directed-cycle'].length, 1);
  assert.equal(cycle.byType.triangle.length, 1, 'the same nodes are also an undirected triangle');
  const acyclic = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['a', 'c']]));
  assert.equal(acyclic.byType['directed-cycle'].length, 0);
  assert.equal(acyclic.byType.triangle.length, 1);
});

test('self-links are ignored and parallel links do not duplicate a triangle', () => {
  const input = {
    nodes: ['a', 'b', 'c'],
    links: [
      { id: 'aa', s: 'a', t: 'a', directed: true },
      { id: 'ab1', s: 'a', t: 'b', directed: false },
      { id: 'ab2', s: 'a', t: 'b', directed: false },
      { id: 'bc', s: 'b', t: 'c', directed: false },
      { id: 'ca', s: 'c', t: 'a', directed: false },
    ],
  };
  const visible = visibleMotifGraph(input);
  assert.equal(visible.links.some(link => link.s === link.t), false);
  const r = findMotifs(input);
  assert.equal(r.byType.triangle.length, 1);
  assert.ok(r.byType.triangle[0].linkIds.includes('ab1'));
  assert.ok(r.byType.triangle[0].linkIds.includes('ab2'));
});

test('undirected links count both ways for directed motifs', () => {
  const r = findMotifs({
    nodes: ['a', 'b', 'c'],
    links: [
      { id: 'ab', s: 'a', t: 'b', directed: false },
      { id: 'bc', s: 'b', t: 'c', directed: false },
      { id: 'ac', s: 'a', t: 'c', directed: false },
    ],
  });
  assert.ok(r.byType['feed-forward'].length >= 1);
  assert.ok(r.byType.chain.length >= 1);
});

test('hidden nodes stay out and supernodes count as one node', () => {
  const r = findMotifs({
    nodes: ['sn:1', 'x', 'y', 'hidden'],
    links: [
      { id: 'sx', s: 'sn:1', t: 'x', directed: false },
      { id: 'sy', s: 'sn:1', t: 'y', directed: false },
      { id: 'hid', s: 'hidden', t: 'x', directed: false },
    ],
    hiddenIds: ['hidden'],
  });
  assert.deepEqual(r.graph.nodes.sort(), ['sn:1', 'x', 'y']);
  assert.deepEqual(r.supernodes, ['sn:1']);
  assert.equal(r.byType['open-triad'].length, 1);
  assert.ok(!r.byType['open-triad'][0].nodeIds.includes('hidden'));
});

test('highlighting one instance or a whole type returns those nodes and links', () => {
  const r = findMotifs(graphOf(['a', 'b', 'c'], [['a', 'b'], ['b', 'c'], ['c', 'a']], { directed: false }));
  const one = motifHighlight(r, { instanceId: r.byType.triangle[0].id });
  assert.deepEqual(one.nodeIds.sort(), ['a', 'b', 'c']);
  assert.equal(one.linkIds.length, 3);
  const all = motifHighlight(r, { typeId: 'triangle', allOfType: true });
  assert.deepEqual(all.nodeIds.sort(), ['a', 'b', 'c']);
});

test('participation counts map to a numeric value per node', () => {
  const r = findMotifs(graphOf(['a', 'b', 'c', 'd'], [['a', 'b'], ['b', 'c'], ['c', 'a'], ['a', 'd']], { directed: false }));
  const values = participationValues(r, 'triangle');
  assert.equal(values.a, 1);
  assert.equal(values.d, 0);
  const hits = r.membershipOf('a');
  assert.ok(hits.some(hit => hit.type === 'triangle' && hit.count === 1));
});

test('enumeration stops at the per-type cap', () => {
  const nodes = ['h', ...Array.from({ length: 12 }, (_, i) => `n${i}`)];
  const edges = nodes.slice(1).map(id => ['h', id]);
  const r = findMotifs(graphOf(nodes, edges, { directed: false }), { cap: 5, timeBudgetMs: 1000 });
  assert.equal(r.byType['open-triad'].length, 5);
  assert.equal(r.types.find(type => type.id === 'open-triad').truncated, true);
  assert.equal(r.truncated, true);
});

test('a sparse graph of geo-demo size finishes inside the time budget', () => {
  const n = 2717;
  const nodes = Array.from({ length: n }, (_, i) => `v${i}`);
  const links = [];
  for (let i = 0; i < n - 1; i++) links.push({ id: `e${i}`, s: `v${i}`, t: `v${i + 1}`, directed: true });
  for (let i = 0; i < 200; i++) links.push({ id: `x${i}`, s: `v${i}`, t: `v${(i * 7 + 3) % n}`, directed: true });
  const t0 = Date.now();
  const r = findMotifs({ nodes, links }, { timeBudgetMs: 400 });
  const ms = Date.now() - t0;
  assert.ok(ms < 1500, `motif search took ${ms} ms`);
  assert.ok(r.graph.nodes.length === n);
});
