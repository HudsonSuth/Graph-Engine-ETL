// Proof the layout-polish suite fails on the deliberately wrong build
// (LAYOUT_POLISH_IMPL=wrong): rows are no longer aligned and siblings lose the shared bus.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('layout polish suite fails when LAYOUT_POLISH_IMPL=wrong disables bus sharing or row alignment', () => {
  const file = fileURLToPath(new URL('./layout-polish.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_POLISH_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with LAYOUT_POLISH_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*same-layer nodes share y|✖ [^\n]*rowAlignment/);
  assert.match(out, /✖ [^\n]*shared horizontal bus|✖ [^\n]*busShare/);
});
