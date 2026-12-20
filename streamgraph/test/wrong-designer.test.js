// Proof the designer suite fails on the deliberately wrong build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('designer suite fails when labels stay blank, filters show every node, or chart counts disappear', () => {
  const file = fileURLToPath(new URL('./designer.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_IMPL: 'wrong' }, encoding: 'utf8', timeout: 30000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with LAYOUT_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*computed labels/);
  assert.match(out, /✖ [^\n]*designer filter/);
  assert.match(out, /✖ [^\n]*chart counts/);
});
