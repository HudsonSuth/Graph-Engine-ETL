// Proof the local Ask suite fails when ASK_LOCAL_IMPL=wrong
// (skips plan validation and drops filters).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('local Ask suite fails when validation is skipped or filters are dropped', () => {
  const file = fileURLToPath(new URL('./ask-local.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, ASK_LOCAL_IMPL: 'wrong' }, encoding: 'utf8', timeout: 180000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with ASK_LOCAL_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*plan validation rejects malformed plans, write intents, and unknown types/);
  assert.match(out, /✖ [^\n]*local mode uses a mock Ollama plan, shows the query, and stays read-only/);
});
