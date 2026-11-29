// The offline cases must fail on the broken agent compiler (fixed node name, edges ignored).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('offline eval cases fail when the agent compiler is broken', () => {
  const file = fileURLToPath(new URL('./agent-eval.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_AGENTS: 'broken' }, logFile: testOutput('wrong-agent-eval-run.txt') });
  assert.notEqual(r.status, 0, 'the eval cases must not pass on the broken compiler');
  assert.match(r.stdout, /✖ offline eval cases pass and a wrong tool expectation fails/);
});
