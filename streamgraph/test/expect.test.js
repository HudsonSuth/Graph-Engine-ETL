// Data expectations and flow health. No live services: files, in-memory graphs and one local HTTP server.
// The wrong-build proof is test/wrong-expect.test.js (SG_EXPECT_IMPL=wrong).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { applyTransform } from '../src/transforms.js';
import { validateFlow, Pipeline } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { newExpectStats } from '../src/expect.js';
import { healthOf } from '../src/health.js';
import { startServer } from '../src/app.js';
import { run, sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-expect-'));
const ev = (data, topic = 'raw') => ({ op: 'c', topic, data });
const quality = (config, data, stats = { expect: newExpectStats() }, rt = {}) => applyTransform({ id: 'q', type: 'expect', config }, ev(data), { stepId: 'q', stats, ...rt });
const ORDERS = { raw: { nodes: [{ label: 'Order', key: 'id', props: { total: 'total' } }] } };
const flowWith = (step, health, path = 'expect.csv') => ({ baseDir: dir, health, steps: [
  { id: 'src', type: 'file', config: { path, topic: 'raw' } }, step, sink(ORDERS)],
links: [{ from: 'src', to: 'q' }, { from: 'q', to: 'sink' }] });

test('EXP1 warn passes a bad record and records check names without record values', async () => {
  const stats = { expect: newExpectStats() };
  const cfg = { onFail: 'warn', checks: [{ name: 'id required', expr: 'id != null and id != ""' }] };
  assert.equal((await quality(cfg, { id: 'O1' }, stats)).data.id, 'O1');
  const out = await quality(cfg, { secret: 'must-not-leak' }, stats);
  assert.equal(out.data.secret, 'must-not-leak', 'warn does not change the record');
  assert.equal(stats.expect.passedRecords, 1);
  assert.equal(stats.expect.failedRecords, 1);
  assert.equal(stats.expect.failedChecks, 1);
  assert.equal(stats.expect.checks['id required'], 1);
  assert.equal(stats.expect.actions.warn, 1);
  assert.equal(JSON.stringify(stats.expect.last).includes('must-not-leak'), false, 'failure history has no record data');
});

test('EXP2 drop keeps a bad record out of the graph and health warns', async () => {
  writeFileSync(join(dir, 'expect.csv'), 'id,total\nO1,10\nO2,0\nO3,20\n');
  const step = { id: 'q', type: 'expect', config: { checks: [{ name: 'positive total', expr: '$number(total) > 0' }] } };
  const { g, p } = await run(flowWith(step));
  assert.equal(g.counts().nodes, 2);
  assert.equal(g.hasNode('Order:O2'), false);
  assert.equal(p.stats.q.dropped, 1);
  assert.equal(p.stats.q.expect.failedRecords, 1);
  assert.equal(p.health().status, 'warn', 'dropped bad data is visible but is not a system error');
  assert.equal(p.health().checks.find(c => c.name === 'expectations').failedRecords, 1);
});

test('EXP3 stop closes routing immediately and does not process later records', async () => {
  writeFileSync(join(dir, 'expect.csv'), 'id,total\nO1,10\nO2,0\nO3,20\n');
  const step = { id: 'q', type: 'expect', config: { onFail: 'stop', checks: [{ name: 'positive total', expr: '$number(total) > 0' }] } };
  const { g, p } = await run(flowWith(step));
  assert.equal(g.counts().nodes, 1, 'O1 was written before the failure; O2 and O3 were not');
  assert.equal(g.hasNode('Order:O1'), true);
  assert.equal(p.stats.src.out, 2, 'the source stopped after the bad record, before O3');
  assert.equal(p.running, false);
  assert.equal(p.closed, true);
  assert.match(p.stopReason, /positive total/);
  assert.equal(p.health().status, 'error');
  assert.equal(p.health().checks.find(c => c.name === 'quality gate').detail, p.stopReason);
  assert.equal(g.getRun(p.runId).status, 'failed', 'the lineage run also records the quality-gate stop');
  assert.ok(g.getRun(p.runId).endedAt);
});

test('EXP4 every check runs and the strongest failed action wins', async () => {
  const stats = { expect: newExpectStats() };
  const cfg = { onFail: 'warn', checks: [
    { name: 'warn missing', expr: 'false' },
    { name: 'drop missing', expr: 'false', onFail: 'drop' },
    { name: 'passes', expr: 'true' },
  ] };
  assert.equal(await quality(cfg, { id: 'O1' }, stats), null, 'drop beats warn');
  assert.equal(stats.expect.failedChecks, 2, 'the passing check does not hide either failure');
  assert.equal(stats.expect.actions.warn, 1);
  assert.equal(stats.expect.actions.drop, 1);
  let reason = null;
  const stopCfg = { checks: [{ name: 'must stop', expr: 'false', onFail: 'stop' }] };
  assert.equal(await quality(stopCfg, {}, { expect: newExpectStats() }, { stop: r => { reason = r; } }), null);
  assert.match(reason, /must stop/);
});

test('EXP5 an expression exception is an error and fails closed', async () => {
  await assert.rejects(quality({ checks: [{ name: 'broken', expr: '$noSuchFunction()' }] }, { id: 'O1' }), /expect broken/);
});

test('EXP6 validateFlow rejects bad checks and bad health settings', () => {
  const valid = flowWith({ id: 'q', type: 'expect', config: { checks: [{ name: 'id', expr: 'id != null' }] } }, { freshnessSeconds: 60, maxErrors: 0, maxRunSeconds: 30 });
  writeFileSync(join(dir, 'expect.csv'), 'id,total\nO1,10\n');
  assert.deepEqual(validateFlow(valid), []);
  const errors = cfg => validateFlow(flowWith({ id: 'q', type: 'expect', config: cfg })).join('\n');
  assert.match(errors({}), /missing config\.checks/);
  assert.match(errors({ checks: [] }), /at least one check/);
  assert.match(errors({ checks: [{ name: 'x', expr: 'true', onFail: 'ignore' }] }), /onFail must be warn\|drop\|stop/);
  assert.match(errors({ checks: [{ name: 'x', expr: 'true' }, { name: 'x', expr: 'false' }] }), /duplicates/);
  assert.match(errors({ checks: [{ name: 'x', expr: 'id >' }] }), /config\.checks\[0\]\.expr/);
  const healthErrors = health => validateFlow(flowWith({ id: 'q', type: 'expect', config: { checks: [{ name: 'id', expr: 'true' }] } }, health)).join('\n');
  assert.match(healthErrors({ freshnessSeconds: 0 }), /freshnessSeconds/);
  assert.match(healthErrors({ maxRunSeconds: -1 }), /maxRunSeconds/);
  assert.match(healthErrors({ maxErrors: -1 }), /maxErrors/);
  assert.match(healthErrors({ unknown: 1 }), /not a supported check/);
});

test('EXP7 freshness uses the latest successful poll and freezes at batch completion', () => {
  const t0 = Date.UTC(2026, 0, 1);
  const flow = { health: { freshnessSeconds: 60 }, steps: [{ id: 'src', type: 'file' }] };
  const stats = { src: { lastPollAt: t0 - 10000 } };
  const base = { flow, stats, sourceIds: ['src'], startedAt: t0 - 20000 };
  const live = healthOf({ ...base, running: true, now: t0 });
  assert.equal(live.status, 'ok');
  assert.equal(live.checks.find(c => c.name === 'freshness').ageSeconds, 10);
  const stale = healthOf({ ...base, running: true, now: t0 + 51000 });
  assert.equal(stale.status, 'error');
  assert.equal(stale.checks.find(c => c.name === 'freshness').ageSeconds, 61);
  const done = healthOf({ ...base, running: false, endedAt: t0, now: t0 + 86400000 });
  assert.equal(done.status, 'ok', 'a completed batch does not become stale while the app is idle');
  assert.equal(healthOf({ ...base, startedAt: null, now: t0 }).status, 'unknown');
});

test('EXP8 duration and error limits affect health independently', () => {
  const t0 = Date.UTC(2026, 0, 1);
  const flow = { health: { maxRunSeconds: 30, maxErrors: 0 }, steps: [{ id: 'q', type: 'expect' }] };
  const stats = { q: { errors: 0, expect: { failedRecords: 1 } } };
  const warning = healthOf({ flow, stats, startedAt: t0 - 10000, running: true, now: t0 });
  assert.equal(warning.status, 'warn', 'an expectation failure warns without a system error');
  assert.equal(warning.checks.find(c => c.name === 'duration').status, 'ok');
  const slow = healthOf({ flow, stats, startedAt: t0 - 31000, running: true, now: t0 });
  assert.equal(slow.status, 'error');
  assert.equal(slow.checks.find(c => c.name === 'duration').seconds, 31);
  const errors = healthOf({ flow, stats: { q: { ...stats.q, errors: 1 } }, startedAt: t0 - 10000, running: true, now: t0 });
  assert.equal(errors.status, 'error');
  assert.equal(errors.checks.find(c => c.name === 'errors').actual, 1);
});

test('EXP9 a runtime expression error makes the flow unhealthy', async () => {
  writeFileSync(join(dir, 'expect.csv'), 'id,total\nO1,10\n');
  const step = { id: 'q', type: 'expect', config: { checks: [{ name: 'broken', expr: '$noSuchFunction()' }] } };
  const { g, p } = await run(flowWith(step));
  assert.equal(g.counts().nodes, 0, 'the bad expression did not reach the sink');
  assert.equal(p.stats.q.errors, 1);
  assert.match(p.lastErrors.at(-1), /expect broken/);
  assert.equal(p.health().status, 'error');
  assert.equal(p.health().checks.find(c => c.name === 'errors').actual, 1);
});

test('EXP10 /api/run returns step quality stats and the health snapshot', async () => {
  writeFileSync(join(dir, 'expect.csv'), 'id,total\nO1,10\nO2,0\n');
  const flowPath = join(dir, 'expect-flow.json');
  writeFileSync(flowPath, JSON.stringify({ name: 'expect-demo', health: { freshnessSeconds: 60, maxRunSeconds: 30 }, steps: [
    { id: 'src', type: 'file', config: { path: 'expect.csv', topic: 'raw' } },
    { id: 'q', type: 'expect', config: { checks: [{ name: 'positive', expr: '$number(total) > 0' }] } },
    { id: 'sink', type: 'graph', config: { mapping: ORDERS } }],
  links: [{ from: 'src', to: 'q' }, { from: 'q', to: 'sink' }] }));
  const { app, close } = await startServer({ port: 0, flowPath, dataDir: dir, log: () => {} });
  try {
    const r = await fetch(`http://127.0.0.1:${app.port}/api/run`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: 'batch' }) });
    assert.equal(r.status, 200);
    const body = await r.json();
    assert.equal(body.steps.q.expect.failedRecords, 1);
    assert.equal(body.health.status, 'warn');
    assert.equal(body.health.checks.find(c => c.name === 'freshness').status, 'ok');
    assert.equal(body.health.checks.find(c => c.name === 'duration').status, 'ok');
    assert.equal(body.counts.nodes, 1);
  } finally { await close(); }
});

test('EXP11 an expect stop finishes a continuous lineage run', async () => {
  writeFileSync(join(dir, 'expect-stop.ndjson'), '{"id":"O1","total":0}\n{"id":"O2","total":20}\n');
  const step = { id: 'q', type: 'expect', config: { onFail: 'stop', checks: [{ name: 'positive total', expr: '$number(total) > 0' }] } };
  const g = new GraphStore(), p = new Pipeline(flowWith(step, undefined, 'expect-stop.ndjson'), { graph: g });
  try {
    await p.start();
    const deadline = Date.now() + 3000;
    while (g.getRun(p.runId)?.status === 'running' && Date.now() < deadline) await new Promise(r => setTimeout(r, 10));
    const run = g.getRun(p.runId);
    assert.equal(run.status, 'failed', 'the run was closed after the queue drained');
    assert.ok(run.endedAt);
    assert.match(p.stopReason, /positive total/);
    assert.equal(p.running, false);
    assert.equal(g.counts().nodes, 0, 'the first record failed, so nothing reached the sink');
  } finally { await p.stop(); }
});

test('EXP12 an expect stop also suppresses writes staged by batch expectations', async () => {
  writeFileSync(join(dir, 'expect.csv'), 'id,total\nO1,10\nO2,0\nO3,20\n');
  const step = { id: 'q', type: 'expect', config: { onFail: 'stop', checks: [{ name: 'positive total', expr: '$number(total) > 0' }] } };
  const flow = { ...flowWith(step), expectations: [{ id: 'rows', severity: 'warn', count: { min: 0 } }] };
  const { g, p } = await run(flow);
  assert.equal(g.counts().nodes, 0, 'deferred batch writes are discarded after the per-record stop');
  assert.deepEqual(p.staged, []);
  assert.equal(g.getRun(p.runId).status, 'failed');
  assert.equal(p.qualityReport, null, 'the batch gate did not publish or replace the stop with its own result');
});
