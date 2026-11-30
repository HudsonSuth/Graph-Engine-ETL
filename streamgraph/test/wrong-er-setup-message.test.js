import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('setup message suite fails when the sidecar is claimed to ship prebuilt', () => {
  const file = fileURLToPath(new URL('./er-setup-message.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { ER_SETUP_MSG_IMPL: 'wrong' }, logFile: testOutput('wrong-er-setup-message-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ the Duke sidecar is not in git and setup does not say it ships prebuilt/);
});
