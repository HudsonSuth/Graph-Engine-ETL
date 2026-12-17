// Data expectations for ordinary ETL flows. Inspired by the public Foundry documentation's idea of named checks that
// can warn or stop a build; this is an independent implementation over the existing JSONata expression sandbox.
// A check is true when its expression returns a truthy value. False, null and undefined are failures. An expression
// that throws is a step error, not a data-quality warning, and the existing router drops that record (fail closed).
import { evaluate, checkSyntax } from './expr.js';

export const EXPECT_ACTIONS = Object.freeze(['warn', 'drop', 'stop']);
export const EXPECT_WRONG = () => process.env.SG_EXPECT_IMPL === 'wrong';
const rank = { warn: 0, drop: 1, stop: 2 };
const bindings = ev => ({ op: ev.op, topic: ev.topic });

export const newExpectStats = () => ({ passedRecords: 0, failedRecords: 0, failedChecks: 0, checks: {}, actions: { warn: 0, drop: 0, stop: 0 }, last: [] });

/** Configuration problems reported by validateFlow. Missing `checks` is handled by REQUIRED. */
export function expectProblems(cfg = {}) {
  const errs = [];
  if (cfg.onFail != null && !EXPECT_ACTIONS.includes(cfg.onFail)) errs.push(`config.onFail must be ${EXPECT_ACTIONS.join('|')}`);
  const checks = cfg.checks;
  if (checks == null) return errs;
  if (!Array.isArray(checks)) return [...errs, 'config.checks must be an array'];
  if (!checks.length) errs.push('config.checks must contain at least one check');
  const names = new Set();
  checks.forEach((c, i) => {
    const at = `config.checks[${i}]`;
    if (!c || typeof c !== 'object' || Array.isArray(c)) { errs.push(`${at} must be an object`); return; }
    if (typeof c.name !== 'string' || !c.name.trim()) errs.push(`${at}.name must be a non-empty string`);
    else if (names.has(c.name)) errs.push(`${at}.name duplicates "${c.name}"`);
    else names.add(c.name);
    if (typeof c.expr !== 'string' || !c.expr.trim()) errs.push(`${at}.expr must be a non-empty JSONata expression`);
    else { const e = checkSyntax(c.expr); if (e) errs.push(`${at}.expr: ${e}`); }
    if (c.onFail != null && !EXPECT_ACTIONS.includes(c.onFail)) errs.push(`${at}.onFail must be ${EXPECT_ACTIONS.join('|')}`);
  });
  return errs;
}

/** Apply every check, then use the strongest failed action: stop > drop > warn. */
export async function applyExpect(cfg, ev, rt) {
  if (EXPECT_WRONG()) return ev; // DELIBERATELY WRONG: every record passes and no failure stats are written
  const stats = rt?.stats;
  const ex = stats?.expect;
  const failures = [];
  for (const [i, c] of (cfg.checks || []).entries()) {
    const name = c.name || `check ${i + 1}`;
    let ok;
    try { ok = !!(await evaluate(c.expr, ev.data, bindings(ev))); }
    catch (e) { throw new Error(`expect ${name}: ${e.message}`); }
    if (!ok) failures.push({ check: name, action: c.onFail || cfg.onFail || 'drop' });
  }
  if (!failures.length) { if (ex) ex.passedRecords++; return ev; }
  if (ex) {
    ex.failedRecords++;
    ex.failedChecks += failures.length;
    const at = Date.now();
    for (const f of failures) {
      ex.checks[f.check] = (ex.checks[f.check] || 0) + 1;
      ex.actions[f.action]++;
      ex.last.push({ ...f, at }); // check names and actions only: never copy record values into the failure log
    }
    ex.last = ex.last.slice(-10);
  }
  const action = failures.reduce((a, f) => rank[f.action] > rank[a] ? f.action : a, 'warn');
  if (action === 'stop') rt?.stop?.(`expect ${rt.stepId}: ${failures[0].check}`);
  return action === 'warn' ? ev : null;
}
