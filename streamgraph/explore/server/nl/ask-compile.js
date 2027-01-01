// Compile a validated Ask plan.
// Default path: the Cypher subset on main (src/pattern-query), including OR, ranges,
// and variable-length paths. The older query-builder compiler stays as the fallback.
// Kùzu Cypher is emitted only when that mirror is enabled.
// Raw model text is never compiled or executed.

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

function subsetLabels(types) {
  const names = (types || []).filter(Boolean).map(ident);
  return names.length ? `:${names.join('|')}` : '';
}

function subsetRel(linkTypes, hops = null) {
  const types = (linkTypes || []).filter(Boolean).map(ident);
  const typeTxt = types.length ? `:${types.join('|')}` : '';
  const hopTxt = hops ? `*1..${Math.max(1, Math.min(8, Number(hops) || 6))}` : '';
  return `-[r${typeTxt}${hopTxt}]-`;
}

function subsetLeaf(alias, filter, params, bag) {
  const field = ident(filter.field);
  if (filter.op === 'exists') return `${alias}.${field} IS NOT NULL`;
  if (filter.op === 'range') {
    const parts = [];
    for (const [key, op] of [['gte', '>='], ['gt', '>'], ['lte', '<='], ['lt', '<']]) {
      if (filter[key] == null) continue;
      const name = `p${bag.n++}`;
      params[name] = filter[key];
      parts.push(`${alias}.${field} ${op} $${name}`);
    }
    return parts.join(' AND ');
  }
  const name = `p${bag.n++}`;
  params[name] = filter.value;
  const op = QUERY_OP[filter.op] || '=';
  return `${alias}.${field} ${op} $${name}`;
}

function subsetFilter(filter, plan, params, bag) {
  if (filter.or) return `(${filter.or.map(f => subsetFilter(f, plan, params, bag)).join(' OR ')})`;
  const alias = filter.nodeType && plan.linkTypes?.length && plan.nodeTypes?.[0] && filter.nodeType !== plan.nodeTypes[0] ? 'b' : 'a';
  return subsetLeaf(alias, filter, params, bag);
}

function subsetWhere(plan, params) {
  const bag = { n: 0 };
  const parts = (plan.filters || []).map(f => subsetFilter(f, plan, params, bag)).filter(Boolean);
  return parts.length ? ` WHERE ${parts.join(' AND ')}` : '';
}

/**
 * Compile a validated plan to the Cypher subset in src/pattern-query.
 * Analytics that need Analyze (betweenness, communities, …) stay on that engine.
 */
export function compileCypherSubset(plan, schema) {
  const params = Object.create(null);
  if (plan.intent === 'analytics' && plan.analytics?.op !== 'paths') {
    return {
      dialect: 'cypher-subset',
      ready: true,
      engine: 'analytics',
      analyticsPlan: analyticsPlan(plan),
      cypher: null,
      params,
      queryText: JSON.stringify(plan.analytics),
    };
  }
  if (plan.intent === 'path' || plan.analytics?.op === 'paths') {
    const hops = plan.path?.hops || 6;
    params.from = plan.path.from;
    params.to = plan.path.to;
    const cypher = `MATCH (a)${subsetRel(plan.linkTypes, hops)}(b) WHERE (a.name = $from OR a.key = $from) AND (b.name = $to OR b.key = $to) RETURN a, b LIMIT ${Math.min(20, plan.limit || 20)}`;
    return { dialect: 'cypher-subset', ready: true, engine: 'path', path: { from: plan.path.from, to: plan.path.to, hops, linkTypes: plan.linkTypes || [] }, cypher, params, queryText: cypher };
  }
  if (plan.intent === 'neighbours') {
    params.name = plan.name;
    const cypher = `MATCH (a)${subsetRel(plan.linkTypes)}(b) WHERE a.name = $name OR a.key = $name RETURN a, r, b LIMIT ${Math.min(200, plan.limit || 50)}`;
    return { dialect: 'cypher-subset', ready: true, engine: 'neighbours', name: plan.name, cypher, params, queryText: cypher };
  }
  const labels = subsetLabels(plan.nodeTypes);
  const match = plan.linkTypes?.length
    ? `MATCH (a${labels})${subsetRel(plan.linkTypes)}(b)`
    : `MATCH (a${labels})`;
  const where = subsetWhere(plan, params);
  const limit = plan.intent === 'count' ? '' : ` LIMIT ${Math.min(200, plan.limit || 50)}`;
  const ret = plan.intent === 'count' ? ' RETURN count(a) AS n' : (plan.linkTypes?.length ? ' RETURN a, r, b' : ' RETURN a');
  const cypher = `${match}${where}${ret}${limit}`;
  return {
    dialect: 'cypher-subset',
    ready: true,
    engine: 'cypher-subset',
    kind: plan.intent,
    type: plan.nodeTypes[0] || null,
    cypher,
    params,
    queryText: cypher,
    schema: schema ? { nodeTypes: schema.nodeTypes, linkTypes: schema.linkTypes } : null,
  };
}

export function compilePlan(plan, schema, { dialect = 'cypher-subset', kuzu = false } = {}) {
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
