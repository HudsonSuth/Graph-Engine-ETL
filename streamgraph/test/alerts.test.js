// Alert rules for H3 convergence and flow health. No live services: temp files, one local webhook, and the app server.
// The wrong-build proof is test/wrong-alerts.test.js (SG_ALERTS_IMPL=wrong).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { latLngToCell } from 'h3-js';
import { evaluateSnapshot, webhookProblem, createAlertService, MIN_ALERT_INTERVAL_MS } from '../src/alerts.js';
import { healthOf } from '../src/health.js';
import { startServer } from '../src/app.js';
import { run, sink } from './helpers.js';

const SECRET = 'ssn-999';
const LAYERS = ['osint.usgs-quakes', 'osint.eonet', 'osint.gdacs'];
const ORDERS = { raw: { nodes: [{ label: 'Order', key: 'id', props: { total: 'total' } }] } };
let seq = 0;
const tempDir = () => mkdtempSync(join(tmpdir(), 'sg-alerts-'));
const cell = (over = {}) => ({
  cell: 'cell-a', lat: 37.7, lon: -122.4, distinctTypes: 3, severity: 'high', layers: LAYERS.slice(), includesExternalData: true, ...over,
});
const convRule = (over = {}) => ({
  id: `rule_c_${++seq}`, name: 'overlap', type: 'h3-convergence', enabled: true, minSeverity: 'high', minDistinctTypes: 3,
  cooldownSeconds: 300, layers: [], bbox: null, ...over,
});
const healthRule = (over = {}) => ({
  id: `rule_h_${++seq}`, name: 'orders health', type: 'flow-health', enabled: true, cooldownSeconds: 120,
  on: ['degraded', 'error', 'stopped', 'expect-stop', 'staleness', 'maxRunSeconds', 'maxErrors'], flowName: null, ...over,
});

async function call(port, path, { method = 'GET', body } = {}) {
  const res = await fetch(`http://127.0.0.1:${port}${path}`, {
    method,
    headers: body === undefined ? undefined : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try { json = text ? JSON.parse(text) : null; } catch { json = { raw: text }; }
  return { status: res.status, json };
}

function openSse(port, path) {
  return new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path, headers: { accept: 'text/event-stream' } }, res => {
      let buf = '';
      res.setEncoding('utf8');
      res.on('data', chunk => { buf += chunk; });
      resolve({
        text: () => buf,
        async waitFor(needle, ms = 2000) {
          const end = Date.now() + ms;
          while (Date.now() < end) {
            if (buf.includes(needle)) return buf;
            await new Promise(r => setTimeout(r, 15));
          }
          throw new Error(`missing ${needle} in ${buf.slice(0, 500)}`);
        },
        close() { req.destroy(); },
      });
    });
    req.on('error', reject);
  });
}

test('AL1 convergence rule fires for a high-severity cell and labels OSINT', () => {
  const { alerts } = evaluateSnapshot({ rules: [convRule()], cells: [cell()], now: 1_000 });
  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].type, 'h3-convergence');
  assert.equal(alerts[0].severity, 'high');
  assert.equal(alerts[0].cell, 'cell-a');
  assert.equal(alerts[0].externalLabel, 'includes external data');
  assert.equal(alerts[0].trust, 'UNTRUSTED');
  assert.equal(alerts[0].includesExternalData, true);
  const quiet = evaluateSnapshot({ rules: [convRule({ enabled: false })], cells: [cell()], now: 1_000 });
  assert.equal(quiet.alerts.length, 0);
});

test('AL2 bbox keeps cells outside the box and resolves an H3 center', () => {
  const id = latLngToCell(37.77, -122.42, 3);
  const rule = convRule({ bbox: [-124, 36, -121, 40] });
  const inside = evaluateSnapshot({
    rules: [rule],
    cells: [{ cell: id, distinctTypes: 3, layers: LAYERS.slice(), includesExternalData: true }],
    now: 2_000,
  });
  assert.equal(inside.alerts.length, 1);
  assert.ok(inside.alerts[0].lat > 36 && inside.alerts[0].lat < 40);
  assert.ok(inside.alerts[0].lon > -124 && inside.alerts[0].lon < -121);
  const outside = evaluateSnapshot({ rules: [convRule({ bbox: [-123, 37, -122, 38] })], cells: [cell({ lat: 0, lon: 0 })], now: 2_000 });
  assert.equal(outside.alerts.length, 0);
});

test('AL3 severity and layer filters drop cells that do not qualify', () => {
  const criticalOnly = convRule({ minSeverity: 'critical' });
  assert.equal(evaluateSnapshot({ rules: [criticalOnly], cells: [cell()], now: 3_000 }).alerts.length, 0);
  const critical = evaluateSnapshot({
    rules: [criticalOnly],
    cells: [cell({ distinctTypes: 4, severity: 'critical', layers: [...LAYERS, 'osint.nws-alerts'] })],
    now: 3_000,
  });
  assert.equal(critical.alerts.length, 1);
  assert.equal(critical.alerts[0].severity, 'critical');
  const filtered = convRule({ layers: ['osint.usgs-quakes'], minDistinctTypes: 3 });
  assert.equal(evaluateSnapshot({ rules: [filtered], cells: [cell()], now: 3_000 }).alerts.length, 0, 'one matching layer is not three types');
  const kept = evaluateSnapshot({ rules: [convRule({ layers: LAYERS.slice() })], cells: [cell()], now: 3_000 });
  assert.equal(kept.alerts.length, 1);
  assert.deepEqual(kept.alerts[0].layers, LAYERS);
});

test('AL4 cooldown keeps the same cell quiet', () => {
  const rule = convRule({ cooldownSeconds: 60 });
  const t0 = 1_700_000_000_000;
  const first = evaluateSnapshot({ rules: [rule], cells: [cell()], now: t0 });
  assert.equal(first.alerts.length, 1);
  const second = evaluateSnapshot({ rules: [rule], cells: [cell()], now: t0 + 1000, cooldowns: first.cooldowns });
  assert.equal(second.alerts.length, 0);
  const later = evaluateSnapshot({ rules: [rule], cells: [cell()], now: t0 + 61_000, cooldowns: second.cooldowns });
  assert.equal(later.alerts.length, 1);
  const other = evaluateSnapshot({
    rules: [rule], cells: [cell({ cell: 'cell-b', lat: 38, lon: -122.1 })], now: t0 + 1000, cooldowns: first.cooldowns,
  });
  assert.equal(other.alerts.length, 1);
});

test('AL6 flow health warning is a degraded alert', () => {
  const t0 = Date.UTC(2026, 0, 2);
  const flow = { steps: [{ id: 'q', type: 'expect' }] };
  const health = healthOf({
    flow, stats: { q: { errors: 0, expect: { failedRecords: 2 } } }, startedAt: t0, running: false, endedAt: t0 + 10, now: t0 + 10,
  });
  assert.equal(health.status, 'warn');
  const { alerts } = evaluateSnapshot({ rules: [healthRule({ flowName: 'orders' })], health, flowName: 'orders', now: t0 });
  assert.ok(alerts.some(a => a.condition === 'degraded' && a.check === 'expectations' && a.transition === 'degraded'));
  assert.equal(alerts.some(a => a.condition === 'error'), false);
  const other = evaluateSnapshot({ rules: [healthRule({ flowName: 'orders' })], health, flowName: 'billing', now: t0 });
  assert.equal(other.alerts.length, 0);
});

test('AL7 expect stop raises a flow health alert', async () => {
  const dir = tempDir();
  writeFileSync(join(dir, 'orders.csv'), 'id,total\nO1,10\nO2,0\nO3,20\n');
  const flow = {
    name: 'orders', baseDir: dir,
    steps: [
      { id: 'src', type: 'file', config: { path: 'orders.csv', topic: 'raw' } },
      { id: 'q', type: 'expect', config: { onFail: 'stop', checks: [{ name: 'positive total', expr: '$number(total) > 0' }] } },
      sink(ORDERS),
    ],
    links: [{ from: 'src', to: 'q' }, { from: 'q', to: 'sink' }],
  };
  const { p } = await run(flow);
  assert.equal(p.health().status, 'error');
  assert.match(p.stopReason, /positive total/);
  const health = { ...p.health(), record: { secret: SECRET } };
  const { alerts } = evaluateSnapshot({ rules: [healthRule({ flowName: 'orders' })], health, flowName: 'orders', now: Date.now() });
  assert.ok(alerts.some(a => a.condition === 'expect-stop' && a.check === 'quality gate'));
  assert.ok(alerts.some(a => a.transition === 'stopped'));
  assert.equal(JSON.stringify(alerts).includes(SECRET), false);
});

test('AL8 staleness fires when freshnessSeconds is breached', () => {
  const t0 = Date.UTC(2026, 0, 3);
  const flow = { health: { freshnessSeconds: 60 }, steps: [{ id: 'src', type: 'file' }] };
  const stale = healthOf({
    flow, stats: { src: { lastPollAt: t0 - 10_000 } }, sourceIds: ['src'], startedAt: t0 - 20_000, running: true, now: t0 + 51_000,
  });
  assert.equal(stale.checks.find(c => c.name === 'freshness').status, 'error');
  const { alerts } = evaluateSnapshot({
    rules: [healthRule()], health: { ...stale, record: { secret: SECRET } }, flowName: 'orders', now: t0 + 51_000,
  });
  assert.ok(alerts.some(a => a.condition === 'staleness' && a.check === 'freshness'));
  assert.equal(JSON.stringify(alerts).includes(SECRET), false);
});

test('AL9 maxRunSeconds raises a flow health alert', () => {
  const t0 = Date.UTC(2026, 0, 4);
  const flow = { health: { maxRunSeconds: 30 }, steps: [{ id: 'src', type: 'file' }] };
  const slow = healthOf({ flow, stats: {}, sourceIds: ['src'], startedAt: t0 - 31_000, running: true, now: t0 });
  assert.equal(slow.checks.find(c => c.name === 'duration').status, 'error');
  const { alerts } = evaluateSnapshot({ rules: [healthRule()], health: slow, flowName: 'orders', now: t0 });
  assert.ok(alerts.some(a => a.condition === 'maxRunSeconds' && a.check === 'duration'));
});

test('AL10 maxErrors raises a flow health alert', () => {
  const t0 = Date.UTC(2026, 0, 5);
  const flow = { health: { maxErrors: 0 }, steps: [{ id: 'q', type: 'expect' }] };
  const errors = healthOf({
    flow, stats: { q: { errors: 2, expect: { failedRecords: 0 } } }, startedAt: t0, running: true, now: t0 + 1000,
  });
  assert.equal(errors.checks.find(c => c.name === 'errors').status, 'error');
  const { alerts } = evaluateSnapshot({ rules: [healthRule()], health: errors, flowName: 'orders', now: t0 });
  assert.ok(alerts.some(a => a.condition === 'maxErrors' && a.check === 'errors'));
});

test('AL12 history stores metadata only', async () => {
  const dir = tempDir();
  const svc = createAlertService({ dataDir: dir, allowlist: [], production: false });
  try {
    await svc.createRule({ name: 'overlap', type: 'h3-convergence', minSeverity: 'high', cooldownSeconds: 300 });
    const alerts = await svc.evaluate({
      cells: [cell({ record: { secret: SECRET }, payload: { title: 'raw-title-xyz' } })],
      health: { status: 'ok', checks: [], record: { secret: SECRET } },
      now: 9_000,
    });
    assert.equal(alerts.length, 1);
    const text = readFileSync(svc.paths.historyFile, 'utf8');
    assert.equal(text.includes(SECRET), false);
    assert.equal(text.includes('raw-title-xyz'), false);
    assert.equal(text.includes('"record"'), false);
    assert.equal(JSON.stringify(svc.list()).includes(SECRET), false);
    const allowed = new Set(['id', 'ruleId', 'ruleName', 'type', 'severity', 'timestamp', 'cell', 'lat', 'lon', 'distinctTypes', 'layers', 'includesExternalData', 'externalLabel', 'trust', 'flowName', 'check', 'condition', 'transition', 'detail', 'acked', 'ackedAt', 'op', 'at']);
    for (const line of text.split('\n').filter(Boolean)) {
      for (const key of Object.keys(JSON.parse(line))) assert.ok(allowed.has(key), key);
    }
    const rules = JSON.parse(readFileSync(svc.paths.rulesFile, 'utf8'));
    assert.equal(rules.rules[0].type, 'h3-convergence');
    assert.equal(JSON.stringify(rules).includes(SECRET), false);
  } finally { svc.stop(); }
});

test('AL14 private and loopback webhooks are refused', async () => {
  const urls = [
    'http://127.0.0.1/hook',
    'http://10.1.2.3/hook',
    'http://169.254.169.254/latest',
    'http://192.168.1.20/hook',
    'http://[::1]/hook',
    'http://localhost/hook',
    'http://user:pass@10.0.0.1/hook',
  ];
  for (const url of urls) {
    const problem = await webhookProblem(url, { allowlist: [], production: false });
    assert.equal(typeof problem, 'string', url);
    assert.match(problem, /blocked|credentials/, url);
  }
  const dir = tempDir();
  const svc = createAlertService({ dataDir: dir, allowlist: [], production: false });
  try {
    await assert.rejects(
      () => svc.createRule({ name: 'bad', type: 'flow-health', webhookUrl: 'http://169.254.169.254/latest' }),
      /blocked/,
    );
    assert.equal(svc.listRules().length, 0);
  } finally { svc.stop(); }
  const started = await startServer({ port: 0, dataDir: tempDir(), log: () => {}, alertWebhookAllow: [], alertProduction: false });
  try {
    const res = await call(started.app.port, '/api/alerts/rules', {
      method: 'POST', body: { name: 'bad', type: 'flow-health', webhookUrl: 'http://127.0.0.1/hook' },
    });
    assert.equal(res.status, 400);
    assert.match(res.json.error, /blocked/);
  } finally { await started.close(); }
});

test('AL16 allowlisted local webhook receives metadata only', async () => {
  const received = [];
  const hook = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      received.push(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      res.writeHead(204);
      res.end();
    });
  });
  await new Promise(r => hook.listen(0, '127.0.0.1', r));
  const hookPort = hook.address().port;
  const dir = tempDir();
  const started = await startServer({
    port: 0, dataDir: dir, log: () => {}, alertWebhookAllow: ['127.0.0.1'], alertProduction: false,
  });
  try {
    const made = await call(started.app.port, '/api/alerts/rules', {
      method: 'POST',
      body: { name: 'hook', type: 'h3-convergence', minSeverity: 'high', cooldownSeconds: 300, webhookUrl: `http://127.0.0.1:${hookPort}/hook` },
    });
    assert.equal(made.status, 200, JSON.stringify(made.json));
    const fired = await call(started.app.port, '/api/alerts/evaluate', {
      method: 'POST',
      body: { cells: [cell({ record: { secret: SECRET }, payload: { title: 'raw-title-xyz' } })], now: 70_000 },
    });
    assert.equal(fired.status, 200);
    assert.equal(fired.json.alerts.length, 1);
    assert.equal(received.length, 1);
    const body = received[0];
    assert.equal(body.ruleName, 'hook');
    assert.equal(body.type, 'h3-convergence');
    assert.equal(body.severity, 'high');
    assert.equal(body.cell, 'cell-a');
    assert.equal(typeof body.timestamp, 'string');
    assert.equal(body.lat, 37.7);
    assert.equal(body.lon, -122.4);
    assert.equal(JSON.stringify(body).includes(SECRET), false);
    assert.equal(Object.hasOwn(body, 'record'), false);
    const text = readFileSync(started.app.alerts.paths.historyFile, 'utf8');
    assert.equal(text.includes(SECRET), false);
    assert.equal(text.includes('raw-title-xyz'), false);
  } finally {
    await started.close();
    await new Promise(r => hook.close(r));
  }
});

test('AL17 webhook URLs must use https in production', async () => {
  const problem = await webhookProblem('http://example.com/hook', { production: true, allowlist: [] });
  assert.match(problem, /https/);
  const local = await webhookProblem('http://127.0.0.1/hook', { production: true, allowlist: ['127.0.0.1'] });
  assert.match(local, /https/);
});

test('AL18 REST rules, acknowledge, and cooldown dedup', async () => {
  const dir = tempDir();
  const started = await startServer({ port: 0, dataDir: dir, log: () => {}, alertProduction: false });
  const { app, close } = started;
  try {
    assert.equal(app.alerts.running, false);
    const made = await call(app.port, '/api/alerts/rules', {
      method: 'POST', body: { name: 'overlap', type: 'h3-convergence', minSeverity: 'high', cooldownSeconds: 300 },
    });
    assert.equal(made.status, 200);
    assert.equal(app.alerts.running, true);
    const health = await call(app.port, '/api/alerts/rules', {
      method: 'POST', body: { name: 'orders health', type: 'flow-health', cooldownSeconds: 60, flowName: 'orders' },
    });
    assert.equal(health.status, 200);
    const listed = await call(app.port, '/api/alerts/rules');
    assert.equal(listed.json.rules.length, 2);
    const doc = JSON.parse(readFileSync(join(dir, 'alert-rules.json'), 'utf8'));
    assert.deepEqual(doc.rules.map(rule => rule.type).sort(), ['flow-health', 'h3-convergence']);
    const now = 80_000;
    const first = await call(app.port, '/api/alerts/evaluate', { method: 'POST', body: { cells: [cell()], now } });
    assert.equal(first.json.alerts.length, 1);
    const again = await call(app.port, '/api/alerts/evaluate', { method: 'POST', body: { cells: [cell()], now: now + 1000 } });
    assert.equal(again.json.alerts.length, 0);
    const got = await call(app.port, '/api/alerts');
    assert.equal(got.json.unread, 1);
    const id = got.json.alerts[0].id;
    const acked = await call(app.port, `/api/alerts/${id}/ack`, { method: 'POST', body: {} });
    assert.equal(acked.status, 200);
    assert.equal(acked.json.alert.acked, true);
    const after = await call(app.port, '/api/alerts');
    assert.equal(after.json.unread, 0);
    const missing = await call(app.port, '/api/alerts/missing/ack', { method: 'POST', body: {} });
    assert.equal(missing.status, 404);
    const toggled = await call(app.port, `/api/alerts/rules/${made.json.rule.id}`, { method: 'POST', body: { enabled: false } });
    assert.equal(toggled.json.rule.enabled, false);
    const removed = await call(app.port, `/api/alerts/rules/${health.json.rule.id}`, { method: 'DELETE' });
    assert.equal(removed.status, 200);
    await call(app.port, `/api/alerts/rules/${made.json.rule.id}`, { method: 'DELETE' });
    const left = await call(app.port, '/api/alerts/rules');
    assert.equal(left.json.rules.length, 0);
    assert.equal(app.alerts.running, false);
  } finally { await close(); }
});

test('AL19 state and alert SSE carry the new alert', async () => {
  const started = await startServer({ port: 0, dataDir: tempDir(), log: () => {}, alertProduction: false });
  const { app, close } = started;
  const sse = await openSse(app.port, '/api/alerts/events');
  try {
    await sse.waitFor('event: alerts');
    await call(app.port, '/api/alerts/rules', {
      method: 'POST', body: { name: 'overlap', type: 'h3-convergence', cooldownSeconds: 300 },
    });
    const events = await openSse(app.port, '/api/events');
    try {
      await call(app.port, '/api/alerts/evaluate', { method: 'POST', body: { cells: [cell()], flowName: 'orders', now: 90_000 } });
      const buf = await events.waitFor('event: alert');
      assert.match(buf, /"type":"h3-convergence"/);
      assert.equal(buf.includes(SECRET), false);
      const state = await call(app.port, '/api/state');
      assert.equal(state.json.alerts.unread, 1);
      assert.equal(state.json.alerts.recent[0].externalLabel, 'includes external data');
    } finally { events.close(); }
  } finally {
    sse.close();
    await close();
  }
});

test('AL20 scheduler stays off until a rule exists and stops on close', async () => {
  assert.throws(() => createAlertService({ dataDir: tempDir(), intervalMs: 1000 }), /at least 30000/);
  assert.equal(MIN_ALERT_INTERVAL_MS, 30_000);
  const started = await startServer({ port: 0, dataDir: tempDir(), log: () => {}, alertProduction: false });
  const { app, close } = started;
  try {
    assert.equal(app.alerts.running, false);
    assert.ok(app.alerts.intervalMs >= 30_000);
    const res = await call(app.port, '/api/alerts/rules', {
      method: 'POST', body: { name: 'live', type: 'flow-health', cooldownSeconds: 60 },
    });
    assert.equal(res.status, 200);
    assert.equal(app.alerts.running, true);
  } finally { await close(); }
  assert.equal(app.alerts.running, false);
});

test('AL22 alerts UI renders text without innerHTML', () => {
  const ui = readFileSync(new URL('../explore/client/alerts-ui.js', import.meta.url), 'utf8');
  const advanced = readFileSync(new URL('../public/app.js', import.meta.url), 'utf8');
  assert.equal(ui.includes('innerHTML'), false);
  assert.match(ui, /textContent/);
  assert.match(advanced, /function renderHealthAlerts/);
  assert.match(advanced.slice(advanced.indexOf('function renderHealthAlerts'), advanced.indexOf('function inspect')), /textContent/);
  for (const file of ['../explore/public/index.html', '../explore/public/studio.html']) {
    const html = readFileSync(new URL(file, import.meta.url), 'utf8');
    assert.match(html, /id="alerts-badge"/);
    assert.match(html, /id="alerts-drawer"/);
    assert.match(html, /id="alerts-health-summary"/);
    assert.match(html, /Acknowledge|Create rule/);
  }
  const editor = readFileSync(new URL('../public/advanced.html', import.meta.url), 'utf8');
  assert.match(editor, /id="health-alert-summary"/);
});
