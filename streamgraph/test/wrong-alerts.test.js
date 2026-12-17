// Proof the alerting suite catches a deliberately wrong implementation (SG_ALERTS_IMPL=wrong):
// cooldown is ignored, private webhook URLs are allowed, health transitions do not fire, and record
// values are copied into history and webhook bodies. The wrong run is kept in test-output/wrong-alerts-run.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('alerting suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./alerts.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { SG_ALERTS_IMPL: 'wrong' }, logFile: testOutput('wrong-alerts-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'AL4 cooldown keeps the same cell quiet',
    'AL7 expect stop raises a flow health alert',
    'AL8 staleness fires when freshnessSeconds is breached',
    'AL12 history stores metadata only',
    'AL14 private and loopback webhooks are refused',
    'AL16 allowlisted local webhook receives metadata only',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 7, `expected at least 7 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
