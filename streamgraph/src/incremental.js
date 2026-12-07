// Per-source cursors and per-batch checkpoints for a pipeline run.
// A flow with no `incremental` block and no source `cursor` keeps today's full read.
//
// STREAMGRAPH_INCREMENTAL=wrong: DELIBERATELY WRONG (a resume restores rollup state and then
// re-applies the batches that were already committed). test/wrong-etl-gaps.test.js requires
// the resume test to fail.
export const CURSOR_KINDS = Object.freeze(['timestamp', 'etag', 'last-modified', 'fingerprint', 'offset']);
export const INCREMENTAL_WRONG = () => process.env.STREAMGRAPH_INCREMENTAL === 'wrong';

export class RunInterrupted extends Error {
  constructor() {
    super('run stopped after the last committed batch');
    this.name = 'RunInterrupted';
    this.code = 'interrupted';
  }
}

const NDJSON = /\.(ndjson|jsonl)$/i;

/** Cursor kind for a source step. Null when this step is not incremental. */
export function cursorKind(step, flow) {
  const configured = step?.config?.cursor?.kind;
  if (configured) return configured;
  if (!flow?.incremental) return null;
  if (step?.type === 'http') return 'etag';
  if (step?.type === 'file') return NDJSON.test(String(step.config?.path || '')) ? 'offset' : 'fingerprint';
  return null;
}

export function incrementalProblems(flow) {
  const errs = [];
  const inc = flow?.incremental;
  if (inc == null) {
    // still validate an explicit cursor on a source
  } else if (typeof inc !== 'object' || Array.isArray(inc)) {
    errs.push('Flow incremental must be an object');
    return errs;
  } else {
    if (inc.batchSize != null && !(Number.isInteger(inc.batchSize) && inc.batchSize > 0)) errs.push('Flow incremental.batchSize must be a positive integer');
    if (inc.fullRefresh != null && typeof inc.fullRefresh !== 'boolean') errs.push('Flow incremental.fullRefresh must be true or false');
    for (const k of Object.keys(inc)) if (k !== 'batchSize' && k !== 'fullRefresh') errs.push(`Flow incremental.${k} is not a setting`);
  }
  for (const step of flow?.steps || []) {
    const cursor = step?.config?.cursor;
    if (cursor == null) continue;
    const where = `Step ${step.id}`;
    if (typeof cursor !== 'object' || Array.isArray(cursor)) { errs.push(`${where}: cursor must be an object`); continue; }
    if (!CURSOR_KINDS.includes(cursor.kind)) errs.push(`${where}: cursor.kind must be ${CURSOR_KINDS.join(', ')}`);
    if (cursor.kind === 'timestamp' && (typeof cursor.field !== 'string' || !cursor.field)) errs.push(`${where}: a timestamp cursor needs config.cursor.field`);
    if (cursor.field != null && cursor.kind !== 'timestamp' && typeof cursor.field !== 'string') errs.push(`${where}: cursor.field must be a field name`);
  }
  return errs;
}

/** True when `value` is strictly after the stored watermark. A missing watermark keeps every value. */
export function cursorAfter(value, watermark) {
  if (watermark == null || watermark === '') return true;
  if (value == null || value === '') return false;
  const a = String(value).trim();
  const b = String(watermark).trim();
  const aDate = /^\d{4}-\d{2}-\d{2}/.test(a);
  const bDate = /^\d{4}-\d{2}-\d{2}/.test(b);
  if (!aDate && !bDate) {
    const na = Number(a), nb = Number(b);
    if (Number.isFinite(na) && Number.isFinite(nb)) return na > nb;
  }
  return a > b;
}

export function cursorMax(a, b) {
  if (a == null || a === '') return b == null || b === '' ? null : b;
  if (b == null || b === '') return a;
  return cursorAfter(b, a) ? b : a;
}

/** Rollup accumulators are plain objects. The checkpoint stores them so a resume does not add the committed rows again. */
export function exportRollup(state) {
  const out = {};
  if (!(state instanceof Map)) return out;
  for (const [stepId, by] of state) {
    if (!(by instanceof Map)) continue;
    out[stepId] = [...by.entries()];
  }
  return out;
}

export function importRollup(state, saved) {
  if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return;
  for (const [stepId, entries] of Object.entries(saved)) {
    if (!Array.isArray(entries)) continue;
    state.set(stepId, new Map(entries));
  }
}
