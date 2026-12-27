// Proof the layout / label / slope-routing suite fails on the deliberately wrong build
// (LAYOUT_IMPL=wrong): sprawled positions, unreadable labels, orthogonal routes sold as slope.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('layout suite fails when labels are unreadable, edges detach, routing is not slope, or the drawing sprawls', () => {
  const file = fileURLToPath(new URL('./layout-labels.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with LAYOUT_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*compact/);
  assert.match(out, /✖ [^\n]*bundle layout pulls related connectors/);
  assert.match(out, /✖ [^\n]*same neighbours next to each other/);
  assert.match(out, /✖ [^\n]*symmetric layout mirrors/);
  assert.match(out, /✖ [^\n]*symmetric layout reorders rows/);
  assert.match(out, /✖ [^\n]*readable/);
  assert.match(out, /✖ [^\n]*order labels stay visible/);
  assert.match(out, /✖ [^\n]*orthogonal routing/);
  assert.match(out, /✖ [^\n]*circular connectors/);
  assert.match(out, /✖ [^\n]*force default connectors stay orthogonal/);
  assert.match(out, /✖ [^\n]*side slot has room/);
  assert.match(out, /✖ [^\n]*horizontal/);
  assert.match(out, /✖ [^\n]*thin horizontal band/);
  assert.match(out, /✖ [^\n]*siblings share one orthogonal bus/);
  assert.match(out, /✖ [^\n]*aligns neighbours onto rows or columns/);
  assert.match(out, /✖ [^\n]*relationship rows/);
  assert.match(out, /✖ [^\n]*zoom or drag/);
  assert.match(out, /✖ [^\n]*crowded edge label appears/);
  assert.match(out, /✖ [^\n]*live graph changes/);
  assert.match(out, /✖ [^\n]*jump and a shared bus/);
  assert.match(out, /✖ [^\n]*off crossings and jumps/);
  assert.match(out, /✖ [^\n]*reordering nodes within rows/);
  assert.match(out, /✖ [^\n]*around a block/);
  assert.match(out, /✖ [^\n]*farther slot/);
  assert.match(out, /✖ [^\n]*row between them/);
  assert.match(out, /✖ [^\n]*zooming a drawing keeps the same crossing count/);
});

test('grouped layout label suite fails when LAYOUT_LABELS_IMPL=wrong overlaps headers and content', () => {
  const file = fileURLToPath(new URL('./grouped-layout-labels.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_LABELS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with LAYOUT_LABELS_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*headerRect disjoint from contentRect/);
  assert.match(out, /✖ [^\n]*horizontal pool rails stay clear/);
  assert.match(out, /✖ [^\n]*vertical pool headers stay clear/);
});
