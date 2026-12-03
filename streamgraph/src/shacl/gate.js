// Attaches the maritime SHACL check to a GraphStore. upsertNode and replaceNode call it
// before the row is written. off does nothing, warn records and logs, enforce throws.
import { inspect } from 'node:util';
import { shaclMode, shaclEngine, shaclEngineSync, validateWith, formatReport } from './validate.js';

export class ShaclRejection extends Error {
  constructor(message, violations) {
    super(message);
    this.name = 'ShaclRejection';
    this.code = 'shacl';
    this.violations = violations;
  }
}

export async function attachShacl(graph, { mode, log } = {}) {
  const selected = shaclMode(mode);
  const gate = new ShaclGate({ mode: selected, log });
  // Compile now, but do not store the engine on the graph. util.inspect follows it
  // (assertion diffs and logs) and that walk exhausts memory.
  if (selected === 'warn' || selected === 'enforce') await shaclEngine();
  graph.validator = info => gate.check(info);
  graph.validation = gate;
  return gate;
}

export class ShaclGate {
  constructor({ mode, log } = {}) {
    this.mode = shaclMode(mode);
    this.log = log || (msg => console.warn(msg));
    this.violations = [];
    this.rejected = 0;
  }
  [inspect.custom]() { return `ShaclGate<${this.mode} violations=${this.violations.length}>`; }
  reset() { this.violations = []; this.rejected = 0; }
  snapshot() {
    return { mode: this.mode, rejected: this.rejected, violations: this.violations.map(v => ({ ...v })) };
  }
  check(info) {
    const mode = shaclMode(this.mode);
    switch (mode) {
      case 'off':
      case 'broken':
        return { ok: true, violations: [] };
      case 'warn':
      case 'enforce':
        return this.#check(info, mode);
      default: {
        const unexpected = mode;
        throw new Error(`Unknown SHACL mode ${unexpected}`);
      }
    }
  }
  #check(info, mode) {
    const compiled = shaclEngineSync();
    if (!compiled) return { ok: true, violations: [] };
    const result = validateWith(compiled.engine, compiled.tbox, info);
    if (result.ok) return result;
    this.violations.push(...result.violations);
    const line = `SHACL ${mode}: ${formatReport(result.violations)}`;
    try { this.log(line); } catch { /* logging must not hide the violation */ }
    if (mode === 'enforce') {
      this.rejected += 1;
      throw new ShaclRejection(`SHACL rejected ${info.label} ${info.key}: ${formatReport(result.violations)}`, result.violations);
    }
    return result;
  }
}
