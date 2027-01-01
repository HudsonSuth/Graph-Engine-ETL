// Proof the secrets suite catches a store that writes plaintext.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('secrets suite fails when the store writes plaintext', () => {
  const file = fileURLToPath(new URL('./secrets-store.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], { env: { ...env, SECRETS_IMPL: 'wrong' }, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  const out = `${r.stdout || ''}\n${r.stderr || ''}`;
  assert.notEqual(r.status, 0, 'suite must fail when SECRETS_IMPL=wrong');
  assert.match(out, /✖ [^\n]*ciphertext|✖ [^\n]*migrated|✖ [^\n]*plaintext|✖ [^\n]*browser/);
});
