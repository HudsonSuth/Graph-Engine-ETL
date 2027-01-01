import { parseQuery, looksLikeCypher } from './parse.js';
import { executeAst } from './execute.js';
import { clampLimits, estimateQueryCost, makeBudget } from './limits.js';
import { buildAccess, openAccess } from './access.js';
import { QueryError } from './error.js';
import { PATTERN_QUERY_WRONG } from './wrong.js';

export { parseQuery, looksLikeCypher, QueryError, PATTERN_QUERY_WRONG, buildAccess };

export function isCypherRequest(body = {}) {
  if (typeof body.cypher === 'string' && body.cypher.trim()) return true;
  return looksLikeCypher(body.pattern);
}

export async function runPatternQuery(graph, cypher, opts = {}) {
  const src = String(cypher ?? '').trim();
  const limits = clampLimits({ timeoutMs: opts.timeoutMs, maxRows: opts.maxRows ?? opts.limit, maxExpansions: opts.maxExpansions, maxHops: opts.maxHops });
  let ast;
  try { ast = parseQuery(src); }
  catch (e) {
    if (e instanceof QueryError) throw e;
    throw e;
  }
  const access = opts.access || (opts.engine || opts.subject
    ? await buildAccess({ engine: opts.engine, subject: opts.subject, graph, markings: opts.markings ?? graph.markings, action: opts.action || 'query', env: opts.env, allowDataset: opts.allowDataset, datasetRoles: opts.datasetRoles })
    : openAccess());
  const cost = estimateQueryCost(graph, ast);
  const budget = makeBudget(limits, opts.now);
  const t0 = Date.now();
  const ran = executeAst(graph, ast, { params: opts.params || {}, access, budget, limits, cypher: src });
  const warnings = [];
  if (cost.warning) warnings.push(cost.warning);
  if (!ast.limit) warnings.push(`No LIMIT given; capped at ${limits.maxRows} rows.`);
  return {
    cypher: src,
    ...ran,
    warnings,
    cost,
    ms: Date.now() - t0,
    expansions: budget.expansions,
    backend: 'sqlite',
  };
}

export async function runQueryBody(graph, body = {}, opts = {}) {
  const cypher = typeof body.cypher === 'string' && body.cypher.trim() ? body.cypher : body.pattern;
  return runPatternQuery(graph, cypher, {
    params: body.params || {},
    timeoutMs: body.timeoutMs,
    maxRows: body.limit,
    ...opts,
  });
}
