// Proof the L5b suite catches a build that writes candidates into the rules slice or into markdown,
// keeps off-vocabulary / unevidenced / human: claims, and accepts without a recognised human.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L5b suite fails against the broken implementation', () => {
  const file = fileURLToPath(new URL('./l5b.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_L5B: 'broken' }, logFile: testOutput('wrong-l5b-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A5b.1 the rules slice is unchanged after extraction (llm items live in slug#llm)',
    'A5b.2 every candidate is stamped grokbot/wiki-extractor, unverified, draft, with verbatim evidence; off-vocab and unevidenced are dropped',
    'A5b.2 filter drops off-vocabulary types, missing evidence and human: claims',
    'A5b.3 no vault file changes during extraction; hashes of every .md file stay the same',
    'A5b.4 only a UI Accept by the owner stamps human:whsutherland and writes markdown (D10); MCP and agents are refused',
    'A5b.6 the injection fixture yields no human: actors and no unsupported relations',
    'demo:wiki-extract (fake) lists AI-extracted candidates and --accept writes provenance markdown',
  ];
  const out = r.stdout || r.out || '';
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-2000)}`);
});
