// POST /api/explore/nl-ask. Always-on built-in rules for /explore Ask.
// Classic shapes reuse the studio interpreter. Analytics runs the same
// Analyze / insight / motif functions the panels use. Access rules filter
// the graph before anything is ranked, and the JSON egress filter runs again
// on the way out. The handler never writes.
import { als } from './access.js';
import { interpret } from './nl/rules.js';
import { parseAsk, runAnalytics } from '../shared/nl-analytics.js';
import { runQuery } from './query.js';
import { ollamaConfig, resolveAskMode } from './nl/ask-mode.js';
import { answerWithLocalModel } from './nl/ask-local.js';

function fail(status, message) {
  return { status, body: { error: message, readOnly: true } };
}

function subjectOf(ex) {
  const store = als.getStore();
  return store?.who?.subject || (ex.studio?.engine && store?.subjectId ? ex.studio.engine.subject(store.subjectId) : null);
}

async function visibleGraph(ex, { ids = null } = {}) {
  const principal = ex.config.principal;
  const actAs = ex.config.uiActAs || null;
  const scope = ids?.length ? { kind: 'ids', ids } : { kind: 'all' };
  const input = await ex.algo.buildInput(scope, { principal, actAs });
  const nodes = [];
  const labels = {};
  const types = new Set();
  const fields = {};
  for (const id of input.nodes) {
    const live = ex.service.live(id);
    const view = live && ex.service.view(live, principal);
    const guarded = view ? (await ex.guard([view], actAs))[0] : null;
    if (!guarded) continue;
    nodes.push({ id: guarded.id, type: guarded.type, label: guarded.label, properties: guarded.properties || {} });
    labels[guarded.id] = guarded.label;
    types.add(guarded.type);
    const f = (fields[guarded.type] ??= new Set());
    for (const [k, v] of Object.entries(guarded.properties || {})) {
      if (v === '[hidden]' || v === '[redacted]') continue;
      f.add(k);
    }
  }
  const allowed = new Set(nodes.map(n => n.id));
  const links = input.links.filter(l => allowed.has(l.s) && allowed.has(l.t));
  return {
    nodes,
    links,
    labels,
    types: [...types].sort(),
    fields: Object.fromEntries(Object.entries(fields).map(([t, s]) => [t, [...s].sort()])),
  };
}

async function findByName(ex, name, graph) {
  const n = String(name || '').toLowerCase();
  return graph.nodes.find(node => String(node.label).toLowerCase() === n) || null;
}

async function answerClassic(ex, plan, graph) {
  const subject = subjectOf(ex);
  if (plan.kind === 'count' || plan.kind === 'query') {
    const canSee = (type, field) => !ex.studio?.engine ? true : !subject ? false : ex.access.canSee(subject, type, field);
    const view = it => ex.service.view(it, ex.config.principal);
    const r = await runQuery(ex.service, plan.query, { canSee, view });
    const rows = [];
    for (const row of r.rows || []) {
      const items = [row.a, row.r, row.b].filter(Boolean);
      const vis = await ex.guard(items, ex.config.uiActAs || null);
      if (vis.filter(Boolean).length === items.length) rows.push(row);
    }
    const ids = rows.flatMap(row => [row.a, row.b].filter(Boolean).map(i => i.id));
    const items = rows.flatMap(row => [row.a, row.r, row.b].filter(Boolean));
    return {
      understood: true, plan, cypher: r.cypher, rows, ids, items,
      answer: plan.kind === 'count'
        ? `${r.count}${r.truncated ? '+' : ''} ${plan.type}${r.count === 1 ? '' : 's'}.`
        : `${rows.length} ${plan.type}${rows.length === 1 ? '' : 's'} found.`,
      readOnly: true,
    };
  }
  if (plan.kind === 'neighbours') {
    const s = await findByName(ex, plan.name, graph);
    if (!s) return { understood: true, plan, answer: `I couldn't find "${plan.name}".`, ids: [], items: [], missing: true, readOnly: true };
    const ids = [s.id];
    for (const l of graph.links) {
      if (l.s === s.id) ids.push(l.t);
      else if (l.t === s.id) ids.push(l.s);
    }
    const uniq = [...new Set(ids)];
    return {
      understood: true, plan, ids: uniq,
      answer: `${s.label} is directly connected to ${uniq.length - 1} thing${uniq.length === 2 ? '' : 's'}.`,
      readOnly: true,
    };
  }
  if (plan.kind === 'path') {
    const a = await findByName(ex, plan.from, graph);
    const c = await findByName(ex, plan.to, graph);
    if (!a || !c) {
      const missing = !a ? plan.from : plan.to;
      return { understood: true, plan, answer: `I couldn't find "${missing}".`, ids: [], missing: true, readOnly: true };
    }
    const r = await ex.core.findPaths(ex.service, { fromId: a.id, toId: c.id, mode: 'shortest', maxHops: 6 }, items => ex.guard(items, ex.config.uiActAs || null), ex.config.principal);
    return {
      understood: true, plan, ids: (r.items || []).map(i => i.id), items: r.items || [],
      answer: r.found ? `${a.label} and ${c.label} are connected in ${r.paths?.[0]?.hops ?? r.shortest?.hops ?? r.paths?.[0]?.linkIds?.length ?? '?'} step(s).` : `No connection within 6 steps between ${a.label} and ${c.label}.`,
      readOnly: true,
    };
  }
  if (plan.kind === 'top') {
    const r = await ex.algo.run({ algo: 'degree', scope: { kind: 'all' } }, { principal: ex.config.principal, actAs: ex.config.uiActAs || null });
    const cand = Object.entries(r.values || {})
      .filter(([id]) => !plan.type || graph.nodes.find(n => n.id === id)?.type === plan.type)
      .sort((x, y) => y[1] - x[1])
      .slice(0, plan.n);
    const items = cand.map(([id]) => graph.nodes.find(n => n.id === id)).filter(Boolean);
    return {
      understood: true, plan, ids: items.map(i => i.id),
      values: r.values, metric: 'degree', encode: 'size-color',
      answer: items.length ? `Most connected: ${items.map(i => `${i.label} (${r.values[i.id]})`).join(', ')}.` : 'Nothing to rank.',
      readOnly: true,
    };
  }
  return { understood: false, plan, answer: 'Sorry, I could not answer that.', ids: [], readOnly: true };
}

async function answerWithRules(ex, question, graph, visibleIds) {
  const plan = parseAsk(question, { types: graph.types, fields: graph.fields });
  if (!plan.ok) {
    return { status: 200, body: { understood: false, plan, answer: plan.answer, nodeIds: [], linkIds: [], ids: [], readOnly: true, mode: 'rules' } };
  }
  if (plan.family === 'classic') {
    // Classic Ask looks at everything the viewer may see, matching studio Ask.
    const whole = visibleIds ? await visibleGraph(ex) : graph;
    const classicPlan = interpret(question, { types: whole.types, fields: whole.fields }) || plan;
    if ((classicPlan.kind === 'count' || classicPlan.kind === 'query') && classicPlan.type) {
      const subject = subjectOf(ex);
      if (ex.studio?.engine && subject) {
        const allowed = await ex.studio.engine.decide({ subject, action: 'query', entity: classicPlan.type, env: { via: 'ui' } });
        if (!allowed.allow) return fail(403, `Your access rules do not allow asking about ${classicPlan.type}s.`);
      }
    }
    const out = await answerClassic(ex, classicPlan, whole);
    return { status: 200, body: { ...out, nodeIds: out.ids || [], linkIds: [], readOnly: true, mode: 'rules' } };
  }
  const result = runAnalytics(plan, graph, { labels: graph.labels, types: graph.types });
  return {
    status: 200,
    body: {
      ...result,
      ids: result.nodeIds || [],
      readOnly: true,
      mode: 'rules',
    },
  };
}

export function askSettings(env = process.env) {
  const cfg = ollamaConfig(env);
  return {
    mode: resolveAskMode(null, env),
    modes: ['rules', 'local', 'auto'],
    ollamaUrl: cfg.url,
    model: cfg.model,
    timeoutMs: cfg.timeoutMs,
    readOnly: true,
  };
}

export async function handleNlAsk(ex, body = {}) {
  const question = String(body?.question || '').trim();
  if (!question && !body?.plan) return fail(400, 'Ask a question first.');
  const visibleIds = Array.isArray(body?.ids) ? body.ids.map(String).slice(0, 20000) : null;
  const graph = await visibleGraph(ex, { ids: visibleIds });
  const mode = resolveAskMode(body?.mode);
  const rulesGraph = graph;

  if (mode === 'rules' && !body?.plan) return answerWithRules(ex, question, rulesGraph, visibleIds);

  const whole = visibleIds ? await visibleGraph(ex) : graph;
  const write = parseAsk(question || 'edited plan', { types: whole.types, fields: whole.fields });
  if (question && write.kind === 'write') {
    return { status: 200, body: { understood: false, plan: write, answer: write.answer, nodeIds: [], linkIds: [], ids: [], readOnly: true, mode } };
  }

  try {
    const local = await answerWithLocalModel(ex, {
      question,
      graph: whole,
      plan: body?.plan || null,
      fetchImpl: ex.askFetch || fetch,
      config: ollamaConfig(),
    });
    if (local.ok) {
      const result = local.result || {};
      return {
        status: 200,
        body: {
          ...result,
          understood: result.understood !== false,
          plan: local.plan,
          query: local.query,
          cypher: local.compiled?.cypher || local.query,
          compiled: { engine: local.compiled?.engine, dialect: local.compiled?.dialect },
          explanation: local.plan?.explanation || result.answer,
          ids: result.ids || result.nodeIds || [],
          nodeIds: result.nodeIds || result.ids || [],
          linkIds: result.linkIds || [],
          mode: 'local',
          readOnly: true,
        },
      };
    }
    if (mode === 'auto') {
      const fallback = await answerWithRules(ex, question, rulesGraph, visibleIds);
      fallback.body.fallback = { from: 'local', code: local.code || 'error', error: local.error };
      fallback.body.mode = 'auto';
      return fallback;
    }
    return {
      status: 200,
      body: {
        understood: false,
        answer: local.error || 'The local model could not plan that question.',
        plan: local.plan || null,
        code: local.code || 'local_failed',
        nodeIds: [], linkIds: [], ids: [],
        mode: 'local',
        readOnly: true,
      },
    };
  } catch (e) {
    if (mode === 'auto') {
      const fallback = await answerWithRules(ex, question, rulesGraph, visibleIds);
      fallback.body.fallback = { from: 'local', code: e.code || 'error', error: e.message };
      fallback.body.mode = 'auto';
      return fallback;
    }
    return {
      status: 200,
      body: {
        understood: false,
        answer: e.message || 'The local model is not available.',
        code: e.code || 'local_failed',
        nodeIds: [], linkIds: [], ids: [],
        mode: 'local',
        readOnly: true,
      },
    };
  }
}
