// Local-model Ask: plan with Ollama, validate, compile, execute on the existing engine.
// Raw model text is never executed. ASK_LOCAL_IMPL=wrong skips validation and drops filters.
import { als } from '../access.js';
import { runQuery } from '../query.js';
import { runAnalytics } from '../../shared/nl-analytics.js';
import { estimateAlgorithm } from '../../shared/cost.js';
import { askLocalWrong, ollamaConfig } from './ask-mode.js';
import { schemaForPrompt, schemaFromVisibleGraph } from './ask-schema.js';
import { parsePlanText, planIsLowConfidence, validatePlan } from './ask-plan.js';
import { compilePlan } from './ask-compile.js';
import { callOllamaPlan } from './ask-ollama.js';
import { runPatternQuery, buildAccess } from '../../../src/pattern-query/index.js';
import { overlayStore } from '../../../src/drafts.js';
import { mapEdge, mapNode } from '../streamgraph-adapter.js';

function subjectOf(ex) {
  const store = als.getStore();
  return store?.who?.subject || (ex.studio?.engine && store?.subjectId ? ex.studio.engine.subject(store.subjectId) : null);
}

async function datasetRoleAllows(ex, type) {
  const roles = ex.datasetRoles || ex.studio?.datasetRoles || ex.app?.datasetRoles;
  if (!roles || !type) return true;
  if (typeof roles.canRead === 'function') return !!(await roles.canRead(type));
  if (typeof roles.allows === 'function') return !!(await roles.allows({ action: 'read', type }));
  return true;
}

async function findByName(name, graph) {
  const n = String(name || '').toLowerCase();
  return graph.nodes.find(node => String(node.label).toLowerCase() === n) || null;
}

function costWarning(plan, graph) {
  if (plan.intent !== 'analytics' || !plan.analytics) return null;
  const metric = plan.analytics.op;
  if (!['betweenness', 'closeness', 'eigenvector', 'pagerank', 'clustering'].includes(metric)) return null;
  const est = estimateAlgorithm(metric, graph.nodes.length, graph.links.length);
  if (est.level === 'low') return { ...est, warning: null };
  return { ...est, warning: `${metric} on ${graph.nodes.length} nodes may take a while (about ${Math.round(est.estMs)} ms).` };
}

async function runQueries(ex, compiled, { dropFilters = false } = {}) {
  const subject = subjectOf(ex);
  const canSee = (type, field) => !ex.studio?.engine ? true : !subject ? false : ex.access.canSee(subject, type, field);
  const view = it => ex.service.view(it, ex.config.principal);
  const rows = [];
  const seen = new Set();
  let truncated = false;
  for (const q0 of compiled.queries || []) {
    const q = dropFilters ? { ...q0, a: { ...q0.a, where: [] }, b: q0.b ? { ...q0.b, where: [] } : null } : q0;
    if (q.a?.type && !(await datasetRoleAllows(ex, q.a.type))) continue;
    const r = await runQuery(ex.service, q, { canSee, view });
    truncated = truncated || r.truncated;
    for (const row of r.rows || []) {
      const items = [row.a, row.r, row.b].filter(Boolean);
      const vis = await ex.guard(items, ex.config.uiActAs || null);
      if (vis.filter(Boolean).length !== items.length) continue;
      const key = items.map(i => i.id).join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push(row);
    }
  }
  const ids = [...new Set(rows.flatMap(row => [row.a, row.b].filter(Boolean).map(i => i.id)))];
  const items = rows.flatMap(row => [row.a, row.r, row.b].filter(Boolean));
  return { rows, ids, items, truncated, count: rows.length };
}

async function executeCompiled(ex, plan, compiled, graph) {
  const warning = costWarning(plan, graph);
  if (compiled.engine === 'query' || compiled.engine === 'query-union') {
    const subject = subjectOf(ex);
    if (compiled.type && ex.studio?.engine && subject) {
      const allowed = await ex.studio.engine.decide({ subject, action: 'query', entity: compiled.type, env: { via: 'ui' } });
      if (!allowed.allow) return { understood: false, answer: `Your access rules do not allow asking about ${compiled.type}s.`, ids: [], nodeIds: [], linkIds: [], denied: true };
    }
    const out = await runQueries(ex, compiled, { dropFilters: askLocalWrong() });
    const type = compiled.type || 'item';
    return {
      understood: true,
      ids: out.ids,
      nodeIds: out.ids,
      linkIds: out.items.filter(i => i.kind === 'link').map(i => i.id),
      items: out.items,
      rows: out.rows,
      answer: plan.intent === 'count'
        ? `${out.count}${out.truncated ? '+' : ''} ${type}${out.count === 1 ? '' : 's'}.`
        : `${out.count} ${type}${out.count === 1 ? '' : 's'} found.`,
    };
  }
  if (compiled.engine === 'neighbours') {
    const s = await findByName(compiled.name, graph);
    if (!s) return { understood: true, answer: `I couldn't find "${compiled.name}".`, ids: [], nodeIds: [], linkIds: [], missing: true };
    const ids = [s.id];
    for (const l of graph.links) {
      if (l.s === s.id) ids.push(l.t);
      else if (l.t === s.id) ids.push(l.s);
    }
    const uniq = [...new Set(ids)];
    return {
      understood: true, ids: uniq, nodeIds: uniq, linkIds: [],
      answer: `${s.label} is directly connected to ${uniq.length - 1} thing${uniq.length === 2 ? '' : 's'}.`,
    };
  }
  if (compiled.engine === 'path') {
    const a = await findByName(compiled.path.from, graph);
    const c = await findByName(compiled.path.to, graph);
    if (!a || !c) {
      const missing = !a ? compiled.path.from : compiled.path.to;
      return { understood: true, answer: `I couldn't find "${missing}".`, ids: [], nodeIds: [], linkIds: [], missing: true };
    }
    const hops = Math.max(1, Math.min(8, Number(compiled.path.hops) || 6));
    const r = await ex.core.findPaths(
      ex.service,
      { fromId: a.id, toId: c.id, mode: 'shortest', maxHops: hops, linkTypes: compiled.path.linkTypes?.length ? compiled.path.linkTypes : undefined },
      items => ex.guard(items, ex.config.uiActAs || null),
      ex.config.principal,
    );
    const ids = (r.items || []).map(i => i.id);
    return {
      understood: true, ids, nodeIds: ids.filter(id => graph.nodes.some(n => n.id === id)), linkIds: ids.filter(id => !graph.nodes.some(n => n.id === id)),
      items: r.items || [],
      answer: r.found ? `${a.label} and ${c.label} are connected in ${r.paths?.[0]?.hops ?? r.shortest?.hops ?? r.paths?.[0]?.linkIds?.length ?? '?'} step(s).` : `No connection within ${hops} steps between ${a.label} and ${c.label}.`,
    };
  }
  if (compiled.engine === 'analytics') {
    if (compiled.analyticsPlan?.kind === 'path') {
      return executeCompiled(ex, { ...plan, intent: 'path', path: { from: compiled.analyticsPlan.from, to: compiled.analyticsPlan.to, hops: compiled.analyticsPlan.hops } }, compilePlan({ ...plan, intent: 'path', path: { from: compiled.analyticsPlan.from, to: compiled.analyticsPlan.to, hops: compiled.analyticsPlan.hops || 6 } }, schemaFromVisibleGraph(graph)), graph);
    }
    const result = runAnalytics(compiled.analyticsPlan, graph, { labels: graph.labels, types: graph.types });
    return { ...result, ids: result.nodeIds || [], cost: warning };
  }
  return { understood: false, answer: 'Sorry, I could not answer that.', ids: [], nodeIds: [], linkIds: [] };
}

function exploreNodeId(id) {
  const s = String(id || '');
  return s.startsWith('sg:') ? s : `sg:node:${s}`;
}

async function patternAccess(ex, store = ex.app?.graph) {
  const graph = store || ex.app?.graph;
  if (!graph) return null;
  return buildAccess({
    engine: ex.studio?.engine || null,
    subject: subjectOf(ex),
    graph,
    markings: ex.app?.graph?.markings || graph.markings,
    action: 'query',
    env: { via: 'ui' },
    datasetRoles: ex.studio?.datasetRoles || null,
  });
}

async function itemsFromPattern(ex, ran, draftId) {
  const ids = [];
  for (const n of ran.nodes || []) ids.push(exploreNodeId(n.id));
  for (const e of ran.edges || []) ids.push(`sg:link:${e.id}`);
  const live = ids.map(id => ex.service.live(id) || ex.service.live(ex.service.resolveId?.(id))).filter(Boolean);
  const views = live.map(it => ex.service.view(it, ex.config.principal)).filter(Boolean);
  if (draftId && ex.app?.graph) {
    const seen = new Set(views.map(v => v.id));
    for (const n of ran.nodes || []) {
      const id = exploreNodeId(n.id);
      if (!seen.has(id)) views.push(mapNode(n.id, n.label, n.key, n.props));
    }
    for (const e of ran.edges || []) {
      const mapped = mapEdge(e.id, e.type, e.props);
      if (mapped && !seen.has(mapped.id)) views.push(mapped);
    }
  }
  return ex.guard(views, ex.config.uiActAs || null);
}

async function runCypherSubset(ex, plan, compiled, graph) {
  const live = ex.app?.graph;
  const draftId = graph?.draft || null;
  const store = draftId && live ? overlayStore(live, draftId, { view: 'draft' }) : live;
  if (!store || !compiled?.cypher || compiled.dialect !== 'cypher-subset') return null;
  if (compiled.engine === 'analytics') return null;
  let cypher = compiled.cypher;
  const params = { ...(compiled.params || {}) };
  if (askLocalWrong()) cypher = cypher.replace(/\sWHERE\s[\s\S]*?(?=\sRETURN\s)/i, ' ');
  const access = await patternAccess(ex, store);
  const ran = await runPatternQuery(store, cypher, {
    params,
    access: access || undefined,
    maxRows: plan.intent === 'count' ? 1 : Math.min(200, plan.limit || 50),
    timeoutMs: 3000,
  });
  const vis = await itemsFromPattern(ex, ran, draftId);
  const nodeIds = vis.filter(i => i.kind === 'node').map(i => i.id);
  const linkIds = vis.filter(i => i.kind === 'link').map(i => i.id);
  if (plan.intent === 'count') {
    const n = Number(ran.rows?.[0]?.n ?? nodeIds.length);
    const type = compiled.type || plan.nodeTypes[0] || 'item';
    return {
      understood: true, ids: nodeIds, nodeIds, linkIds, items: vis, rows: ran.rows,
      answer: `${n}${ran.truncated ? '+' : ''} ${type}${n === 1 ? '' : 's'}.`,
      warnings: ran.warnings, cost: ran.cost, backend: 'cypher-subset',
    };
  }
  if (compiled.engine === 'path') {
    const a = await findByName(compiled.path.from, graph);
    const c = await findByName(compiled.path.to, graph);
    if (!a || !c) {
      const missing = !a ? compiled.path.from : compiled.path.to;
      return { understood: true, answer: `I couldn't find "${missing}".`, ids: [], nodeIds: [], linkIds: [], missing: true, backend: 'cypher-subset' };
    }
    if (!ran.rowCount) {
      return { understood: true, ids: [], nodeIds: [], linkIds: [], answer: `No connection within ${compiled.path.hops} steps between ${a.label} and ${c.label}.`, backend: 'cypher-subset' };
    }
    const hops = Math.max(1, Math.min(8, Number(compiled.path.hops) || 6));
    const path = draftId
      ? { found: !!ran.rowCount, items: vis, paths: [{ hops: Math.max(1, (vis.filter(i => i.kind === 'link').length) || 1) }] }
      : await ex.core.findPaths(
        ex.service,
        { fromId: a.id, toId: c.id, mode: 'shortest', maxHops: hops, linkTypes: compiled.path.linkTypes?.length ? compiled.path.linkTypes : undefined },
        items => ex.guard(items, ex.config.uiActAs || null),
        ex.config.principal,
      );
    const ids = (path.items || []).map(i => i.id);
    return {
      understood: true, ids, nodeIds: ids.filter(id => graph.nodes.some(n => n.id === id)), linkIds: ids.filter(id => !graph.nodes.some(n => n.id === id)),
      items: path.items || [],
      answer: path.found ? `${a.label} and ${c.label} are connected in ${path.paths?.[0]?.hops ?? path.shortest?.hops ?? path.paths?.[0]?.linkIds?.length ?? '?'} step(s).` : `No connection within ${hops} steps between ${a.label} and ${c.label}.`,
      backend: 'cypher-subset',
    };
  }
  if (compiled.engine === 'neighbours') {
    const s = await findByName(compiled.name, graph);
    if (!s) return { understood: true, answer: `I couldn't find "${compiled.name}".`, ids: [], nodeIds: [], linkIds: [], missing: true, backend: 'cypher-subset' };
    const ids = [...new Set([s.id, ...nodeIds])];
    return {
      understood: true, ids, nodeIds: ids, linkIds,
      answer: `${s.label} is directly connected to ${Math.max(0, ids.length - 1)} thing${ids.length === 2 ? '' : 's'}.`,
      backend: 'cypher-subset',
    };
  }
  const type = compiled.type || plan.nodeTypes[0] || 'item';
  return {
    understood: true,
    ids: nodeIds,
    nodeIds,
    linkIds,
    items: vis,
    rows: ran.rows,
    answer: `${ran.rowCount} ${type}${ran.rowCount === 1 ? '' : 's'} found.`,
    warnings: ran.warnings,
    cost: ran.cost,
    backend: 'cypher-subset',
  };
}

async function runKuzu(ex, compiled, graph) {
  const kuzu = ex.app?.kuzu || ex.kuzu;
  if (!kuzu?.query || !compiled.cypher || compiled.dialect !== 'kuzu') return null;
  try {
    const rows = await kuzu.query(compiled.cypher, 100);
    const ids = [];
    for (const row of rows || []) {
      for (const v of Object.values(row || {})) {
        const id = v?._sg_id || v?.id;
        if (id) ids.push(String(id).startsWith('sg:') ? String(id) : `sg:node:${id}`);
      }
    }
    const live = ids.map(id => ex.service.live(id)).filter(Boolean).map(it => ex.service.view(it, ex.config.principal)).filter(Boolean);
    const vis = await ex.guard(live, ex.config.uiActAs || null);
    const nodeIds = vis.filter(i => i.kind === 'node').map(i => i.id);
    return {
      understood: true,
      ids: nodeIds,
      nodeIds,
      linkIds: vis.filter(i => i.kind === 'link').map(i => i.id),
      items: vis,
      answer: `${nodeIds.length} match${nodeIds.length === 1 ? '' : 'es'} from the Kùzu mirror.`,
      backend: 'kuzu',
    };
  } catch {
    return null;
  }
}

export async function planFromLocalModel({ question, graph, fetchImpl, config = ollamaConfig() }) {
  const schema = schemaFromVisibleGraph(graph);
  const promptSchema = schemaForPrompt(schema);
  const reply = await callOllamaPlan({ question, schema: promptSchema, config, fetchImpl });
  if (askLocalWrong()) {
    const parsed = parsePlanText(reply.text);
    const raw = parsed.ok ? parsed.value : { intent: 'query', nodeTypes: schema.nodeTypes.slice(0, 1), filters: [{ field: 'nope' }] };
    const checked = validatePlan(raw, schema, { question, wrong: true });
    return { schema, plan: checked.plan, text: reply.text, promptSchema };
  }
  const parsed = parsePlanText(reply.text);
  if (!parsed.ok) return { schema, error: parsed.error, code: 'malformed', text: reply.text, promptSchema };
  const checked = validatePlan(parsed.value, schema, { question });
  if (!checked.ok) return { schema, error: checked.error, code: checked.code, text: reply.text, plan: parsed.value, promptSchema };
  return { schema, plan: checked.plan, text: reply.text, promptSchema };
}

export async function executeValidatedPlan(ex, plan, graph, { dialect, draft } = {}) {
  if (draft) graph = { ...graph, draft };
  const schema = schemaFromVisibleGraph(graph);
  const checked = validatePlan(plan, schema, { question: '' });
  if (!checked.ok && !askLocalWrong()) return { ok: false, code: checked.code, error: checked.error };
  const ready = checked.ok ? checked.plan : plan;
  const kuzuOn = !!(ex.app?.kuzu || ex.kuzu);
  const want = dialect || 'cypher-subset';
  let compiled = compilePlan(ready, schema, { dialect: want, kuzu: kuzuOn });
  let result = null;
  if (compiled.dialect === 'cypher-subset' && compiled.engine !== 'analytics') {
    try { result = await runCypherSubset(ex, ready, compiled, graph); }
    catch { result = null; }
  }
  if (!result && compiled.engine === 'analytics') {
    result = await executeCompiled(ex, ready, compiled, graph);
  }
  if (!result && kuzuOn) {
    const kuzuCompiled = compilePlan(ready, schema, { dialect: 'kuzu', kuzu: true });
    result = await runKuzu(ex, kuzuCompiled, graph);
    if (result) compiled = kuzuCompiled;
  }
  if (!result) {
    compiled = compilePlan(ready, schema, { dialect: 'main' });
    result = await executeCompiled(ex, ready, compiled, graph);
  }
  return {
    ok: true,
    plan: ready,
    compiled,
    query: compiled.queryText || compiled.cypher,
    result: { ...result, readOnly: true, cost: result.cost || costWarning(ready, graph) },
  };
}

export async function answerWithLocalModel(ex, { question, graph, plan: edited, fetchImpl, config = ollamaConfig(), draft = null }) {
  let plan = edited || null;
  let modelText = null;
  if (!plan) {
    const planned = await planFromLocalModel({ question, graph, fetchImpl, config });
    modelText = planned.text;
    if (planned.error) return { ok: false, code: planned.code, error: planned.error, modelText, schema: planned.schema };
    plan = planned.plan;
    if (planIsLowConfidence(plan, config.minConfidence) && !askLocalWrong()) {
      return { ok: false, code: 'low_confidence', error: 'The local model was not confident enough.', plan, modelText };
    }
  } else if (!askLocalWrong()) {
    const schema = schemaFromVisibleGraph(graph);
    const checked = validatePlan(plan, schema, { question });
    if (!checked.ok) return { ok: false, code: checked.code, error: checked.error, plan };
    plan = checked.plan;
  }
  const executed = await executeValidatedPlan(ex, plan, graph, { draft });
  if (!executed.ok) return executed;
  return { ok: true, ...executed, modelText };
}
