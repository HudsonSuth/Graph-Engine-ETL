// Flow health derived from the pipeline's ordinary counters. Checks are opt-in apart from errors (maxErrors defaults
// to zero) and expectation failures (warn). No timer or second scheduler: /api/state evaluates the current snapshot.
import { EXPECT_WRONG } from './expect.js';

const positive = (name, v, errs) => { if (v != null && !(typeof v === 'number' && Number.isFinite(v) && v > 0)) errs.push(`Flow health.${name} must be a positive number of seconds`); };

/** Validate the optional flow-level health object. */
export function healthProblems(health) {
  if (health == null) return [];
  if (typeof health !== 'object' || Array.isArray(health)) return ['Flow health must be an object'];
  const errs = [];
  for (const k of Object.keys(health)) if (!['freshnessSeconds', 'maxErrors', 'maxRunSeconds'].includes(k)) errs.push(`Flow health.${k} is not a supported check`);
  positive('freshnessSeconds', health.freshnessSeconds, errs);
  positive('maxRunSeconds', health.maxRunSeconds, errs);
  if (health.maxErrors != null && !(Number.isInteger(health.maxErrors) && health.maxErrors >= 0)) errs.push('Flow health.maxErrors must be a non-negative integer');
  return errs;
}

const iso = ms => Number.isFinite(ms) ? new Date(ms).toISOString() : null;
const seconds = (a, b) => Math.max(0, (a - b) / 1000);

/** One health snapshot. `now` is injectable so freshness and duration are deterministic in tests. */
export function healthOf({ flow, stats = {}, sourceIds = [], running = false, startedAt = null, endedAt = null, stopReason = null, now = Date.now() }) {
  const base = { running: !!running, startedAt: iso(startedAt), endedAt: iso(endedAt), stopReason: stopReason || null };
  if (EXPECT_WRONG()) return { status: 'ok', ...base, checks: [] }; // DELIBERATELY WRONG: always healthy
  const cfg = flow?.health || {}, checks = [];
  const errors = Object.values(stats).reduce((n, s) => n + (s.errors || 0), 0), maxErrors = cfg.maxErrors ?? 0;
  checks.push({ name: 'errors', status: errors > maxErrors ? 'error' : 'ok', actual: errors, max: maxErrors });

  const hasExpect = (flow?.steps || []).some(s => s.type === 'expect');
  if (hasExpect) {
    const failedRecords = Object.values(stats).reduce((n, s) => n + (s.expect?.failedRecords || 0), 0);
    checks.push({ name: 'expectations', status: failedRecords ? 'warn' : 'ok', failedRecords });
  }
  if (stopReason) checks.push({ name: 'quality gate', status: 'error', detail: stopReason });

  const ref = running || !Number.isFinite(endedAt) ? now : endedAt;
  if (cfg.freshnessSeconds != null) {
    const times = sourceIds.map(id => stats[id]?.lastPollAt || stats[id]?.lastAt).filter(Number.isFinite);
    if (!Number.isFinite(startedAt)) checks.push({ name: 'freshness', status: 'unknown', ageSeconds: null, maxAgeSeconds: cfg.freshnessSeconds });
    else {
      const ageSeconds = seconds(ref, times.length ? Math.max(...times) : startedAt);
      checks.push({ name: 'freshness', status: ageSeconds > cfg.freshnessSeconds ? 'error' : 'ok', ageSeconds, maxAgeSeconds: cfg.freshnessSeconds });
    }
  }
  if (cfg.maxRunSeconds != null) {
    if (!Number.isFinite(startedAt)) checks.push({ name: 'duration', status: 'unknown', seconds: null, maxSeconds: cfg.maxRunSeconds });
    else {
      const elapsed = seconds(ref, startedAt);
      checks.push({ name: 'duration', status: elapsed > cfg.maxRunSeconds ? 'error' : 'ok', seconds: elapsed, maxSeconds: cfg.maxRunSeconds });
    }
  }
  const status = checks.some(c => c.status === 'error') ? 'error'
    : checks.some(c => c.status === 'warn') ? 'warn'
      : !Number.isFinite(startedAt) || checks.some(c => c.status === 'unknown') ? 'unknown' : 'ok';
  return { status, ...base, checks };
}
