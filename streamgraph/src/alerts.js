// Alert rules for H3 convergence (map overlap) and flow health (expect stops, staleness, error limits).
// Rules live in data/alert-rules.json. History is append-only metadata in data/alert-history.jsonl:
// rule name, type, severity, cell or flow check, and timestamp. Record payloads are never stored.
// The scheduler is off until a rule exists or alerts are explicitly enabled. Its interval is at least 30s.
// SG_ALERTS_IMPL=wrong is the deliberately wrong build proved by test/wrong-alerts.test.js: cooldown is
// ignored, private webhook URLs are allowed, health transitions do not fire, and record values are copied
// into history and webhook bodies.
import { randomUUID } from 'node:crypto';
import { lookup } from 'node:dns/promises';
import { appendFileSync, existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { dirname, join } from 'node:path';
import { cellToLatLng, isValidCell } from 'h3-js';
import { addressKind } from './geo-join.js';

export const ALERTS_WRONG = () => process.env.SG_ALERTS_IMPL === 'wrong';
export const MIN_ALERT_INTERVAL_MS = 30_000;
export const DEFAULT_COOLDOWN_SECONDS = 300;
export const DEFAULT_MIN_DISTINCT = 3;
export const EXTERNAL_DATA_LABEL = 'includes external data';
export const UNTRUSTED_LABEL = 'UNTRUSTED';
export const RULE_TYPES = Object.freeze(['h3-convergence', 'flow-health']);
export const HEALTH_CONDITIONS = Object.freeze([
  'degraded', 'error', 'stopped', 'expect-stop', 'staleness', 'maxRunSeconds', 'maxErrors',
]);
const SEVERITY_RANK = { high: 1, critical: 2 };
const PUBLIC_FIELDS = [
  'id', 'ruleId', 'ruleName', 'type', 'severity', 'timestamp',
  'cell', 'lat', 'lon', 'distinctTypes', 'layers',
  'includesExternalData', 'externalLabel', 'trust',
  'flowName', 'check', 'condition', 'transition', 'detail',
  'acked', 'ackedAt',
];

const ruleId = () => `rule_${randomUUID()}`;
const alertId = () => `alrt_${randomUUID()}`;

export function alertPaths(dataDir) {
  return {
    rulesFile: join(dataDir, 'alert-rules.json'),
    historyFile: join(dataDir, 'alert-history.jsonl'),
  };
}

function emptyDoc() {
  return { version: 1, enabled: false, rules: [], cooldowns: {} };
}

function readDoc(file) {
  if (!file || !existsSync(file)) return emptyDoc();
  try {
    const doc = JSON.parse(readFileSync(file, 'utf8'));
    return {
      version: 1,
      enabled: doc?.enabled === true,
      rules: Array.isArray(doc?.rules) ? doc.rules.filter(r => r && typeof r.id === 'string') : [],
      cooldowns: doc?.cooldowns && typeof doc.cooldowns === 'object' && !Array.isArray(doc.cooldowns) ? doc.cooldowns : {},
    };
  } catch {
    return emptyDoc();
  }
}

function writeDoc(file, doc) {
  if (!file) return;
  mkdirSync(dirname(file), { recursive: true });
  const body = JSON.stringify({ version: 1, enabled: doc.enabled === true, rules: doc.rules, cooldowns: doc.cooldowns || {} });
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, body);
  try { renameSync(tmp, file); }
  catch { writeFileSync(file, body); }
}

function appendHistory(file, row) {
  if (!file) return;
  mkdirSync(dirname(file), { recursive: true });
  appendFileSync(file, `${JSON.stringify(row)}\n`);
}

export function publicAlert(alert) {
  const out = {};
  if (!alert || typeof alert !== 'object') return out;
  for (const key of PUBLIC_FIELDS) {
    if (alert[key] !== undefined && alert[key] !== null) out[key] = alert[key];
  }
  if (Array.isArray(out.layers)) out.layers = out.layers.filter(x => typeof x === 'string').slice(0, 32);
  if (typeof out.detail === 'string') out.detail = out.detail.slice(0, 180);
  else delete out.detail;
  if (ALERTS_WRONG() && alert.record !== undefined) out.record = alert.record;
  return out;
}

export function webhookBody(alert) {
  const src = publicAlert(alert);
  const body = {
    ruleName: src.ruleName || null,
    type: src.type || null,
    severity: src.severity || null,
    timestamp: src.timestamp || null,
  };
  if (src.type === 'h3-convergence') {
    body.cell = src.cell || null;
    if (src.lat != null) body.lat = src.lat;
    if (src.lon != null) body.lon = src.lon;
  } else {
    body.flowName = src.flowName || null;
    body.check = src.check || null;
  }
  if (ALERTS_WRONG() && alert?.record !== undefined) body.record = alert.record;
  return body;
}

function httpError(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

function isProduction(opts) {
  if (opts.production != null) return opts.production === true;
  return process.env.NODE_ENV === 'production' || process.env.SG_ALERTS_PRODUCTION === '1';
}

function allowlistOf(opts) {
  if (Array.isArray(opts.allowlist)) return opts.allowlist.filter(x => typeof x === 'string' && x.trim()).map(x => x.trim());
  return String(process.env.SG_ALERT_WEBHOOK_ALLOW || '').split(',').map(s => s.trim()).filter(Boolean);
}

function hostAllowed(hostname, port, allowlist) {
  const host = String(hostname).toLowerCase().replace(/\.$/, '');
  const portText = port ? String(port) : '';
  return allowlist.some(entry => {
    const raw = entry.trim();
    let name = raw;
    let entryPort = '';
    if (raw.includes('://')) {
      try {
        const url = new URL(raw);
        name = url.hostname;
        entryPort = url.port;
      } catch { return false; }
    } else if (raw.startsWith('[')) {
      const end = raw.indexOf(']');
      if (end === -1) return false;
      name = raw.slice(1, end);
      entryPort = raw.slice(end + 1).replace(/^:/, '');
    } else {
      const idx = raw.lastIndexOf(':');
      if (idx > -1 && raw.indexOf(':') === idx) {
        name = raw.slice(0, idx);
        entryPort = raw.slice(idx + 1);
      }
    }
    if (name.toLowerCase().replace(/\.$/, '') !== host) return false;
    return !entryPort || entryPort === portText;
  });
}

function isLocalhostName(host) {
  const name = String(host).toLowerCase().replace(/\.$/, '');
  return name === 'localhost' || name.endsWith('.localhost');
}

function normalizeIp(ip) {
  const bare = String(ip).replace(/^\[|\]$/g, '').toLowerCase();
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(bare);
  return mapped ? mapped[1] : bare;
}

function blocked(kind, url, via) {
  const why = via ? `${via}, ${kind}` : `${kind} address`;
  return `webhook URL ${url.origin} is blocked (${why})`;
}

/** Why a webhook URL must not be called, or null when it is allowed. Wrong build: always null. */
export async function webhookProblem(raw, opts = {}) {
  if (ALERTS_WRONG()) return null;
  if (typeof raw !== 'string' || !raw.trim()) return 'webhook URL must be a string';
  let url;
  try { url = new URL(raw); }
  catch { return 'webhook URL is not absolute'; }
  if (url.username || url.password) return 'webhook URL must not include credentials';
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return `webhook URL scheme "${url.protocol.replace(/:$/, '')}" is not allowed`;
  if (isProduction(opts) && url.protocol !== 'https:') return 'webhook URLs must use https in production';
  const allow = allowlistOf(opts);
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (hostAllowed(host, url.port, allow)) return null;
  if (isLocalhostName(host)) return blocked('loopback', url, 'localhost');
  const literal = normalizeIp(host);
  const literalKind = addressKind(literal);
  if (literalKind) return blocked(literalKind, url);
  if (isIP(literal)) return null;
  let addrs;
  try { addrs = await lookup(host, { all: true, verbatim: true }); }
  catch (e) { return `webhook host "${host}" could not be resolved (${e.code || e.message})`; }
  if (!addrs?.length) return `webhook host "${host}" did not resolve`;
  for (const addr of addrs) {
    const kind = addressKind(normalizeIp(addr.address));
    if (kind) return blocked(kind, url, `${host} resolves to ${addr.address}`);
  }
  return null;
}

function clampTimeout(value) {
  const n = value == null ? 5000 : Number(value);
  if (!Number.isFinite(n) || n <= 0) return 5000;
  return Math.min(15000, Math.max(1000, n));
}

/** POST alert metadata. Redirects are refused. Timeout defaults to 5s. */
export async function deliverWebhook(raw, alert, opts = {}) {
  const problem = await webhookProblem(raw, opts);
  if (problem) throw httpError(problem);
  const timeoutMs = clampTimeout(opts.timeoutMs);
  let res;
  try {
    res = await fetch(raw, {
      method: 'POST',
      redirect: 'manual',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(webhookBody(alert)),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (e) {
    if (e?.name === 'TimeoutError' || e?.name === 'AbortError') throw httpError(`webhook timed out after ${timeoutMs}ms`);
    throw httpError(`webhook request failed: ${e.message}`);
  }
  if (res.status >= 300 && res.status < 400) {
    await res.body?.cancel?.().catch(() => {});
    throw httpError('webhook redirects are refused');
  }
  if (!res.ok) {
    await res.body?.cancel?.().catch(() => {});
    throw httpError(`webhook HTTP ${res.status}`);
  }
  await res.body?.cancel?.().catch(() => {});
  return { delivered: true };
}

function bboxProblem(bbox) {
  if (bbox == null) return null;
  if (!Array.isArray(bbox) || bbox.length !== 4 || bbox.some(n => typeof n !== 'number' || !Number.isFinite(n))) return 'bbox must be [west, south, east, north]';
  const [west, south, east, north] = bbox;
  if (south > north || south < -90 || north > 90 || west < -180 || east > 180 || west > 180 || east < -180) return 'bbox is out of range';
  return null;
}

function positiveInt(name, value, { min = 1, allowNull = false } = {}) {
  if (value == null && allowNull) return null;
  if (typeof value !== 'number' || !Number.isFinite(value) || !Number.isInteger(value) || value < min) return `${name} must be an integer >= ${min}`;
  return null;
}

export function ruleProblems(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return ['rule must be an object'];
  const errs = [];
  if (typeof input.name !== 'string' || !input.name.trim() || input.name.trim().length > 80) errs.push('rule needs a name of 1 to 80 characters');
  if (!RULE_TYPES.includes(input.type)) errs.push('type must be h3-convergence or flow-health');
  const cool = positiveInt('cooldownSeconds', input.cooldownSeconds, { allowNull: true });
  if (cool) errs.push(cool);
  if (input.webhookUrl != null && input.webhookUrl !== '' && typeof input.webhookUrl !== 'string') errs.push('webhookUrl must be a string');
  if (input.type === 'h3-convergence') {
    if (input.minSeverity != null && input.minSeverity !== 'high' && input.minSeverity !== 'critical') errs.push('minSeverity must be high or critical');
    const types = positiveInt('minDistinctTypes', input.minDistinctTypes, { allowNull: true });
    if (types) errs.push(types);
    if (input.layers != null && (!Array.isArray(input.layers) || input.layers.some(x => typeof x !== 'string' || !x))) errs.push('layers must be a list of layer ids');
    const box = bboxProblem(input.bbox);
    if (box) errs.push(box);
  }
  if (input.type === 'flow-health') {
    if (input.on != null && (!Array.isArray(input.on) || input.on.some(x => !HEALTH_CONDITIONS.includes(x)))) errs.push(`on must be a list of: ${HEALTH_CONDITIONS.join(', ')}`);
    if (input.flowName != null && (typeof input.flowName !== 'string' || input.flowName.length > 80)) errs.push('flowName must be a string');
  }
  return errs;
}

function normalizeRule(input, id) {
  const base = {
    id,
    name: input.name.trim(),
    type: input.type,
    enabled: input.enabled !== false,
    cooldownSeconds: input.cooldownSeconds == null ? DEFAULT_COOLDOWN_SECONDS : input.cooldownSeconds,
    webhookUrl: typeof input.webhookUrl === 'string' && input.webhookUrl.trim() ? input.webhookUrl.trim() : null,
  };
  switch (input.type) {
    case 'h3-convergence':
      return {
        ...base,
        minSeverity: input.minSeverity === 'critical' ? 'critical' : 'high',
        minDistinctTypes: input.minDistinctTypes == null ? DEFAULT_MIN_DISTINCT : input.minDistinctTypes,
        layers: Array.isArray(input.layers) ? input.layers.slice(0, 32) : [],
        bbox: input.bbox == null ? null : input.bbox.slice(0, 4),
      };
    case 'flow-health':
      return {
        ...base,
        on: Array.isArray(input.on) && input.on.length ? input.on.slice() : HEALTH_CONDITIONS.slice(),
        flowName: typeof input.flowName === 'string' && input.flowName.trim() ? input.flowName.trim() : null,
      };
    default: {
      const unknown = input.type;
      throw httpError(`unknown alert rule type ${unknown}`);
    }
  }
}

export function publicRule(rule) {
  if (!rule) return null;
  const { id, name, type, enabled, cooldownSeconds, webhookUrl } = rule;
  const out = { id, name, type, enabled: enabled !== false, cooldownSeconds, webhookUrl: webhookUrl || null };
  if (type === 'h3-convergence') {
    out.minSeverity = rule.minSeverity;
    out.minDistinctTypes = rule.minDistinctTypes;
    out.layers = rule.layers || [];
    out.bbox = rule.bbox || null;
  } else if (type === 'flow-health') {
    out.on = rule.on || HEALTH_CONDITIONS.slice();
    out.flowName = rule.flowName || null;
  }
  return out;
}

function locate(cell) {
  const lat = Number(cell.lat);
  const lon = Number(cell.lon);
  if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
  if (typeof cell.cell === 'string' && isValidCell(cell.cell)) {
    try {
      const [clat, clon] = cellToLatLng(cell.cell);
      return { lat: clat, lon: clon };
    } catch { /* not a usable cell */ }
  }
  return { lat: null, lon: null };
}

function inBbox(lat, lon, bbox) {
  if (!bbox) return true;
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
  const [west, south, east, north] = bbox;
  if (lat < south || lat > north) return false;
  if (west <= east) return lon >= west && lon <= east;
  return lon >= west || lon <= east;
}

function meetsSeverity(actual, min) {
  return (SEVERITY_RANK[actual] || 0) >= (SEVERITY_RANK[min] || 1);
}

function severityFromCount(distinctTypes) {
  if (distinctTypes >= 4) return 'critical';
  if (distinctTypes >= 3) return 'high';
  return null;
}

function prepareCell(cell, rule) {
  if (!cell || typeof cell !== 'object' || typeof cell.cell !== 'string' || !cell.cell) return null;
  const point = locate(cell);
  let layers = Array.isArray(cell.layers) ? cell.layers.filter(x => typeof x === 'string') : null;
  let distinctTypes = Number(cell.distinctTypes);
  let severity = cell.severity === 'critical' || cell.severity === 'high' ? cell.severity
    : cell.priority === 'critical' || cell.priority === 'high' ? cell.priority : null;
  if (rule.layers?.length) {
    if (!layers) return null;
    layers = layers.filter(id => rule.layers.includes(id));
    distinctTypes = layers.length;
    severity = severityFromCount(distinctTypes);
  } else if (!Number.isFinite(distinctTypes)) {
    distinctTypes = layers ? layers.length : 0;
    if (!severity) severity = severityFromCount(distinctTypes);
  }
  if (!severity) severity = severityFromCount(distinctTypes);
  const minTypes = rule.minDistinctTypes == null ? DEFAULT_MIN_DISTINCT : rule.minDistinctTypes;
  if (!(distinctTypes >= minTypes)) return null;
  if (!meetsSeverity(severity, rule.minSeverity || 'high')) return null;
  if (!inBbox(point.lat, point.lon, rule.bbox)) return null;
  const external = cell.includesExternalData === true || (layers || []).some(id => id.startsWith('osint.'));
  return {
    cell: cell.cell,
    lat: point.lat,
    lon: point.lon,
    distinctTypes,
    layers: layers || [],
    severity,
    includesExternalData: external,
    leak: ALERTS_WRONG() ? (cell.record ?? cell.records ?? cell.payload ?? cell.data) : undefined,
  };
}

function healthSignals(health) {
  if (ALERTS_WRONG()) return [];
  if (!health || typeof health !== 'object') return [];
  const checks = Array.isArray(health.checks) ? health.checks : [];
  const byName = new Map(checks.filter(c => c && typeof c.name === 'string').map(c => [c.name, c]));
  const detailOf = c => (typeof c?.detail === 'string' ? c.detail.slice(0, 180) : null);
  const out = [];
  const push = signal => {
    if (out.some(s => s.condition === signal.condition && s.check === signal.check)) return;
    out.push(signal);
  };
  const expectations = byName.get('expectations');
  if (health.status === 'degraded' || health.status === 'warn' || expectations?.status === 'warn') {
    push({ condition: 'degraded', transition: 'degraded', check: 'expectations', severity: 'high', detail: 'expectation failures' });
  }
  if (health.status === 'error') {
    push({ condition: 'error', transition: 'error', check: 'health', severity: 'critical', detail: 'flow health error' });
  }
  const gate = byName.get('quality gate');
  if (health.status === 'stopped' || (typeof health.stopReason === 'string' && health.stopReason)) {
    push({ condition: 'stopped', transition: 'stopped', check: 'quality gate', severity: 'critical', detail: typeof health.stopReason === 'string' ? health.stopReason.slice(0, 180) : 'stopped' });
  }
  if (gate?.status === 'error') {
    push({ condition: 'expect-stop', transition: 'stopped', check: 'quality gate', severity: 'critical', detail: detailOf(gate) || (typeof health.stopReason === 'string' ? health.stopReason.slice(0, 180) : 'quality gate stop') });
  }
  const freshness = byName.get('freshness');
  if (freshness?.status === 'error') push({ condition: 'staleness', transition: 'error', check: 'freshness', severity: 'critical', detail: 'freshnessSeconds breached' });
  const duration = byName.get('duration');
  if (duration?.status === 'error') push({ condition: 'maxRunSeconds', transition: 'error', check: 'duration', severity: 'critical', detail: 'maxRunSeconds exceeded' });
  const errors = byName.get('errors');
  if (errors?.status === 'error') push({ condition: 'maxErrors', transition: 'error', check: 'errors', severity: 'critical', detail: 'maxErrors exceeded' });
  return out;
}

function cooling(cooldowns, key, now, seconds) {
  if (ALERTS_WRONG()) return false;
  const last = Number(cooldowns[key]);
  return Number.isFinite(last) && now - last < seconds * 1000;
}

/**
 * Evaluate rules against one snapshot. `cells` are convergence flags (metadata). `health` is a PR #42
 * health report. `cooldowns` maps `ruleId|dedupe` to the last fire time in ms. Record fields on the
 * snapshot are ignored except by the wrong build, which attaches them as `record`.
 */
export function evaluateSnapshot({ rules = [], cells = [], health = null, flowName = null, now = Date.now(), cooldowns = {} } = {}) {
  const next = { ...cooldowns };
  const alerts = [];
  const list = Array.isArray(cells) ? cells : [];
  for (const rule of rules) {
    if (!rule || rule.enabled === false) continue;
    const seconds = rule.cooldownSeconds == null ? DEFAULT_COOLDOWN_SECONDS : rule.cooldownSeconds;
    switch (rule.type) {
      case 'h3-convergence': {
        for (const raw of list) {
          const cell = prepareCell(raw, rule);
          if (!cell) continue;
          const key = `${rule.id}|cell|${cell.cell}`;
          if (cooling(next, key, now, seconds)) continue;
          next[key] = now;
          const alert = {
            id: alertId(),
            ruleId: rule.id,
            ruleName: rule.name,
            type: 'h3-convergence',
            severity: cell.severity,
            timestamp: new Date(now).toISOString(),
            cell: cell.cell,
            lat: cell.lat,
            lon: cell.lon,
            distinctTypes: cell.distinctTypes,
            layers: cell.layers,
            includesExternalData: cell.includesExternalData,
            externalLabel: cell.includesExternalData ? EXTERNAL_DATA_LABEL : null,
            trust: cell.includesExternalData ? UNTRUSTED_LABEL : null,
          };
          if (cell.leak !== undefined) alert.record = cell.leak;
          alerts.push(alert);
        }
        break;
      }
      case 'flow-health': {
        if (rule.flowName && rule.flowName !== flowName) break;
        const wanted = new Set(rule.on?.length ? rule.on : HEALTH_CONDITIONS);
        const leak = ALERTS_WRONG() ? (health?.record ?? health?.records ?? health?.payload ?? health?.data) : undefined;
        for (const signal of healthSignals(health)) {
          if (!wanted.has(signal.condition)) continue;
          const key = `${rule.id}|health|${flowName || ''}|${signal.condition}|${signal.check}`;
          if (cooling(next, key, now, seconds)) continue;
          next[key] = now;
          const alert = {
            id: alertId(),
            ruleId: rule.id,
            ruleName: rule.name,
            type: 'flow-health',
            severity: signal.severity,
            timestamp: new Date(now).toISOString(),
            flowName: flowName || null,
            check: signal.check,
            condition: signal.condition,
            transition: signal.transition,
            detail: signal.detail,
          };
          if (leak !== undefined) alert.record = leak;
          alerts.push(alert);
        }
        break;
      }
      default: {
        const unknown = rule.type;
        void unknown;
        break;
      }
    }
  }
  return { alerts, cooldowns: next };
}

function loadRecent(file) {
  if (!file || !existsSync(file)) return [];
  const byId = new Map();
  const lines = readFileSync(file, 'utf8').split('\n');
  for (const line of lines) {
    if (!line.trim()) continue;
    let row;
    try { row = JSON.parse(line); }
    catch { continue; }
    if (row?.op === 'ack' && typeof row.id === 'string') {
      const prev = byId.get(row.id);
      if (prev) { prev.acked = true; prev.ackedAt = row.at || null; }
      continue;
    }
    if (typeof row?.id === 'string') byId.set(row.id, publicAlert({ ...row, acked: row.acked === true }));
  }
  return [...byId.values()].slice(-200);
}

function leakOf(snapshot, alert) {
  if (!ALERTS_WRONG()) return undefined;
  if (alert?.record !== undefined) return alert.record;
  if (alert?.type === 'h3-convergence') {
    const cell = (snapshot?.cells || []).find(c => c && c.cell === alert.cell);
    return cell?.record ?? cell?.records ?? cell?.payload ?? cell?.data;
  }
  const health = snapshot?.health;
  return snapshot?.record ?? snapshot?.records ?? health?.record ?? health?.records ?? health?.payload;
}

export function createAlertService({
  dataDir,
  intervalMs = MIN_ALERT_INTERVAL_MS,
  getSnapshot,
  onAlert,
  allowlist,
  production,
  enabled = false,
} = {}) {
  if (!dataDir) throw httpError('alert service needs a dataDir');
  if (!Number.isFinite(intervalMs) || intervalMs < MIN_ALERT_INTERVAL_MS) {
    throw httpError(`alert scheduler interval must be at least ${MIN_ALERT_INTERVAL_MS}ms`);
  }
  const { rulesFile, historyFile } = alertPaths(dataDir);
  let doc = readDoc(rulesFile);
  if (enabled === true) doc.enabled = true;
  let recent = loadRecent(historyFile);
  let cells = [];
  let timer = null;
  const webhookOpts = () => ({ allowlist, production });

  function shouldRun() {
    return doc.enabled === true || doc.rules.some(r => r.enabled !== false);
  }
  function persist() { writeDoc(rulesFile, doc); }
  function running() { return timer != null; }
  function start() {
    if (timer || !shouldRun()) return;
    timer = setInterval(() => { tick().catch(() => {}); }, intervalMs);
    timer.unref?.();
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function sync() {
    if (shouldRun()) start();
    else stop();
  }
  function remember(alert) {
    const stored = publicAlert(alert);
    if (recent.some(a => a.id === stored.id)) return stored;
    appendHistory(historyFile, stored);
    recent.push(stored);
    if (recent.length > 200) recent = recent.slice(-200);
    return stored;
  }
  async function evaluate(snapshot = {}) {
    const now = Number.isFinite(snapshot.now) ? snapshot.now : Date.now();
    const result = evaluateSnapshot({
      rules: doc.rules,
      cells: snapshot.cells ?? cells,
      health: snapshot.health ?? null,
      flowName: snapshot.flowName ?? null,
      now,
      cooldowns: doc.cooldowns,
    });
    doc.cooldowns = result.cooldowns;
    persist();
    const stored = [];
    for (const alert of result.alerts) {
      const leak = leakOf(snapshot, alert);
      if (leak !== undefined) alert.record = leak;
      const rule = doc.rules.find(r => r.id === alert.ruleId);
      const body = publicAlert(alert);
      if (rule?.webhookUrl) {
        try { await deliverWebhook(rule.webhookUrl, alert, { ...webhookOpts(), timeoutMs: snapshot.timeoutMs }); }
        catch (e) { body.webhookError = String(e.message || e).slice(0, 200); }
      }
      const saved = remember(ALERTS_WRONG() && alert.record !== undefined ? { ...body, record: alert.record } : body);
      stored.push(saved);
      try { onAlert?.(saved); }
      catch { /* a listener must not break the tick */ }
    }
    return stored;
  }
  async function tick(now = Date.now()) {
    let snapshot = {};
    try { snapshot = (await getSnapshot?.()) || {}; }
    catch { snapshot = {}; }
    return evaluate({ ...snapshot, cells: snapshot.cells ?? cells, now });
  }
  async function createRule(input) {
    const errs = ruleProblems(input);
    if (errs.length) throw httpError(errs.join('; '));
    if (input.webhookUrl) {
      const problem = await webhookProblem(input.webhookUrl, webhookOpts());
      if (problem) throw httpError(problem);
    }
    const rule = normalizeRule(input, ruleId());
    doc.rules.push(rule);
    persist();
    sync();
    return publicRule(rule);
  }
  async function updateRule(id, patch) {
    const rule = doc.rules.find(r => r.id === id);
    if (!rule) return null;
    const next = { ...rule, ...patch, id: rule.id, type: rule.type };
    if (patch.layers === undefined) next.layers = rule.layers;
    if (patch.bbox === undefined) next.bbox = rule.bbox;
    if (patch.on === undefined) next.on = rule.on;
    const errs = ruleProblems(next);
    if (errs.length) throw httpError(errs.join('; '));
    if (patch.webhookUrl) {
      const problem = await webhookProblem(patch.webhookUrl, webhookOpts());
      if (problem) throw httpError(problem);
    }
    const normalized = normalizeRule(next, rule.id);
    Object.assign(rule, normalized);
    persist();
    sync();
    return publicRule(rule);
  }
  function deleteRule(id) {
    const before = doc.rules.length;
    doc.rules = doc.rules.filter(r => r.id !== id);
    if (doc.rules.length === before) return false;
    for (const key of Object.keys(doc.cooldowns)) if (key.startsWith(`${id}|`)) delete doc.cooldowns[key];
    persist();
    sync();
    return true;
  }
  function acknowledge(id) {
    const alert = recent.find(a => a.id === id);
    if (!alert) return null;
    alert.acked = true;
    alert.ackedAt = new Date().toISOString();
    appendHistory(historyFile, { op: 'ack', id, at: alert.ackedAt });
    return publicAlert(alert);
  }
  function summary() {
    const unread = recent.filter(a => !a.acked).length;
    return { unread, recent: recent.slice(-20).map(a => publicAlert(a)) };
  }

  sync();
  return {
    intervalMs,
    get running() { return running(); },
    start,
    stop,
    tick,
    evaluate,
    ingest(next) {
      cells = (Array.isArray(next) ? next : []).map(cell => ({
        cell: cell?.cell,
        lat: cell?.lat,
        lon: cell?.lon,
        distinctTypes: cell?.distinctTypes,
        severity: cell?.severity || cell?.priority,
        layers: Array.isArray(cell?.layers) ? cell.layers.filter(x => typeof x === 'string') : cell?.layerIds,
        includesExternalData: cell?.includesExternalData === true,
        externalLabel: cell?.externalLabel,
        trust: cell?.trust,
      })).filter(cell => typeof cell.cell === 'string');
      return cells;
    },
    createRule,
    updateRule,
    deleteRule,
    acknowledge,
    currentCells: () => cells.map(cell => ({ ...cell })),
    list: () => ({ alerts: recent.map(a => publicAlert(a)), unread: recent.filter(a => !a.acked).length }),
    listRules: () => doc.rules.map(publicRule),
    summary,
    status: () => ({ running: running(), intervalMs, enabled: doc.enabled === true, rules: doc.rules.length }),
    setEnabled(on) {
      doc.enabled = !!on;
      persist();
      sync();
      return statusOf();
    },
    paths: { rulesFile, historyFile },
  };

  function statusOf() {
    return { running: running(), intervalMs, enabled: doc.enabled === true, rules: doc.rules.length };
  }
}
