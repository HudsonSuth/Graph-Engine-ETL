// Compile a validated Ask plan onto the engine that exists on main:
// the pattern-query builder, Analyze analytics, and path finding.
// Kùzu Cypher is emitted only when that mirror is enabled.
//
// TODO(PR #133): once the richer Cypher subset merges, compilePlan(..., { dialect: 'cypher-subset' })
// should emit MATCH/WHERE with OR, ranges, and variable-length paths. This branch must not import
// that PR's code. compileCypherSubset() is the adapter hook.

const QUERY_OP = {
  eq: '=', neq: '<>', contains: 'CONTAINS', starts_with: 'STARTS WITH',
  gt: '>', gte: '>=', lt: '<', lte: '<=', exists: 'IS NOT NULL',
};

const ident = s => (/^[A-Za-z_]\w*$/.test(s) ? s : `\`${String(s).replace(/`/g, '``')}\``);
const lit = v => (typeof v === 'number' && Number.isFinite(v) ? String(v) : `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`);

function leafToWhere(filter) {
  if (filter.op === 'range') {
    const where = [];
    if (filter.gte != null) where.push({ field: filter.field, op: '>=', value: filter.gte });
    if (filter.gt != null) where.push({ field: filter.field, op: '>', value: filter.gt });
    if (filter.lte != null) where.push({ field: filter.field, op: '<=', value: filter.lte });
    if (filter.lt != null) where.push({ field: filter.field, op: '<', value: filter.lt });
    return where;
  }
  return [{ field: filter.field, op: QUERY_OP[filter.op] || '=', value: filter.value ?? null }];
}

function flattenAnd(filters) {
  const leaves = [];
  for (const f of filters || []) {
    if (f.or) return null;
    leaves.push(f);
  }
  return leaves;
}

function expandOr(filters) {
  const groups = [[]];
  for (const f of filters || []) {
    if (f.or) {
      const next = [];
      for (const prefix of groups) {
        for (const alt of f.or) {
          const expanded = expandOr([alt]);
          for (const tail of expanded) next.push([...prefix, ...tail]);
        }
      }
      groups.length = 0;
      groups.push(...next);
    } else {
      for (const g of groups) g.push(f);
    }
  }
  return groups;
}

function whereForType(leaves, type) {
  return leaves.filter(f => !f.nodeType || f.nodeType === type).flatMap(leafToWhere);
}

function cypherWhere(alias, where) {
  return where.map(w => (w.op === 'IS NOT NULL' ? `${alias}.${ident(w.field)} IS NOT NULL` : `${alias}.${ident(w.field)} ${w.op} ${lit(w.value)}`));
}

function queryCypher(q) {
  const node = (v, s) => `(${v}${s.type ? ':' + ident(s.type) : ''})`;
  const rel = q.rel ? `${q.rel.dir === 'in' ? '<-' : '-'}[r${q.rel.type ? ':' + ident(q.rel.type) : ''}]${q.rel.dir === 'out' ? '->' : '-'}` : '';
  const conds = [...cypherWhere('a', q.a.where), ...(q.b ? cypherWhere('b', q.b.where) : [])];
  return `MATCH ${node('a', q.a)}${q.rel ? rel + node('b', q.b) : ''}${conds.length ? ' WHERE ' + conds.join(' AND ') : ''} RETURN ${q.rel ? 'a, r, b' : 'a'} LIMIT ${q.limit}`;
}

function compileQueries(plan) {
  const types = plan.nodeTypes.length ? plan.nodeTypes : [null];
  const orGroups = expandOr(plan.filters);
  const queries = [];
  for (const type of types) {
    for (const group of orGroups) {
      const leaves = flattenAnd(group) || group;
      const aWhere = whereForType(leaves, type);
      if (plan.linkTypes.length) {
        for (const linkType of plan.linkTypes) {
          queries.push({
            a: { type, where: aWhere },
            rel: { type: linkType, dir: 'both' },
            b: { type: null, where: [] },
            limit: plan.limit,
          });
        }
      } else {
        queries.push({ a: { type, where: aWhere }, rel: null, b: null, limit: plan.limit });
      }
    }
  }
  return queries;
}

function analyticsPlan(plan) {
  const op = plan.analytics?.op;
  const n = plan.analytics?.n || 5;
  const type = plan.analytics?.type || plan.nodeTypes[0] || null;
  if (op === 'communities') return { ok: true, family: 'analytics', kind: 'communities' };
  if (op === 'bridges') return { ok: true, family: 'analytics', kind: 'bridges', n, rankBetweenness: true };
  if (op === 'outliers') return { ok: true, family: 'analytics', kind: 'outliers' };
  if (op === 'clusters') return { ok: true, family: 'analytics', kind: 'clusters' };
  if (op === 'density') return { ok: true, family: 'analytics', kind: 'density' };
  if (op === 'motifs') return { ok: true, family: 'analytics', kind: 'motifs', motif: plan.analytics?.motif || 'all', n };
  if (op === 'paths') return { ok: true, family: 'classic', kind: 'path', from: plan.path?.from, to: plan.path?.to, hops: plan.path?.hops || 6 };
  return { ok: true, family: 'analytics', kind: 'centrality', metric: op, n, type };
}

function kuzuCypher(plan) {
  if (plan.intent === 'count' || plan.intent === 'query') {
    const type = plan.nodeTypes[0];
    const groups = expandOr(plan.filters);
    const clauses = groups.map(group => {
      const leaves = flattenAnd(group) || group;
      const conds = cypherWhere('a', whereForType(leaves, type));
      return conds.length ? `(${conds.join(' AND ')})` : '';
    }).filter(Boolean);
    const where = clauses.length ? ` WHERE ${clauses.join(' OR ')}` : '';
    const match = plan.linkTypes[0]
      ? `MATCH (a:${ident(type)})-[r:${ident(plan.linkTypes[0])}]-(b)`
      : `MATCH (a:${ident(type)})`;
    const ret = plan.intent === 'count' ? 'RETURN count(a) AS n' : `RETURN a LIMIT ${plan.limit}`;
    return `${match}${where} ${ret}`;
  }
  if (plan.intent === 'path' || plan.analytics?.op === 'paths') {
    const hops = plan.path?.hops || 6;
    return `MATCH p = (a)-[*1..${hops}]-(b) WHERE a.key = ${lit(plan.path.from)} AND b.key = ${lit(plan.path.to)} RETURN p LIMIT ${plan.limit}`;
  }
  return null;
}

/**
 * Adapter hook for the Cypher subset from PR #133.
 * TODO(PR #133): implement this against src/pattern-query once that PR is on main.
 */
export function compileCypherSubset(plan, schema) {
  return {
    dialect: 'cypher-subset',
    ready: false,
    todo: 'Emit the PR #133 Cypher subset (OR, ranges, variable-length paths) after that change lands on main.',
    plan,
    schema: schema ? { nodeTypes: schema.nodeTypes, linkTypes: schema.linkTypes } : null,
  };
}

export function compilePlan(plan, schema, { dialect = 'main', kuzu = false } = {}) {
  if (dialect === 'cypher-subset') return compileCypherSubset(plan, schema);
  const useKuzu = dialect === 'kuzu' || (kuzu && dialect === 'main');
  if (plan.intent === 'analytics' && plan.analytics?.op !== 'paths') {
    return {
      dialect: 'main',
      engine: 'analytics',
      analyticsPlan: analyticsPlan(plan),
      cypher: null,
      queryText: JSON.stringify(plan.analytics),
    };
  }
  if (plan.intent === 'path' || plan.analytics?.op === 'paths') {
    const compiled = {
      dialect: useKuzu ? 'kuzu' : 'main',
      engine: 'path',
      path: { from: plan.path.from, to: plan.path.to, hops: plan.path.hops || 6, linkTypes: plan.linkTypes },
      cypher: useKuzu ? kuzuCypher(plan) : `PATH FROM ${JSON.stringify(plan.path.from)} TO ${JSON.stringify(plan.path.to)} HOPS ${plan.path.hops || 6}`,
    };
    compiled.queryText = compiled.cypher;
    return compiled;
  }
  if (plan.intent === 'neighbours') {
    return {
      dialect: 'main',
      engine: 'neighbours',
      name: plan.name,
      cypher: `NEIGHBOURS OF ${JSON.stringify(plan.name)}`,
      queryText: `NEIGHBOURS OF ${JSON.stringify(plan.name)}`,
    };
  }
  const queries = compileQueries(plan);
  const cypher = queries.map(queryCypher).join(' UNION ');
  return {
    dialect: useKuzu ? 'kuzu' : 'main',
    engine: queries.length > 1 ? 'query-union' : 'query',
    kind: plan.intent,
    type: plan.nodeTypes[0] || null,
    queries,
    cypher: useKuzu ? (kuzuCypher(plan) || cypher) : cypher,
    queryText: useKuzu ? (kuzuCypher(plan) || cypher) : cypher,
  };
}
