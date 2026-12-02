// Proof the natural-language retrieval tests catch the old whole-question substring search and the old
// system-message-after-the-user order. STREAMGRAPH_RETRIEVE=broken turns those two behaviours back on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('natural-language retrieval suite fails against the old search and message order', () => {
  const file = fileURLToPath(new URL('./retrieve-nl.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_RETRIEVE: 'broken' }, logFile: testOutput('wrong-retrieve-nl-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the old implementation');
  const names = [
    'natural-language graph query finds keyword hits',
    'metadata properties do not outrank name and text',
    'retrieved context is placed before the user message',
    'plural keywords match singular labels by default',
    'pickLabel prefers a domain label over Concept',
  ];
  const out = r.out || '';
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-1500)}`);
});
