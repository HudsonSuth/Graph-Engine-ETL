import { PATTERN_QUERY_WRONG } from './wrong.js';
import { failAt } from './error.js';

const ISO = /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

function isNode(v) { return !!(v && v.label && v.id && !v.type); }
function isEdge(v) { return !!(v && v.type && v.id && v.from); }

function propOf(entity, field) {
  if (!entity) return null;
  if (field === 'key' && entity.key != null) return entity.key;
  if (field === 'label' && entity.label) return entity.label;
  if (field === 'type' && entity.type) return entity.type;
  return entity.props?.[field] ?? null;
}

function asTime(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && ISO.test(v)) {
    const t = Date.parse(v);
    if (!Number.isNaN(t)) return t;
  }
  return null;
}

function same(a, b) {
  if (a == null && b == null) return true;
  if (a == null || b == null) return false;
  const ta = asTime(a), tb = asTime(b);
  if (ta != null && tb != null && (typeof a === 'string' || typeof b === 'string') && (ISO.test(String(a)) || ISO.test(String(b)))) return ta === tb;
  if (typeof a === 'number' || typeof b === 'number') return Number(a) === Number(b);
  if (typeof a === 'boolean' || typeof b === 'boolean') return Boolean(a) === Boolean(b);
  return String(a) === String(b);
}

function cmpOrder(a, b) {
  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;
  const ta = asTime(a), tb = asTime(b);
  if (ta != null && tb != null) return ta === tb ? 0 : ta < tb ? -1 : 1;
  const na = Number(a), nb = Number(b);
  if (Number.isFinite(na) && Number.isFinite(nb) && String(a).trim() !== '' && String(b).trim() !== '') return na === nb ? 0 : na < nb ? -1 : 1;
  return String(a) === String(b) ? 0 : String(a) < String(b) ? -1 : 1;
}

function compare(op, left, right) {
  if (op === 'CONTAINS') return String(left ?? '').includes(String(right ?? ''));
  if (op === 'STARTS WITH') return String(left ?? '').startsWith(String(right ?? ''));
  if (op === 'ENDS WITH') return String(left ?? '').endsWith(String(right ?? ''));
  if (op === '=') return same(left, right);
  if (op === '<>') return !same(left, right);
  const c = cmpOrder(left, right);
  if (op === '<') return c < 0;
  if (op === '<=') return c <= 0;
  if (op === '>') return c > 0;
  if (op === '>=') return c >= 0;
  return false;
}

function resolveValue(spec, params) {
  if (!spec) return null;
  if (spec.kind === 'lit') return spec.value;
  if (spec.kind === 'param') {
    if (!(spec.name in params)) {
      const err = new Error(`Missing parameter $${spec.name}.`);
      err.code = 'params';
      err.status = 400;
      throw err;
    }
    return params[spec.name];
  }
  if (spec.kind === 'list') return spec.items.map(x => resolveValue(x, params));
  return spec;
}

function labelsOk(node, labels) {
  if (!labels?.length) return true;
  return labels.includes(node.label);
}

function propsOk(entity, props, params) {
  for (const [k, spec] of props || []) {
    const want = resolveValue(spec, params);
    const got = propOf(entity, k);
    if (!same(got, want)) return false;
  }
  return true;
}

export function executeAst(graph, ast, { params = {}, access, budget, limits, cypher = '' } = {}) {
  const nodes = graph.nodes();
  const edges = graph.edges();
  const nodeById = new Map(nodes.map(n => [n.id, n]));
  const outAdj = new Map(), inAdj = new Map();
  for (const e of edges) {
    if (!outAdj.has(e.from)) outAdj.set(e.from, []);
    if (!inAdj.has(e.to)) inAdj.set(e.to, []);
    outAdj.get(e.from).push(e);
    inAdj.get(e.to).push(e);
  }

  const visNode = (n) => access.visibleNode(n);
  const visEdge = (e) => access.visibleEdge(e);

  const bindName = (env, name, value) => {
    if (!name) return true;
    if (env[name] == null) { env[name] = value; return true; }
    const a = env[name], b = value;
    if (isNode(a) && isNode(b)) return a.id === b.id;
    if (isEdge(a) && isEdge(b)) return a.id === b.id;
    return a === b;
  };

  const nodeCandidates = (spec) => {
    const list = [];
    for (const n of nodes) {
      budget.tick();
      const v = visNode(n);
      if (!v) continue;
      if (!labelsOk(v, spec.labels)) continue;
      if (!propsOk(v, spec.props, params)) continue;
      list.push(v);
    }
    return list;
  };

  const neighbors = (nodeId, rel) => {
    const types = rel.types || [];
    const take = (list, dir) => {
      const out = [];
      for (const e of list || []) {
        const v = visEdge(e);
        if (!v) continue;
        if (types.length && !types.includes(v.type)) continue;
        if (!propsOk(v, rel.props, params)) continue;
        const otherId = dir === 'out' ? v.to : v.from;
        const other = visNode(nodeById.get(otherId));
        if (!other) continue;
        out.push({ edge: v, node: other, dir });
      }
      return out;
    };
    if (rel.dir === 'out') return take(outAdj.get(nodeId), 'out');
    if (rel.dir === 'in') return take(inAdj.get(nodeId), 'in');
    return [...take(outAdj.get(nodeId), 'out'), ...take(inAdj.get(nodeId), 'in')];
  };

  const walkVar = (start, rel, endSpec, usedRels) => {
    const min = Math.max(0, rel.hops.min ?? 1);
    let max = rel.hops.max;
    if (max == null) max = limits.maxHops;
    if (PATTERN_QUERY_WRONG()) max = limits.maxHops;
    if (max > limits.maxHops) {
      throw failAt(cypher, 0, `Variable-length paths are capped at ${limits.maxHops} hops`, { code: 'limit' });
    }
    const found = [];
    const stack = [{ node: start, depth: 0, rels: [], nodes: [start.id] }];
    while (stack.length) {
      budget.tick();
      const cur = stack.pop();
      if (cur.depth >= min && cur.depth <= max) {
        if (labelsOk(cur.node, endSpec.labels) && propsOk(cur.node, endSpec.props, params)) {
          found.push({ node: cur.node, rels: cur.rels });
        }
      }
      if (cur.depth >= max) continue;
      for (const step of neighbors(cur.node.id, rel)) {
        if (usedRels.has(step.edge.id) || cur.rels.includes(step.edge.id)) continue;
        if (cur.nodes.includes(step.node.id)) continue; // cycle protection
        stack.push({ node: step.node, depth: cur.depth + 1, rels: [...cur.rels, step.edge.id], nodes: [...cur.nodes, step.node.id] });
      }
    }
    return found;
  };

  const matchPattern = (rows, pat) => {
    const next = [];
    const starts = nodeCandidates(pat.start);
    for (const row of rows) {
      for (const start of starts) {
        budget.tick();
        const env = { ...row };
        if (!bindName(env, pat.start.variable, start)) continue;
        const walk = (i, current, used) => {
          if (i >= pat.steps.length) { next.push({ ...env }); return; }
          const step = pat.steps[i];
          if (step.rel.hops) {
            for (const hit of walkVar(current, step.rel, step.node, used)) {
              const env2 = { ...env };
              if (!bindName(env2, step.node.variable, hit.node)) continue;
              if (step.rel.variable) env2[step.rel.variable] = hit.rels.map(id => edges.find(e => e.id === id)).filter(Boolean);
              const used2 = new Set(used);
              for (const id of hit.rels) used2.add(id);
              // continue from this binding: copy env into outer? we need recursive with env2
              const saved = { ...env };
              Object.assign(env, env2);
              walk(i + 1, hit.node, used2);
              for (const k of Object.keys(env)) if (!(k in saved)) delete env[k];
              Object.assign(env, saved);
            }
            return;
          }
          for (const hop of neighbors(current.id, step.rel)) {
            if (used.has(hop.edge.id)) continue;
            if (!labelsOk(hop.node, step.node.labels) || !propsOk(hop.node, step.node.props, params)) continue;
            const env2 = { ...env };
            if (!bindName(env2, step.rel.variable, hop.edge)) continue;
            if (!bindName(env2, step.node.variable, hop.node)) continue;
            const used2 = new Set(used); used2.add(hop.edge.id);
            const saved = { ...env };
            Object.assign(env, env2);
            walk(i + 1, hop.node, used2);
            for (const k of Object.keys(env)) if (!(k in saved)) delete env[k];
            Object.assign(env, saved);
          }
        };
        walk(0, start, new Set());
      }
    }
    return next;
  };

  let rows = [{}];
  for (const pat of ast.matches) rows = matchPattern(rows, pat);

  const evalOperand = (expr, env) => {
    if (!expr) return null;
    if (expr.kind === 'lit' || expr.kind === 'param' || expr.kind === 'list') return resolveValue(expr, params);
    if (expr.kind === 'var') return env[expr.variable] ?? null;
    if (expr.kind === 'prop') {
      const ent = env[expr.variable];
      if (!ent) return null;
      const type = ent.label || ent.type;
      if (type) access.refuseHiddenFilter(type, expr.prop);
      const v = propOf(ent, expr.prop);
      if (access.hiddenValue(v)) return null;
      return v;
    }
    if (expr.kind === 'alias') return env.__proj?.[expr.name];
    return null;
  };

  const evalPred = (expr, env) => {
    if (!expr) return true;
    if (expr.kind === 'or') {
      if (PATTERN_QUERY_WRONG()) return evalPred(expr.left, env) && evalPred(expr.right, env);
      return evalPred(expr.left, env) || evalPred(expr.right, env);
    }
    if (expr.kind === 'and') return evalPred(expr.left, env) && evalPred(expr.right, env);
    if (expr.kind === 'not') return !evalPred(expr.expr, env);
    if (expr.kind === 'isnull') {
      const v = evalOperand(expr.left, env);
      const isNull = v == null || v === '';
      return expr.not ? !isNull : isNull;
    }
    if (expr.kind === 'in') {
      const left = evalOperand(expr.left, env);
      const list = evalOperand(expr.right, env);
      if (!Array.isArray(list)) return false;
      return list.some(x => same(left, x));
    }
    if (expr.kind === 'cmp') return compare(expr.op, evalOperand(expr.left, env), evalOperand(expr.right, env));
    if (expr.kind === 'truthy') return !!evalOperand(expr.left, env);
    return false;
  };

  if (ast.where) rows = rows.filter(env => evalPred(ast.where, env));

  const hasAgg = ast.items.some(it => it.expr.kind === 'agg');
  const projectValue = (expr, env) => {
    if (expr.kind === 'agg') return null;
    const v = evalOperand(expr, env);
    if (isNode(v)) return access.maskNode(v);
    if (isEdge(v)) return access.maskEdge(v);
    if (Array.isArray(v)) return v.map(x => isEdge(x) ? access.maskEdge(x) : x);
    return v;
  };

  const aggValue = (item, group) => {
    const { fn, distinct, arg } = item.expr;
    const vals = [];
    for (const env of group) {
      if (arg?.kind === 'star') { vals.push(1); continue; }
      const v = evalOperand(arg, env);
      if (v == null) continue;
      vals.push(isNode(v) || isEdge(v) ? v.id : v);
    }
    const uniq = distinct ? [...new Set(vals.map(v => JSON.stringify(v)))].map(s => JSON.parse(s)) : vals;
    if (fn === 'COUNT') return distinct ? uniq.length : vals.length;
    const nums = uniq.map(Number).filter(n => Number.isFinite(n));
    if (!nums.length) return fn === 'COUNT' ? 0 : null;
    if (fn === 'SUM') return nums.reduce((a, b) => a + b, 0);
    if (fn === 'AVG') return nums.reduce((a, b) => a + b, 0) / nums.length;
    if (fn === 'MIN') return Math.min(...nums);
    if (fn === 'MAX') return Math.max(...nums);
    return null;
  };

  let projected = [];
  if (hasAgg) {
    const groups = new Map();
    const keyItems = ast.items.filter(it => it.expr.kind !== 'agg');
    for (const env of rows) {
      const key = JSON.stringify(keyItems.map(it => {
        const v = evalOperand(it.expr, env);
        return isNode(v) || isEdge(v) ? v.id : v;
      }));
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(env);
    }
    if (!groups.size && !keyItems.length) groups.set('[]', []);
    for (const group of groups.values()) {
      const env0 = group[0] || {};
      const row = {};
      for (const it of ast.items) row[it.alias] = it.expr.kind === 'agg' ? aggValue(it, group) : projectValue(it.expr, env0);
      projected.push(row);
    }
  } else {
    for (const env of rows) {
      const row = {};
      for (const it of ast.items) row[it.alias] = projectValue(it.expr, env);
      projected.push(row);
    }
  }

  if (ast.distinct) {
    const seen = new Set();
    projected = projected.filter(r => {
      const k = JSON.stringify(r);
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  }

  if (ast.order) {
    projected.sort((a, b) => {
      for (const o of ast.order) {
        let lv, rv;
        if (o.expr.kind === 'alias') { lv = a[o.expr.name]; rv = b[o.expr.name]; }
        else if (o.expr.kind === 'prop') { lv = a[`${o.expr.variable}.${o.expr.prop}`] ?? a[o.expr.variable]?.props?.[o.expr.prop]; rv = b[`${o.expr.variable}.${o.expr.prop}`] ?? b[o.expr.variable]?.props?.[o.expr.prop]; }
        else if (o.expr.kind === 'var') { lv = a[o.expr.variable]; rv = b[o.expr.variable]; }
        else if (o.expr.kind === 'agg') { lv = a[defaultAggAlias(o.expr)]; rv = b[defaultAggAlias(o.expr)]; }
        else { lv = null; rv = null; }
        if (isNode(lv)) lv = lv.key; if (isNode(rv)) rv = rv.key;
        const c = cmpOrder(lv, rv);
        if (c) return o.desc ? -c : c;
      }
      return 0;
    });
  }

  const skipN = ast.skip ? Number(resolveValue(ast.skip, params)) || 0 : 0;
  let limitN = ast.limit ? Number(resolveValue(ast.limit, params)) : limits.maxRows;
  if (!Number.isFinite(limitN) || limitN < 0) limitN = limits.maxRows;
  limitN = Math.min(limitN, limits.maxRows);
  const sliced = projected.slice(skipN, skipN + limitN);

  const outNodes = new Map(), outEdges = new Map();
  const take = (v) => {
    if (isNode(v) && v.id) outNodes.set(v.id, v);
    else if (isEdge(v) && v.id) outEdges.set(v.id, v);
    else if (Array.isArray(v)) v.forEach(take);
  };
  for (const row of sliced) Object.values(row).forEach(take);

  return {
    columns: ast.items.map(it => it.alias),
    rows: sliced,
    nodes: [...outNodes.values()],
    edges: [...outEdges.values()],
    rowCount: sliced.length,
    truncated: projected.length > skipN + sliced.length,
  };
}

function defaultAggAlias(expr) {
  if (expr.arg?.kind === 'star') return `${expr.fn.toLowerCase()}(*)`;
  if (expr.arg?.kind === 'prop') return `${expr.fn.toLowerCase()}(${expr.arg.variable}.${expr.arg.prop})`;
  if (expr.arg?.kind === 'var') return `${expr.fn.toLowerCase()}(${expr.arg.variable})`;
  return expr.fn.toLowerCase();
}
