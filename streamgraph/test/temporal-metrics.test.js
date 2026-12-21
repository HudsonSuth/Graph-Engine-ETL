// Temporal metrics: time-respecting paths, temporal closeness, evolving Leiden communities, burst windows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  BURST_RULE, NO_SPREAD_MESSAGE, NO_TEMPORAL_PATH_MESSAGE, detectBursts, evolvingCommunities,
  pathIsTimeRespecting, temporalCloseness, timeRespectingPath, timeSpread,
} from '../explore/shared/temporal-metrics.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/temporal-metrics-ui.js', import.meta.url), 'utf8');
const core = readFileSync(new URL('../explore/client/core-loop.js', import.meta.url), 'utf8');
const plotUi = readFileSync(new URL('../explore/client/temporal-ui.js', import.meta.url), 'utf8');

const t = h => `2026-04-01T0${h}:00:00Z`;

function spreadGraph() {
  const nodes = [
    { id: 'a', kind: 'node', eventTime: t(1) },
    { id: 'b', kind: 'node', eventTime: t(2) },
    { id: 'c', kind: 'node', eventTime: t(3) },
    { id: 'd', kind: 'node', eventTime: t(4) },
  ];
  const links = [
    { id: 'ab', kind: 'link', fromId: 'a', toId: 'b', type: 'ROAD', directed: true, eventTime: t(2) },
    { id: 'bc', kind: 'link', fromId: 'b', toId: 'c', type: 'ROAD', directed: true, eventTime: t(3) },
    { id: 'ac-late', kind: 'link', fromId: 'a', toId: 'c', type: 'ROAD', directed: true, eventTime: t(4) },
    { id: 'cd-back', kind: 'link', fromId: 'c', toId: 'd', type: 'ROAD', directed: true, eventTime: t(1) },
    { id: 'ad', kind: 'link', fromId: 'a', toId: 'd', type: 'TRAIL', directed: true, eventTime: t(5) },
  ];
  return { nodes, links };
}

test('time-respecting paths follow non-decreasing hop times and reject backward hops', () => {
  const graph = spreadGraph();
  const r = timeRespectingPath(graph, { from: 'a', to: 'c', maxHops: 4, directed: true });
  assert.equal(r.found, true);
  assert.deepEqual(r.path.nodeIds, ['a', 'b', 'c']);
  assert.equal(pathIsTimeRespecting(r.path, graph), true);
  assert.ok(r.path.hopTimes[0].time <= r.path.hopTimes[1].time);
  const late = timeRespectingPath(graph, { from: 'a', to: 'c', maxHops: 4, directed: true, blockedLinkTypes: ['ROAD'] });
  assert.equal(late.found, false);
});

test('a backward-only route reports that no time-respecting path exists', () => {
  const graph = {
    nodes: [
      { id: 'a', eventTime: t(1) },
      { id: 'b', eventTime: t(2) },
      { id: 'c', eventTime: t(3) },
    ],
    links: [
      { id: 'ab', fromId: 'a', toId: 'b', directed: true, eventTime: t(4) },
      { id: 'bc', fromId: 'b', toId: 'c', directed: true, eventTime: t(2) },
    ],
  };
  const r = timeRespectingPath(graph, { from: 'a', to: 'c', maxHops: 4, directed: true });
  assert.equal(r.found, false);
  assert.equal(r.message, NO_TEMPORAL_PATH_MESSAGE);
});

test('identical clocks are reported as no usable time spread', () => {
  const same = '2026-04-01T00:00:00Z';
  const items = [{ id: 'a', updatedAt: same }, { id: 'b', updatedAt: same }];
  const spread = timeSpread(items);
  assert.equal(spread.usable, false);
  assert.equal(spread.message, NO_SPREAD_MESSAGE);
  const path = timeRespectingPath({
    nodes: [{ id: 'a', updatedAt: same }, { id: 'b', updatedAt: same }],
    links: [{ id: 'ab', fromId: 'a', toId: 'b', updatedAt: same }],
  }, { from: 'a', to: 'b' });
  assert.equal(path.found, false);
  assert.equal(path.reason, 'no-spread');
  const close = temporalCloseness({
    nodes: [{ id: 'a', updatedAt: same }, { id: 'b', updatedAt: same }],
    links: [{ id: 'ab', fromId: 'a', toId: 'b', updatedAt: same }],
  });
  assert.equal(close.found, false);
  const evo = evolvingCommunities({
    nodes: [{ id: 'a', updatedAt: same }, { id: 'b', updatedAt: same }],
    links: [{ id: 'ab', fromId: 'a', toId: 'b', updatedAt: same }],
  });
  assert.equal(evo.found, false);
  const bursts = detectBursts({
    nodes: [{ id: 'a', updatedAt: same }, { id: 'b', updatedAt: same }],
    links: [{ id: 'ab', fromId: 'a', toId: 'b', updatedAt: same }],
  });
  assert.equal(bursts.found, false);
  const jitter = timeSpread([
    { id: 'a', updatedAt: '2026-12-21T04:37:26.232Z' },
    { id: 'b', updatedAt: '2026-12-21T04:37:26.233Z' },
  ]);
  assert.equal(jitter.usable, false);
  assert.equal(jitter.message, NO_SPREAD_MESSAGE);
});

test('temporal closeness ranks a node that can reach others early above a late isolate', () => {
  const graph = {
    nodes: [
      { id: 'hub', eventTime: t(1) },
      { id: 'x', eventTime: t(2) },
      { id: 'y', eventTime: t(3) },
      { id: 'late', eventTime: t(6) },
    ],
    links: [
      { id: 'hx', fromId: 'hub', toId: 'x', directed: false, eventTime: t(2) },
      { id: 'hy', fromId: 'hub', toId: 'y', directed: false, eventTime: t(3) },
      { id: 'xy', fromId: 'x', toId: 'y', directed: false, eventTime: t(3) },
      { id: 'yl', fromId: 'y', toId: 'late', directed: false, eventTime: t(6) },
    ],
  };
  const r = temporalCloseness(graph, { directed: false });
  assert.equal(r.found, true);
  assert.ok(r.values.hub > r.values.late, `hub ${r.values.hub} should beat late ${r.values.late}`);
  assert.ok(r.values.hub > 0);
});

test('evolving communities record persist, split, merge, appear or disappear across cuts', () => {
  // Two triangles early; a bridge appears later so Leiden can merge or keep them, and membership is tracked.
  const nodes = [];
  const links = [];
  for (const id of ['a1', 'a2', 'a3', 'b1', 'b2', 'b3']) {
    nodes.push({ id, eventTime: t(1) });
  }
  const tri = (p, hour) => {
    links.push({ id: `${p}12`, fromId: `${p}1`, toId: `${p}2`, eventTime: t(hour) });
    links.push({ id: `${p}23`, fromId: `${p}2`, toId: `${p}3`, eventTime: t(hour) });
    links.push({ id: `${p}31`, fromId: `${p}3`, toId: `${p}1`, eventTime: t(hour) });
  };
  tri('a', 1);
  tri('b', 2);
  nodes.push({ id: 'c1', eventTime: t(5) });
  links.push({ id: 'bridge', fromId: 'a1', toId: 'b1', eventTime: t(4) });
  links.push({ id: 'c-link', fromId: 'c1', toId: 'a1', eventTime: t(5) });
  const r = evolvingCommunities({ nodes, links }, { seed: 1, windows: 6 });
  assert.equal(r.found, true);
  assert.equal(r.seed, 1);
  assert.equal(r.windows.length, 6);
  assert.ok(r.windows[0].nodes < r.windows[5].nodes);
  assert.ok(r.windows.some(w => w.count >= 2), 'early cuts should keep the two triangles apart');
  const kinds = new Set(r.events.flatMap(step => step.changes.map(ch => ch.kind)));
  assert.ok(kinds.size >= 1);
  assert.ok([...kinds].every(k => ['persist', 'split', 'merge', 'appear', 'disappear'].includes(k)));
  assert.ok(r.events.some(step => step.changes.some(ch => ch.kind === 'appear' || ch.kind === 'merge' || ch.kind === 'persist' || ch.kind === 'split')));
});

test('burst windows fire when activity is at least twice the median and at least 3 items', () => {
  const nodes = [];
  const links = [];
  // Quiet baseline: one node in each of several hours, then a burst of 8 items at hour 6.
  for (let h = 1; h <= 5; h++) nodes.push({ id: `q${h}`, eventTime: `2026-04-01T0${h}:00:00Z` });
  for (let i = 0; i < 8; i++) nodes.push({ id: `burst${i}`, eventTime: '2026-04-01T06:10:00Z' });
  nodes.push({ id: 'tail', eventTime: '2026-04-01T08:00:00Z' });
  const r = detectBursts({ nodes, links });
  assert.equal(r.found, true);
  assert.equal(r.rule.windows, BURST_RULE.windows);
  assert.ok(r.bursts.length >= 1, 'expected at least one burst window');
  assert.ok(r.bursts.every(w => w.count >= 3 && w.count >= 2 * Math.max(r.baseline, 1)));
  assert.ok(r.items.some(id => String(id).startsWith('burst')));
  assert.match(r.rule.text, /12 equal windows/);
});

test('temporal metrics controls are on the Explore Paths, Analyze, and Events panels', () => {
  assert.match(html, /value="temporal">time-respecting/);
  assert.match(html, /id="evolving-run"/);
  assert.match(html, /id="events-bursts"/);
  assert.match(html, /id="evolving-communities"/);
  assert.match(ui, /visible graph/);
  assert.match(core, /mode === 'temporal'/);
  assert.match(core, /temporal_closeness/);
  assert.match(plotUi, /api\.S\.bursts/);
});
