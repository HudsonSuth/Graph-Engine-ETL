// Proof the article-extraction suite fails when STREAMGRAPH_ARTICLE_EXTRACT=broken.
// The broken build promotes before Accept, drops untrusted stamps, lets a non-human
// accept, calls a remote model without export opt-in, trusts client text, auto-accepts
// ER proposals, and keeps off-vocabulary types.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('article extraction suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./article-extract.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_ARTICLE_EXTRACT: 'broken' }, timeout: 240000, logFile: testOutput('wrong-article-extract-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'D-T1 extraction uses only the cached item and rejects client text or URLs',
    'D-T2 extraction is capped at 1 to 10 items',
    'D-T3 a prompt-injection fixture does not write or call tools',
    'D-T4 staged candidates stay UNTRUSTED, generated, and unverified with no graph writes',
    'D-T5 off-vocabulary types and human claims are dropped',
    'D-T6 a remote or non-loopback model is blocked with export_denied without export opt-in',
    'D-T7 only a human can accept; accept promotes the article, entities, mentions, and relations',
    'D-T8 accept enqueues pending ER proposals and does not auto-accept',
    'D-T9 cross-article relations link entities from more than one article',
  ];
  const out = (r.stdout || '') + (r.stderr || '');
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name + '\n' + out.slice(-3000));
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-2000)}`);
});
