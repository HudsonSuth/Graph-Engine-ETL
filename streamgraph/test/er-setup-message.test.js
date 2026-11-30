import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { sidecarSetupMessage } from '../explore/er/setup-message.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const JAR = 'streamgraph/explore/er/build/duke-sidecar.jar';

test('the Duke sidecar is not in git and setup does not say it ships prebuilt', () => {
  const msg = sidecarSetupMessage('explore/er/lib');
  assert.match(msg, /not in this git checkout/);
  assert.match(msg, /npm run er:build/);
  assert.doesNotMatch(msg, /ships prebuilt/);
  const tracked = spawnSync('git', ['ls-files', '--error-unmatch', JAR], { cwd: root, encoding: 'utf8' });
  assert.notEqual(tracked.status, 0, `${JAR} must not be a git path`);
  const readme = readFileSync(new URL('../explore/README.md', import.meta.url), 'utf8');
  assert.match(readme, /npm run er:build\s+# compile the Duke sidecar jar; it is not committed/);
  assert.doesNotMatch(readme, /already in the zip/);
});
