// kafkajs must not arm a throttle timer with a negative delay when nothing is pending.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { throttleCheckDelay } from '../explore/kafka/kafkajs-fix.js';

const require = createRequire(import.meta.url);

test('an idle kafkajs request queue does not schedule a negative timeout', async () => {
  assert.equal(throttleCheckDelay(-1, 0, 1_700_000_000_000), null);
  assert.equal(throttleCheckDelay(1_700_000_000_500, 0, 1_700_000_000_000), 500);
  assert.equal(throttleCheckDelay(-1, 2, 1_700_000_000_000), 10);
  const RequestQueue = require('kafkajs/src/network/requestQueue/index.js');
  const q = Object.create(RequestQueue.prototype);
  q.throttledUntil = -1;
  q.pending = [];
  q.throttleCheckTimeoutId = null;
  q.checkPendingRequests = () => {};
  const warnings = [];
  const onWarn = w => warnings.push(w);
  process.on('warning', onWarn);
  q.scheduleCheckPendingRequests();
  await new Promise(r => setImmediate(r));
  process.off('warning', onWarn);
  assert.equal(warnings.some(w => w.name === 'TimeoutNegativeWarning'), false);
  assert.equal(q.throttleCheckTimeoutId, null);
});
