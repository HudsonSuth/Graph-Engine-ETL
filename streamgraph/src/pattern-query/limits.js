import { shapeOf, estimateNeighborhood, levelOf } from '../../explore/shared/cost.js';

export const DEFAULTS = {
  timeoutMs: 3000,
  maxRows: 100,
  maxRowsCap: 1000,
  maxExpansions: 200000,
  maxHops: 8,
};

export function clampLimits(opts = {}) {
  const timeoutMs = Math.max(1, Math.min(30000, Number(opts.timeoutMs) || DEFAULTS.timeoutMs));
  const maxRows = Math.max(1, Math.min(DEFAULTS.maxRowsCap, Number(opts.maxRows) || DEFAULTS.maxRows));
  const maxExpansions = opts.maxExpansions != null
    ? Math.max(1, Math.min(2_000_000, Number(opts.maxExpansions) || DEFAULTS.maxExpansions))
    : DEFAULTS.maxExpansions;
  const maxHops = Math.max(1, Math.min(16, Number(opts.maxHops) || DEFAULTS.maxHops));
  return { timeoutMs, maxRows, maxExpansions, maxHops };
}

export function hopsOf(ast) {
  let hops = 0;
  for (const pat of ast.matches || []) {
    for (const step of pat.steps || []) {
      const h = step.rel?.hops;
      hops += h ? (h.max == null ? DEFAULTS.maxHops : h.max) : (step.rel ? 1 : 0);
    }
  }
  return Math.max(1, hops);
}

export function estimateQueryCost(graph, ast) {
  const counts = graph.counts?.() || { nodes: graph.nodes().length, edges: graph.edges().length };
  const shape = shapeOf(counts.nodes, counts.edges);
  const hops = hopsOf(ast);
  const seeds = Math.min(counts.nodes, Math.max(1, Math.round(counts.nodes * 0.2)));
  const est = estimateNeighborhood(shape, { seedDegrees: Array(seeds).fill(shape.meanDegree || 1), hops, maxNodes: counts.nodes });
  return { ...est, hops, level: levelOf(est.estMs), warning: est.level === 'high' || est.estMs >= 2000
    ? `This query may be expensive (about ${Math.round(est.estMs)} ms, ${est.estNodes} nodes). Narrow the MATCH or add LIMIT.`
    : null };
}

export function makeBudget(limits, now = () => Date.now()) {
  const started = now();
  let expansions = 0;
  return {
    started,
    tick() {
      expansions++;
      if (expansions > limits.maxExpansions) {
        const err = new Error(`Query stopped after ${limits.maxExpansions} expansions.`);
        err.code = 'limit';
        err.status = 400;
        throw err;
      }
      if (now() - started > limits.timeoutMs) {
        const err = new Error(`Query timed out after ${limits.timeoutMs} ms.`);
        err.code = 'timeout';
        err.status = 400;
        throw err;
      }
    },
    get expansions() { return expansions; },
    elapsed() { return now() - started; },
  };
}
