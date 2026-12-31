// Proof the dataset-role suite catches an implementation that ignores dataset roles.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('dataset role suite fails when dataset roles are ignored', () => {
  const file = fileURLToPath(new URL('./dataset-roles.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  // Do not pass --import with a filesystem path: Node on Windows treats D:\... as a URL scheme.
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: {
      ...env,
      DATASET_ROLE_IMPL: 'wrong',
      STREAMGRAPH_INSECURE_LOCAL_OWNER: env.STREAMGRAPH_INSECURE_LOCAL_OWNER || '1',
      STREAMGRAPH_SECRETS_KEY: env.STREAMGRAPH_SECRETS_KEY || 'streamgraph-test-secrets-key',
    },
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
  const out = `${r.stdout || ''}\n${r.stderr || ''}`;
  assert.notEqual(r.status, 0, 'suite must fail when DATASET_ROLE_IMPL=wrong');
  assert.match(out, /✖ [^\n]*no role on a dataset|✖ [^\n]*dataset roles gate/);
});
