// Reject a Neo4j (or Memgraph) batch before the driver opens when strict mode finds a violation.
// Warn keeps the same report and lets the write proceed. No TBox means no check.
import { ShaclRejection } from './gate.js';
import { resolveTbox } from './tbox.js';
import { shaclMode, shaclEngine, validateWith, checkEdge, slimViolation } from './validate.js';

let latest = null;
export function latestBatchReport() { return latest; }
export function clearBatchReport() { latest = null; }

export async function auditBatch(batch, tboxId, { honorSwitch = true } = {}) {
  const { tbox, engine } = await shaclEngine(tboxId);
  const violations = [];
  for (const n of batch.nodes || []) {
    const id = `${n.label}:${n.key}`;
    const result = validateWith(engine, tbox, { id, label: n.label, key: String(n.key), props: n.props || {} }, { honorSwitch });
    if (!result.ok) violations.push(...result.violations);
  }
  for (const e of batch.edges || []) {
    const id = `${e.from.label}:${e.from.key}-[${e.type}]->${e.to.label}:${e.to.key}`;
    violations.push(...checkEdge(tbox, {
      id, type: e.type, fromLabel: e.from?.label, toLabel: e.to?.label, props: e.props || {},
    }, { honorSwitch }));
  }
  return violations;
}

/**
 * Call this before any Bolt session. Throws ShaclRejection in strict mode.
 * The violation list is { id, shape, message } for each node or edge.
 */
export async function guardNeo4jBatch(batch, cfg = {}) {
  const option = Object.prototype.hasOwnProperty.call(cfg, 'tbox') ? cfg.tbox : batch?.tbox;
  const id = resolveTbox({ option, flowName: '' });
  if (!id) return { ok: true, violations: [] };
  const mode = shaclMode(cfg.shacl);
  if (mode === 'off' || mode === 'broken') return { ok: true, violations: [] };
  const found = await auditBatch(batch, id);
  const violations = found.map(slimViolation);
  latest = { tbox: id, mode, count: violations.length, violations };
  if (violations.length && mode === 'strict') {
    const noun = violations.length === 1 ? 'violation' : 'violations';
    throw new ShaclRejection(`SHACL rejected Neo4j batch (${violations.length} ${noun})`, violations);
  }
  return { ok: violations.length === 0, violations };
}
