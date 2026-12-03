// Attaches a TBox check to a GraphStore. upsertNode, replaceNode, upsertEdge and replaceEdge
// call it before the row is written. off does nothing. warn records and writes. strict throws
// so the row is not written. enforce is the same mode as strict.
// The SHACL engine is not stored on the gate. util.inspect follows it (assertion diffs and
// logs) and that walk exhausts memory.
import { inspect } from 'node:util';
import { shaclMode, shaclEngine, shaclEngineSync, validateWith, checkEdge, formatReport } from './validate.js';

export class ShaclRejection extends Error {
  constructor(message, violations) {
    super(message);
    this.name = 'ShaclRejection';
    this.code = 'shacl';
    this.violations = violations;
  }
}

export async function attachShacl(graph, opts = {}) {
  const selected = shaclMode(opts.mode);
  const tbox = Object.prototype.hasOwnProperty.call(opts, 'tbox') ? (opts.tbox || null) : 'maritime';
  const gate = new ShaclGate({ mode: selected, log: opts.log, tbox });
  if (tbox && (selected === 'warn' || selected === 'strict' || selected === 'open')) await shaclEngine(tbox);
  graph.validator = info => gate.check(info);
  graph.validation = gate;
  return gate;
}

export class ShaclGate {
  constructor({ mode, log, tbox } = {}) {
    this.mode = shaclMode(mode);
    this.tbox = tbox || null;
    this.log = log || (msg => console.warn(msg));
    this.violations = [];
    this.rejected = 0;
  }
  [inspect.custom]() { return `ShaclGate<${this.mode} tbox=${this.tbox || 'none'} violations=${this.violations.length}>`; }
  reset() { this.violations = []; this.rejected = 0; }
  snapshot() {
    return {
      tbox: this.tbox,
      mode: shaclMode(this.mode),
      rejected: this.rejected,
      violations: this.violations.map(v => ({ ...v })),
    };
  }
  check(info) {
    if (!this.tbox) return { ok: true, violations: [] };
    const mode = shaclMode(this.mode);
    switch (mode) {
      case 'off':
      case 'broken':
        return { ok: true, violations: [] };
      case 'warn':
      case 'strict':
      case 'open':
        return info.kind === 'edge' ? this.#checkEdge(info, mode) : this.#checkNode(info, mode);
      default: {
        const unexpected = mode;
        throw new Error(`Unknown SHACL mode ${unexpected}`);
      }
    }
  }
  #checkNode(info, mode) {
    const compiled = shaclEngineSync(this.tbox);
    if (!compiled) return { ok: true, violations: [] };
    const result = validateWith(compiled.engine, compiled.tbox, info);
    if (result.ok) return result;
    return this.#fail(mode, result.violations, `${info.label} ${info.key}`);
  }
  #checkEdge(info, mode) {
    const compiled = shaclEngineSync(this.tbox);
    if (!compiled) return { ok: true, violations: [] };
    const violations = checkEdge(compiled.tbox, info);
    if (!violations.length) return { ok: true, violations: [] };
    return this.#fail(mode, violations, `${info.type} ${info.id}`);
  }
  #fail(mode, violations, what) {
    this.violations.push(...violations);
    const line = `SHACL ${mode}: ${formatReport(violations)}`;
    try { this.log(line); } catch { /* logging must not hide the violation */ }
    if (mode === 'strict') {
      this.rejected += 1;
      throw new ShaclRejection(`SHACL rejected ${what}: ${formatReport(violations)}`, violations);
    }
    return { ok: false, violations };
  }
}
