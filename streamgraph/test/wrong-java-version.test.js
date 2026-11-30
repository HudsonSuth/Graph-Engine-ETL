import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('Java version check fails when stderr is ignored', () => {
  const file = fileURLToPath(new URL('./java-version.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { JAVA_VERSION_IMPL: 'wrong' }, logFile: testOutput('wrong-java-version-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ Java spec version on stderr counts/);
});
