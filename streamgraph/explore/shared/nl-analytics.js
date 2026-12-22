// Natural-language analytics for Explore Ask.
// Parsing is deterministic (no model). Execution calls the same Analyze,
// insight, and motif functions the panels use, so the numbers cannot drift.
// Read-only: this module never writes graph data.
// NL_ANALYTICS_IMPL=wrong ranks the opposite nodes, invents bridges, and
// drops the numeric explanation so the suite fails.

import { interpret, matchType } from '../server/nl/rules.js';
import { runAlgorithm, leiden, betweenness } from './algorithms.js';
import { surfaceInsights } from './insights.js';
import { findMotifs, motifHighlight, MOTIF_TYPES } from './motifs.js';

const WRONG = typeof process !== 'undefined' && process.env?.NL_ANALYTICS_IMPL === 'wrong';

const words = s => String(s || '').replace(/[?!.]+$/, '').trim();
const WRITE_RE = /\b(delete|remove|drop|create|merge|insert|upsert|update|write|detach|set\s+\w+|add\s+(?:a\s+)?(?:node|link|edge))\b/i;

export const CENTRALITY = {
  degree: 'degree',
  betweenness: 'betweenness',
  closeness: 'closeness',
  eigenvector: 'eigenvector',
  clustering: 'clustering',
  'clustering coefficient': 'clustering',
  pagerank: 'pagerank',
  'page rank': 'pagerank',
};

export const ASK_EXAMPLES = [
  'how many customers',
  'show customers where city is Boston',
  'path from Ada to Trail Shoe',
  'who is connected to Ada',
  'top 10 most connected',
  'highest betweenness nodes',
  'highest-betweenness bridges between community A and B',
  'bridges',
  'outliers',
  'dense clusters',
  'hubs',
  'triangles',
  'top 5 nodes by closeness',
  'graph density',
];

function fmtNum(v) {
  if (!Number.isFinite(v)) return String(v);
  if (Math.abs(v) >= 100 || Number.isInteger(v)) return String(Math.round(v * 1000) / 1000);
  return v.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
}

function labelOf(id, labels) {
  if (!labels) return id;
  if (typeof labels === 'function') return labels(id) || id;
  return labels[id] || id;
}

function topN(values, n, { reverse = false } = {}) {
  const rows = Object.entries(values || {});
  rows.sort((a, b) => (reverse ? a[1] - b[1] : b[1] - a[1]) || (a[0] < b[0] ? -1 : 1));
  return rows.slice(0, Math.max(1, n));
}

function algoInput(graph) {
  return {
    nodes: graph.nodes.map(n => (typeof n === 'string' ? n : n.id)),
    links: (graph.links || []).map((l, i) => ({
      id: l.id || `e${i}`,
      s: String(l.s ?? l.source ?? l.fromId ?? ''),
      t: String(l.t ?? l.target ?? l.toId ?? ''),
      directed: l.directed !== false,
    })),
  };
}

function nodeMeta(graph) {
  const byId = new Map();
  for (const raw of graph.nodes || []) {
    if (typeof raw === 'string') byId.set(raw, { id: raw, type: '', label: raw });
    else byId.set(String(raw.id), { id: String(raw.id), type: raw.type || '', label: raw.label || raw.id });
  }
  return byId;
}

function typesOf(graph, extra = []) {
  const types = new Set(extra);
  for (const raw of graph.nodes || []) if (raw && typeof raw === 'object' && raw.type) types.add(raw.type);
  return [...types];
}

function centralityName(text) {
  const t = String(text || '').toLowerCase().replace(/[_-]+/g, ' ').trim();
  return CENTRALITY[t] || null;
}

function motifId(text) {
  const t = String(text || '').toLowerCase().replace(/[_-]+/g, ' ').trim();
  if (/^(triangles?|closed triples?)$/.test(t)) return 'triangle';
  if (/^(open triads?|wedges?)$/.test(t)) return 'open-triad';
  if (/^stars?$/.test(t)) return 'star';
  if (/^hubs?$/.test(t)) return 'hub';
  if (/^squares?|4[- ]cycles?$/.test(t)) return 'square';
  if (/^feed[- ]forward(?: loops?)?$/.test(t)) return 'feed-forward';
  if (/^directed(?: 3[- ]?)?cycles?$/.test(t)) return 'directed-cycle';
  if (/^chains?$/.test(t)) return 'chain';
  if (/^motifs?$/.test(t)) return 'all';
  return MOTIF_TYPES.find(m => m.id === t || m.name.toLowerCase() === t)?.id || null;
}

/** Parse a question into a classic Ask plan, an analytics plan, or a clear failure. */
export function parseAsk(question, { types = [], fields = {} } = {}) {
  const q = words(question);
  if (!q) return { ok: false, kind: 'empty', answer: 'Type a question first.' };
  if (WRITE_RE.test(q)) {
    return { ok: false, kind: 'write', answer: 'Ask is read-only. Questions cannot write, delete, or change data.' };
  }

  let m;
  if ((m = /^(?:what(?:'s| is)? |show )?(?:the )?(?:graph )?density$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'density' };
  }
  if ((m = /^(?:what(?:'s| is)? |show )?(?:the )?(?:average )?clustering(?: coefficient)?$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'clustering-summary' };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?(?:highest[- ]betweenness |top (\d+) )?bridges?(?: nodes?)?(?: between (?:community |type )?(.+?) and (?:community |type )?(.+))?$/i.exec(q))
    || (m = /^highest[- ]betweenness bridges?(?: between (?:community |type )?(.+?) and (?:community |type )?(.+))?$/i.exec(q))) {
    const n = m[1] && /^\d+$/.test(m[1]) ? Number(m[1]) : 8;
    const a = m[2] || m[1];
    const b = m[3] || m[2];
    const between = !!(a && b && !/^\d+$/.test(String(a)));
    return {
      ok: true, family: 'analytics', kind: between ? 'bridges-between' : 'bridges',
      n, communityA: between ? a : null, communityB: between ? b : null,
      rankBetweenness: /betweenness/i.test(q) || between,
    };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?(?:articulation points?|cut vertices)$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'bridges', n: 20, rankBetweenness: false };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?outliers?$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'outliers' };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?dense clusters?$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'clusters' };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?communities$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'communities' };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?(?:top (\d+) )?(triangles?|open triads?|stars?|hubs?|squares?|feed[- ]forward(?: loops?)?|directed(?: 3[- ]?)?cycles?|chains?|motifs?)$/i.exec(q))) {
    return { ok: true, family: 'analytics', kind: 'motifs', motif: motifId(m[2]), n: Number(m[1] || 8) };
  }
  if ((m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?highest[- ](degree|betweenness|closeness|eigenvector|clustering|page[- ]?rank)(?: (\w+)| nodes?| things?)?$/i.exec(q))
    || (m = /^(?:which |what |show |find |list )?(?:are )?(?:the )?(?:top (\d+) )?(\w+) by (degree|betweenness|closeness|eigenvector|clustering(?: coefficient)?|page[- ]?rank)$/i.exec(q))
    || (m = /^(?:top(?: (\d+))? )?(?:nodes?|things?) by (degree|betweenness|closeness|eigenvector|clustering(?: coefficient)?|page[- ]?rank)$/i.exec(q))) {
    const metric = [m[1], m[2], m[3]].map(centralityName).find(Boolean);
    const n = Number((m[1] && /^\d+$/.test(m[1]) ? m[1] : null) || 5);
    const typeWord = [m[2], m[3]].find(w => w && !centralityName(w) && !/^\d+$/.test(w) && !/^(nodes?|things?)$/i.test(w)) || null;
    if (metric) {
      const type = typeWord ? matchType(typeWord.replace(/s$/, ''), types) || matchType(typeWord, types) : null;
      if (typeWord && !type) return { ok: false, kind: 'missing-type', answer: `I couldn't find a type named "${typeWord}". Known types: ${types.join(', ') || 'none'}.` };
      return { ok: true, family: 'analytics', kind: 'centrality', metric, n, type };
    }
  }

  const classic = interpret(q, { types, fields });
  if (classic) {
    if ((classic.kind === 'count' || classic.kind === 'query') && classic.type && types.length && !types.includes(classic.type)) {
      return { ok: false, kind: 'missing-type', answer: `I couldn't find a type named "${classic.type}". Known types: ${types.join(', ')}.` };
    }
    return { ok: true, family: 'classic', ...classic };
  }

  const typeGuess = /^(?:how many|show|list|find|which|what)(?: me)?(?: all)?(?: the)? (\w+)/i.exec(q);
  if (typeGuess && types.length && !matchType(typeGuess[1], types) && !/^(bridges?|outliers?|hubs?|triangles?|motifs?|clusters?|communities)$/i.test(typeGuess[1])) {
    return { ok: false, kind: 'missing-type', answer: `I couldn't find a type named "${typeGuess[1]}". Known types: ${types.join(', ')}.` };
  }
  return {
    ok: false,
    kind: 'unknown',
    answer: `I could not read that question. Try ${ASK_EXAMPLES.slice(0, 6).map(s => `"${s}"`).join(', ')}, or an analytics question such as "highest betweenness nodes" or "bridges between community A and B".`,
  };
}

function communitiesOf(input) {
  const membership = leiden(input, { seed: 1 }).values;
  const groups = new Map();
  for (const id of input.nodes) {
    const c = membership[id];
    if (!groups.has(c)) groups.set(c, []);
    groups.get(c).push(id);
  }
  return { membership, groups };
}

function resolveCommunity(name, { groups, meta, types }) {
  const raw = words(name).replace(/^community\s+/i, '').replace(/^type\s+/i, '');
  if (/^\d+$/.test(raw) && groups.has(Number(raw))) {
    return { id: `leiden:${raw}`, label: `community ${raw}`, members: groups.get(Number(raw)) };
  }
  if (/^[A-Za-z]$/.test(raw)) {
    const idx = raw.toUpperCase().charCodeAt(0) - 65;
    if (groups.has(idx)) return { id: `leiden:${idx}`, label: `community ${raw.toUpperCase()} (${idx})`, members: groups.get(idx) };
  }
  const type = matchType(raw, types);
  if (type) {
    const members = [...meta.values()].filter(n => n.type === type).map(n => n.id);
    if (members.length) return { id: `type:${type}`, label: type, members };
  }
  const available = [...groups.keys()].sort((a, b) => a - b).map(c => `community ${c}`).join(', ');
  const typeList = types.length ? `; types: ${types.join(', ')}` : '';
  return { error: `I couldn't find community or type "${name}". Available: ${available || 'none'}${typeList}.` };
}

function connectingBridges(insights, membersA, membersB) {
  const a = new Set(membersA), b = new Set(membersB);
  const crosses = (ids) => ids.some(id => a.has(id)) && ids.some(id => b.has(id));
  const nodes = insights.bridges.nodes.filter(item => {
    if (a.has(item.id) || b.has(item.id)) return true;
    return false;
  }).filter(item => {
    const neigh = insights.graph.links.filter(l => l.s === item.id || l.t === item.id);
    const hitsA = a.has(item.id) || neigh.some(l => a.has(l.s) || a.has(l.t));
    const hitsB = b.has(item.id) || neigh.some(l => b.has(l.s) || b.has(l.t));
    return hitsA && hitsB;
  });
  const links = insights.bridges.links.filter(item => crosses(item.nodeIds));
  return { nodes, links };
}

function encodeResult({ nodeIds = [], linkIds = [], values = null, metric = null, encode = null }) {
  return {
    nodeIds: [...new Set(nodeIds)],
    linkIds: [...new Set(linkIds)],
    values,
    metric,
    encode: encode || (values ? 'size-color' : 'highlight'),
  };
}

function explainTop(metric, rows, labels, extra = '') {
  if (!rows.length) return `No nodes to rank by ${metric}.`;
  const list = rows.map(([id, v]) => `${labelOf(id, labels)} (${fmtNum(v)})`).join(', ');
  return `Highest ${metric}: ${list}.${extra ? ` ${extra}` : ''}`;
}

/** Run an analytics plan on an already access-filtered graph. */
export function runAnalytics(plan, graph, { labels = null, types = [], wrong = WRONG } = {}) {
  const input = algoInput(graph);
  const meta = nodeMeta(graph);
  const knownTypes = typesOf(graph, types);
  const lab = id => labelOf(id, labels) || meta.get(id)?.label || id;
  if (!input.nodes.length) {
    return { understood: true, plan, answer: 'Nothing is visible to analyse.', ...encodeResult({}), readOnly: true };
  }

  if (wrong) {
    const lowest = topN(runAlgorithm('betweenness', input).values, plan.n || 5, { reverse: true });
    return {
      understood: true,
      plan,
      answer: 'Wrong: analytics ranking is reversed and the explanation has no numbers.',
      ...encodeResult({ nodeIds: lowest.map(([id]) => id) }),
      readOnly: true,
    };
  }

  if (plan.kind === 'centrality') {
    const result = runAlgorithm(plan.metric, input);
    let values = result.values;
    if (plan.type) {
      values = Object.fromEntries(Object.entries(values).filter(([id]) => meta.get(id)?.type === plan.type));
    }
    const rows = topN(values, plan.n || 5);
    const extra = result.approximate ? `Betweenness was sampled from ${result.samples} sources.` : '';
    return {
      understood: true, plan,
      answer: explainTop(plan.metric, rows, lab, extra),
      values: result.values,
      metric: plan.metric,
      algo: result,
      ...encodeResult({ nodeIds: rows.map(([id]) => id), values: result.values, metric: plan.metric }),
      readOnly: true,
    };
  }

  if (plan.kind === 'density' || plan.kind === 'clustering-summary') {
    const result = runAlgorithm('clustering', input);
    const answer = plan.kind === 'density'
      ? `Graph density is ${fmtNum(result.density)} on ${input.nodes.length} nodes and ${input.links.length} links (undirected simple graph). Average clustering coefficient is ${fmtNum(result.average)}; transitivity is ${fmtNum(result.transitivity)}.`
      : `Average clustering coefficient is ${fmtNum(result.average)}; transitivity is ${fmtNum(result.transitivity)}; density is ${fmtNum(result.density)}.`;
    return {
      understood: true, plan, answer,
      values: result.values, metric: 'clustering', algo: result,
      ...encodeResult({ nodeIds: input.nodes, values: result.values, metric: 'clustering' }),
      readOnly: true,
    };
  }

  if (plan.kind === 'communities') {
    const { groups } = communitiesOf(input);
    const parts = [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([c, members]) => `community ${c} (${members.length} nodes, e.g. ${members.slice(0, 2).map(lab).join(', ')})`);
    return {
      understood: true, plan,
      answer: parts.length ? `Leiden found ${parts.length} communities: ${parts.join('; ')}.` : 'No communities.',
      ...encodeResult({ nodeIds: input.nodes }),
      readOnly: true,
    };
  }

  const insights = surfaceInsights({ nodes: input.nodes, links: input.links }, { labels: lab });

  if (plan.kind === 'bridges' || plan.kind === 'bridges-between') {
    let nodes = insights.bridges.nodes;
    let links = insights.bridges.links;
    let scope = 'the visible graph';
    if (plan.kind === 'bridges-between') {
      const { groups } = communitiesOf(input);
      const left = resolveCommunity(plan.communityA, { groups, meta, types: knownTypes });
      if (left.error) return { understood: true, plan, answer: left.error, ...encodeResult({}), readOnly: true, missing: true };
      const right = resolveCommunity(plan.communityB, { groups, meta, types: knownTypes });
      if (right.error) return { understood: true, plan, answer: right.error, ...encodeResult({}), readOnly: true, missing: true };
      const hit = connectingBridges(insights, left.members, right.members);
      nodes = hit.nodes;
      links = hit.links;
      scope = `${left.label} and ${right.label}`;
      if (!nodes.length && !links.length) {
        return {
          understood: true, plan,
          answer: `No bridges or articulation points sit between ${left.label} and ${right.label}.`,
          ...encodeResult({}), readOnly: true,
        };
      }
    }
    const bc = betweenness(input, { exactMax: 4000, samples: 256, seed: 1 }).values;
    const rankedNodes = [...nodes].sort((a, b) => (bc[b.id] || 0) - (bc[a.id] || 0) || a.id.localeCompare(b.id)).slice(0, plan.n || 8);
    const nodeIds = [...rankedNodes.map(n => n.id), ...links.flatMap(l => l.nodeIds)];
    const linkIds = links.map(l => l.id);
    const nodeText = rankedNodes.map(n => `${lab(n.id)} (betweenness ${fmtNum(bc[n.id] || 0)}; ${n.explanation})`).join(' ');
    const linkText = links.slice(0, 6).map(l => l.explanation).join(' ');
    const answer = rankedNodes.length || links.length
      ? `Bridges on ${scope}: ${rankedNodes.length} articulation point${rankedNodes.length === 1 ? '' : 's'} and ${links.length} bridge link${links.length === 1 ? '' : 's'}. ${nodeText} ${linkText}`.trim()
      : `No bridges or articulation points on ${scope}.`;
    return {
      understood: true, plan, answer,
      values: bc, metric: 'betweenness',
      ...encodeResult({ nodeIds, linkIds, values: bc, metric: 'betweenness' }),
      readOnly: true,
    };
  }

  if (plan.kind === 'outliers') {
    const items = insights.outliers;
    if (!items.length) return { understood: true, plan, answer: 'No outliers on the visible graph. Outliers need a modified z-score of at least 3.5 on degree or betweenness.', ...encodeResult({}), readOnly: true };
    const answer = `Outliers: ${items.map(item => item.explanation).join(' ')}`;
    return {
      understood: true, plan, answer,
      ...encodeResult({ nodeIds: items.flatMap(i => i.nodeIds), linkIds: items.flatMap(i => i.linkIds) }),
      readOnly: true,
    };
  }

  if (plan.kind === 'clusters') {
    const items = insights.clusters;
    if (!items.length) return { understood: true, plan, answer: 'No dense clusters on the visible graph. A dense cluster needs at least 3 nodes, density 0.5, and 3 internal links.', ...encodeResult({}), readOnly: true };
    const answer = `Dense clusters: ${items.map(item => item.explanation).join(' ')}`;
    return {
      understood: true, plan, answer,
      ...encodeResult({ nodeIds: items.flatMap(i => i.nodeIds), linkIds: items.flatMap(i => i.linkIds) }),
      readOnly: true,
    };
  }

  if (plan.kind === 'motifs') {
    const result = findMotifs({ nodes: input.nodes, links: input.links }, { labels: lab });
    if (plan.motif === 'all') {
      const bits = result.types.map(t => `${t.count} ${t.name.toLowerCase()}${t.count === 1 ? '' : 's'}`);
      const highlight = motifHighlight(result, { typeId: 'triangle', allOfType: true });
      return {
        understood: true, plan,
        answer: `Motifs on ${input.nodes.length} visible nodes: ${bits.join(', ')}. Highlighting triangles.`,
        motifs: result,
        ...encodeResult({ nodeIds: highlight.nodeIds, linkIds: highlight.linkIds }),
        readOnly: true,
      };
    }
    const type = result.types.find(t => t.id === plan.motif);
    if (!type) return { understood: true, plan, answer: `I couldn't find a motif named "${plan.motif}".`, ...encodeResult({}), readOnly: true, missing: true };
    const highlight = motifHighlight(result, { typeId: type.id, allOfType: true });
    const preview = type.instances.slice(0, 3).map(item => item.nodeIds.map(lab).join('–')).join('; ');
    const answer = type.count
      ? `${type.count}${type.truncated ? '+' : ''} ${type.name.toLowerCase()}${type.count === 1 ? '' : 's'} on the visible graph. ${type.explanation}${preview ? ` Examples: ${preview}.` : ''}`
      : `No ${type.name.toLowerCase()}s on the visible graph. ${type.explanation}`;
    return {
      understood: true, plan, answer, motifs: result,
      ...encodeResult({ nodeIds: highlight.nodeIds, linkIds: highlight.linkIds }),
      readOnly: true,
    };
  }

  return { understood: false, plan, answer: 'I could not answer that analytics question.', ...encodeResult({}), readOnly: true };
}

export function answerAsk(question, graph, opts = {}) {
  const types = opts.types || typesOf(graph);
  const plan = parseAsk(question, { types });
  if (!plan.ok) return { understood: false, plan, answer: plan.answer, nodeIds: [], linkIds: [], readOnly: true };
  if (plan.family === 'classic') return { understood: true, plan, classic: true, answer: plan.explanation, readOnly: true };
  return runAnalytics(plan, graph, { ...opts, types });
}
