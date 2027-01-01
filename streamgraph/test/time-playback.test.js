// Gap-check coverage for time-slider playback: step, speed, window vs cumulative, before/after, filters.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PLAYBACK_STEP, SLIDER_MAX, compareGraphStates, compareWindow, formatWindowDiff,
  graphStateAt, itemVisibleAt, nextPlaybackValue, playbackIntervalMs, prevPlaybackValue,
  windowStartCut,
} from '../explore/shared/playback.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/temporal-ui.js', import.meta.url), 'utf8');
const main = readFileSync(new URL('../explore/client/main.js', import.meta.url), 'utf8');
const keys = readFileSync(new URL('../explore/client/core-loop.js', import.meta.url), 'utf8');

const items = [
  { id: 'a', kind: 'node', type: 'Quake', label: 'A', eventTime: '2026-10-01T00:00:00Z', properties: { mag: 3 } },
  { id: 'b', kind: 'node', type: 'Quake', label: 'B', eventTime: '2026-10-02T00:00:00Z', properties: { mag: 4 } },
  { id: 'c', kind: 'node', type: 'Place', label: 'C', eventTime: '2026-10-03T00:00:00Z', properties: { mag: 0 } },
  { id: 'ab', kind: 'link', type: 'NEAR', label: 'near', fromId: 'a', toId: 'b', eventTime: '2026-10-02T00:00:00Z', properties: {} },
  { id: 'secret', kind: 'node', type: 'Person', label: 'Hidden', eventTime: '2026-10-02T12:00:00Z', properties: { marking: 'PII' } },
];
const tMin = Date.parse('2026-10-01T00:00:00Z');
const tMax = Date.parse('2026-10-03T00:00:00Z');
const mid = Date.parse('2026-10-02T00:00:00Z');

test('Time panel has play/pause, speed, step, mode, and before/after controls', () => {
  assert.match(html, /id="time-play"/);
  assert.match(html, /id="time-speed"/);
  assert.match(html, /id="time-step-back"/);
  assert.match(html, /id="time-step-fwd"/);
  assert.match(html, /id="time-mode"/);
  assert.match(html, /id="time-window"/);
  assert.match(html, /id="time-compare"/);
  assert.match(html, /id="window-compare-view"/);
  assert.match(ui, /togglePlayback/);
  assert.match(ui, /event\.key === ' '/);
  assert.match(ui, /stepPlaybackBack/);
  assert.match(ui, /compareWindow/);
  assert.match(main, /itemVisibleAt/);
  assert.match(keys, /\['Space', 'Play or pause the time slider'\]/);
});

test('step back and forward honour the speed setting', () => {
  assert.equal(nextPlaybackValue(100, { speed: 2 }), 100 + PLAYBACK_STEP * 2);
  assert.equal(prevPlaybackValue(100, { speed: 2 }), 100 - PLAYBACK_STEP * 2);
  assert.equal(prevPlaybackValue(10, { speed: 1 }), 0);
  assert.equal(nextPlaybackValue(990, { speed: 4 }), SLIDER_MAX);
  assert.ok(playbackIntervalMs(2) < playbackIntervalMs(1));
  assert.ok(playbackIntervalMs(0.5) > playbackIntervalMs(1));
});

test('window mode keeps a sliding span; cumulative keeps everything up to the cut', () => {
  const start = windowStartCut(mid, { tMin, tMax, windowFrac: 0.5 });
  assert.equal(start, tMin);
  assert.equal(itemVisibleAt(items[0], { mode: 'cumulative', cut: mid }), true);
  assert.equal(itemVisibleAt(items[2], { mode: 'cumulative', cut: mid }), false);
  assert.equal(itemVisibleAt(items[0], { mode: 'window', cut: mid, windowStart: start }), true);
  const narrow = windowStartCut(tMax, { tMin, tMax, windowFrac: 0.25 });
  assert.equal(itemVisibleAt(items[0], { mode: 'window', cut: tMax, windowStart: narrow }), false);
  assert.equal(itemVisibleAt(items[2], { mode: 'window', cut: tMax, windowStart: narrow }), true);
  const cum = graphStateAt(items, { mode: 'cumulative', cut: mid }).map(i => i.id).sort();
  assert.deepEqual(cum, ['a', 'ab', 'b']);
  const win = graphStateAt(items, { mode: 'window', cut: tMax, windowStart: narrow }).map(i => i.id).sort();
  assert.deepEqual(win, ['c', 'secret']);
  assert.ok(!win.includes('a') && !win.includes('b'));
});

test('before/after compare reports added, removed, and changed with counts', () => {
  const before = [
    { id: 'a', kind: 'node', type: 'Quake', label: 'A', properties: { mag: 3 } },
    { id: 'b', kind: 'node', type: 'Quake', label: 'B', properties: { mag: 4 } },
  ];
  const after = [
    { id: 'b', kind: 'node', type: 'Quake', label: 'B', properties: { mag: 5 } },
    { id: 'c', kind: 'node', type: 'Place', label: 'C', properties: { mag: 0 } },
  ];
  const diff = compareGraphStates(before, after);
  assert.equal(diff.summary.added, 1);
  assert.equal(diff.summary.removed, 1);
  assert.equal(diff.summary.changed, 1);
  assert.equal(diff.added[0].id, 'c');
  assert.equal(diff.removed[0].id, 'a');
  assert.equal(diff.changed[0].after.id, 'b');
  assert.equal(formatWindowDiff(diff.summary), '1 added, 1 removed, 1 changed from the start of the window to the end.');
});

test('window compare uses graph state at the start vs the end of the chosen window', () => {
  const diff = compareWindow({
    items, mode: 'cumulative', startCut: tMin, endCut: mid,
  });
  assert.ok(diff.added.some(i => i.id === 'b'));
  assert.ok(diff.before.some(i => i.id === 'a'));
  assert.ok(!diff.before.some(i => i.id === 'c'));
  assert.ok(diff.after.some(i => i.id === 'b'));
  const windowed = compareWindow({
    items, mode: 'window', startCut: mid, endCut: tMax,
    startWindowStart: tMin, endWindowStart: mid,
  });
  assert.ok(windowed.removed.some(i => i.id === 'a'), 'items that leave the sliding window are removed');
  assert.ok(windowed.added.some(i => i.id === 'c'));
});

test('playback and before/after respect filters and the session allow-list (markings)', () => {
  const allowedIds = new Set(['a', 'b', 'c', 'ab']); // secret never left the server
  const filtered = compareWindow({
    items, mode: 'cumulative', startCut: tMin, endCut: tMax,
    hiddenTypes: new Set(['Place']),
    allowedIds,
  });
  assert.ok(!filtered.after.some(i => i.id === 'secret'), 'marked items absent from the session stay out of the compare');
  assert.ok(!filtered.after.some(i => i.id === 'c'), 'hidden types stay out of the compare');
  assert.ok(filtered.added.some(i => i.id === 'b'));
  const visible = graphStateAt(items, {
    mode: 'cumulative', cut: tMax, hiddenTypes: new Set(['Place']), allowedIds,
  }).map(i => i.id);
  assert.ok(!visible.includes('secret'));
  assert.ok(!visible.includes('c'));
  assert.match(ui, /playbackFilters/);
  assert.match(ui, /allowedIds/);
  assert.match(main, /timeHides/);
});
