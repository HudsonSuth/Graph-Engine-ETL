// Proof the W7 suite catches a sync that skips access rules and sends raw note text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';

test('wiki Neo4j suite fails when the sync ignores read, sync-out, export and masking', () => {
  const file = fileURLToPath(new URL('./wiki-neo4j.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT' && k !== 'STREAMGRAPH_NEO4J_LIVE'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], { env: { ...env, WIKI_NEO4J_IMPL: 'wrong' }, encoding: 'utf8' });
  writeFileSync(testOutput('broken-wiki-neo4j-run.txt'), r.stdout + '\n' + r.stderr);
  assert.notEqual(r.status, 0, 'suite must fail with the broken Neo4j sync');
  for (const name of [
    'W7 a note the send-as user cannot sync-out is not sent',
    'W7 a remote Bolt URL needs export, and a high body is not sent',
  ]) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
});
