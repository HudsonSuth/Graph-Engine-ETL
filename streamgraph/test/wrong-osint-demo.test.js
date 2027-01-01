// Proof the OSINT demo suite fails when OSINT_DEMO_IMPL=wrong drops the broker bridge.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('OSINT demo suite fails when the broker bridge links are dropped', () => {
  const file = fileURLToPath(new URL('./osint-demo.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, OSINT_DEMO_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong OSINT demo build');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*dataset integrity/);
  assert.match(out, /storyline path from Highlander Ridge to Northglass/);
});
