// Explore playback stepping, mental-map holds, the time-aligned event plot, and history compare on /explore.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PLAYBACK_STEP, SLIDER_MAX, buildEventPlot, formatHistorySummary, historyBars,
  itemTime, nextPlaybackValue, playbackFinished, plotTime, restoreHeldPositions,
  sliderToCut, snapshotPositions,
} from '../explore/shared/playback.js';
import { GraphHistory } from '../explore/server/history.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/temporal-ui.js', import.meta.url), 'utf8');
const main = readFileSync(new URL('../explore/client/main.js', import.meta.url), 'utf8');

test('playback steps the cumulative cut forward and stops at the end', () => {
  assert.equal(nextPlaybackValue(0, { speed: 1 }), PLAYBACK_STEP);
  assert.equal(nextPlaybackValue(100, { speed: 2 }), 100 + PLAYBACK_STEP * 2);
  assert.equal(nextPlaybackValue(990, { speed: 1 }), SLIDER_MAX);
  assert.equal(playbackFinished(SLIDER_MAX), true);
  assert.equal(playbackFinished(980), false);
  const tMin = Date.parse('2026-01-01T00:00:00Z'), tMax = Date.parse('2026-01-01T01:00:00Z');
  const cut = sliderToCut(500, tMin, tMax);
  assert.equal(cut, tMin + (tMax - tMin) * 0.5);
  assert.equal(sliderToCut(1000, tMin, tMax), null);
});

test('nodes that stay visible keep their positions across time steps', () => {
  const before = [
    { id: 'a', x: 10, y: 20 },
    { id: 'b', x: 30, y: 40 },
    { id: 'c', x: 50, y: 60 },
  ];
  const held = snapshotPositions(before);
  // At the next cut, c disappears and d appears. a and b must stay put.
  const afterVisible = [
    { id: 'a', x: 999, y: 999 },
    { id: 'b', x: 1, y: 2 },
    { id: 'd', x: 70, y: 80 },
  ];
  const restored = restoreHeldPositions(held, afterVisible);
  const byId = Object.fromEntries(restored.map(n => [n.id, n]));
  assert.equal(byId.a.x, 10); assert.equal(byId.a.y, 20);
  assert.equal(byId.b.x, 30); assert.equal(byId.b.y, 40);
  assert.equal(byId.d.x, 70); assert.equal(byId.d.y, 80);
  assert.equal(byId.c, undefined);
});

test('time-aligned plot places later events further along the time axis', () => {
  const items = [
    { id: 'n1', kind: 'node', type: 'Order', label: 'Early', eventTime: '2026-03-01T00:00:00Z' },
    { id: 'n2', kind: 'node', type: 'Order', label: 'Late', eventTime: '2026-03-01T02:00:00Z' },
    { id: 'l1', kind: 'link', type: 'BOUGHT', label: 'buy', fromId: 'n1', toId: 'n2', eventTime: '2026-03-01T01:00:00Z' },
    { id: 'n3', kind: 'node', type: 'Person', label: 'No clock' },
  ];
  assert.equal(itemTime(items[0]), Date.parse('2026-03-01T00:00:00Z'));
  assert.equal(plotTime({ properties: { date: '2026-03-01T03:00:00Z' } }), Date.parse('2026-03-01T03:00:00Z'));
  const plot = buildEventPlot(items, { width: 400, height: 200, timeCut: Date.parse('2026-03-01T01:30:00Z') });
  assert.equal(plot.marks.length, 3);
  const early = plot.marks.find(m => m.id === 'n1');
  const mid = plot.marks.find(m => m.id === 'l1');
  const late = plot.marks.find(m => m.id === 'n2');
  assert.ok(early.x < mid.x && mid.x < late.x, 'marks follow event time');
  assert.equal(late.afterCut, true);
  assert.equal(early.afterCut, false);
  assert.ok(plot.lanes.some(l => l.key === 'link:BOUGHT'));
  assert.ok(plot.playheadX > early.x && plot.playheadX < late.x);
});

test('history compare on /explore uses the same timeline and summary as Studio', () => {
  assert.match(html, /id="time-play"/);
  assert.match(html, /id="view-events"/);
  assert.match(html, /id="view-history"/);
  assert.match(html, /id="history-view"/);
  assert.match(html, /Changes over time/);
  assert.match(ui, /\/api\/explore\/x\/history\/timeline/);
  assert.match(ui, /\/api\/explore\/x\/history\/compare/);
  assert.match(main, /bindTemporal/);
  assert.equal(formatHistorySummary({ added: 2, removed: 1, changed: 3 }), '2 added, 1 removed, 3 changed between the two times.');

  const graph = { nodes: () => [], edges: () => [] };
  const history = new GraphHistory({ graph, now: () => 1_000 });
  history.record('node', 'upsert', 'p1', { label: 'Product', key: 'p1', props: { name: 'Tea', price: 4 } }, 1_000);
  history.record('node', 'upsert', 'p1', { label: 'Product', key: 'p1', props: { name: 'Tea', price: 5 } }, 2_000);
  history.record('node', 'upsert', 'p2', { label: 'Product', key: 'p2', props: { name: 'Mug' } }, 2_500);
  history.record('node', 'delete', 'p2', null, 3_000);
  const tl = history.timeline();
  assert.ok(tl.events >= 4);
  const bars = historyBars(tl, 600, 36);
  assert.ok(bars.length >= 1);
  const cmp = history.compare(1_500, 2_800);
  assert.equal(cmp.summary.added, 1);
  assert.equal(cmp.summary.changed, 1);
  assert.equal(formatHistorySummary(cmp.summary), '1 added, 0 removed, 1 changed between the two times.');
  const later = history.compare(2_800, 3_500);
  assert.equal(later.summary.removed, 1);
  history.close();
});
