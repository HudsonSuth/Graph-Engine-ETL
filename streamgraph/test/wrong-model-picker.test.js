// Proof the model picker suite fails when STREAMGRAPH_MODEL_PICKER=broken.
// The broken build writes literal keys into models.json and returns them, silently
// falls back from a local model to a remote one while Backup models is Ask first,
// and calls a remote model without exportOptIn.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('model picker suite fails against the broken implementation', { timeout: 180000 }, () => {
  const file = fileURLToPath(new URL('./model-picker.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_MODEL_PICKER: 'broken' }, timeout: 150000, logFile: testOutput('wrong-model-picker-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'literal keys are rejected and never returned by the models API',
    'Ask first refuses a silent local to remote fallback',
    'a remote model is export_denied unless exportOptIn is true',
  ];
  const out = (r.stdout || '') + (r.stderr || '');
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name + '\n' + out.slice(-4000));
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-2500)}`);
});
