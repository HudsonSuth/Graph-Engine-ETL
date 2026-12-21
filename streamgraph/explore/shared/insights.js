// Insight surfacing for the Explore drawing: bridges, outliers, and dense clusters.
// Analysis is read-only and runs on the visible graph. Links are treated as
// undirected for connectivity, matching connected components, betweenness, and
// Leiden in algorithms.js. Paths stay directed when the user asks for that.
// Written for this view; no third-party insight code is copied here.

import { betweenness, degree, leiden } from './algorithms.js';

const WRONG = typeof process !== 'undefined' && process.env?.INSIGHTS_IMPL === 'wrong';

export const OUTLIER_Z = 3.5;
export const DENSE_MIN_SIZE = 3;
export const DENSE_MIN_DENSITY = 0.5;
export const DENSE_MIN_EDGES = 3;
export const CLIQUE_MIN_SIZE = 3;

const SUPERNODE_PREFIX = 'sn:';

export function isInsightSupernode(id) {
  return String(id || '').startsWith(SUPERNODE_PREFIX);
}

function nodeId(node) {
  return typeof node === 'string' || typeof node === 'number' ? String(node) : String(node?.id ?? '');
}

function linkEnds(link) {
  return {
    id: link?.id != null ? String(link.id) : null,
    s: String(link?.s ?? link?.source ?? link?.fromId ?? ''),
    t: String(link?.t ?? link?.target ?? link?.toId ?? ''),
  };
}

/** Normalise nodes/links and drop hidden members. Visible supernodes stay as nodes. */
export function visibleInsightGraph(input = {}) {
  const hidden = new Set((input.hiddenIds || []).map(String));
  const nodes = [];
  const seen = new Set();
  for (const raw of input.nodes || []) {
    const id = nodeId(raw);
    if (!id || hidden.has(id) || seen.has(id)) continue;
    seen.add(id);
    nodes.push(id);
  }
  const links = [];
  for (const [i, raw] of (input.links || []).entries()) {
    const { id, s, t } = linkEnds(raw);
    if (!s || !t || s === t || !seen.has(s) || !seen.has(t)) continue;
    links.push({ id: id || `e${i}`, s, t });
  }
  return { nodes, links };
}

function pairKey(a, b) {
  return a < b ? `${a}\0${b}` : `${b}\0${a}`;
}

function adjacency(graph) {
  const adj = new Map(graph.nodes.map(id => [id, []]));
  for (const link of graph.links) {
    adj.get(link.s).push({ to: link.t, id: link.id });
    adj.get(link.t).push({ to: link.s, id: link.id });
  }
  return adj;
}

function componentCount(graph, { dropNode = null, dropLink = null } = {}) {
  const skip = dropNode ? new Set([dropNode]) : null;
  const adj = new Map();
  for (const id of graph.nodes) {
    if (skip?.has(id)) continue;
    adj.set(id, []);
  }
  for (const link of graph.links) {
    if (dropLink && link.id === dropLink) continue;
    if (!adj.has(link.s) || !adj.has(link.t)) continue;
    adj.get(link.s).push(link.t);
    adj.get(link.t).push(link.s);
  }
  const seen = new Set();
  let count = 0;
  for (const id of adj.keys()) {
    if (seen.has(id)) continue;
    count += 1;
    const stack = [id];
    seen.add(id);
    while (stack.length) {
      const u = stack.pop();
      for (const v of adj.get(u)) if (!seen.has(v)) { seen.add(v); stack.push(v); }
    }
  }
  return count;
}

function median(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function mad(values, med) {
  return median(values.map(v => Math.abs(v - med)));
}

function meanAbsDev(values, med) {
  if (!values.length) return 0;
  return values.reduce((sum, v) => sum + Math.abs(v - med), 0) / values.length;
}

/** Iglewicz–Hoaglin modified z-score. Falls back to mean absolute deviation when MAD is 0. */
export function robustZ(value, values) {
  const med = median(values);
  const madVal = mad(values, med);
  if (madVal > 0) return { z: 0.6745 * (value - med) / madVal, median: med, scale: madVal, method: 'mad' };
  const meanAD = meanAbsDev(values, med);
  if (meanAD > 0) return { z: (value - med) / (1.253314 * meanAD), median: med, scale: meanAD, method: 'meanAD' };
  return { z: 0, median: med, scale: 0, method: 'flat' };
}

function labelOf(id, labels) {
  if (!labels) return id;
  if (typeof labels === 'function') return labels(id) || id;
  return labels[id] || id;
}

function fmtNum(v) {
  if (!Number.isFinite(v)) return String(v);
  if (Math.abs(v) >= 100 || Number.isInteger(v)) return String(Math.round(v * 1000) / 1000);
  return v.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
}

function tarjanBridges(graph) {
  const adj = adjacency(graph);
  const disc = new Map(), low = new Map();
  let time = 0;
  const articulation = new Set();
  const bridgeIds = new Set();

  function dfs(u, fromEdge) {
    disc.set(u, time);
    low.set(u, time);
    time += 1;
    let children = 0;
    for (const { to: v, id } of adj.get(u)) {
      if (id === fromEdge) continue;
      if (!disc.has(v)) {
        children += 1;
        dfs(v, id);
        low.set(u, Math.min(low.get(u), low.get(v)));
        if (low.get(v) > disc.get(u)) bridgeIds.add(id);
        if (fromEdge != null && low.get(v) >= disc.get(u)) articulation.add(u);
      } else {
        low.set(u, Math.min(low.get(u), disc.get(v)));
      }
    }
    if (fromEdge == null && children > 1) articulation.add(u);
  }

  for (const id of graph.nodes) if (!disc.has(id)) dfs(id, null);
  return { articulation, bridgeIds };
}

function findBridgesCorrect(graph, labels) {
  const { articulation, bridgeIds } = tarjanBridges(graph);
  const before = componentCount(graph);
  const nodes = [...articulation].sort().map(id => {
    const after = componentCount(graph, { dropNode: id });
    const name = labelOf(id, labels);
    const grouped = isInsightSupernode(id) ? ' supernode' : '';
    return {
      kind: 'bridge-node',
      id,
      nodeIds: [id],
      linkIds: [],
      explanation: `Removing ${name}${grouped} splits the visible graph into ${after} groups (was ${before}).`,
      componentsAfter: after,
    };
  });
  const links = graph.links.filter(link => bridgeIds.has(link.id)).map(link => {
    const after = componentCount(graph, { dropLink: link.id });
    const a = labelOf(link.s, labels), b = labelOf(link.t, labels);
    return {
      kind: 'bridge-link',
      id: link.id,
      nodeIds: [link.s, link.t],
      linkIds: [link.id],
      explanation: `Removing the link between ${a} and ${b} splits the visible graph into ${after} groups (was ${before}).`,
      componentsAfter: after,
    };
  }).sort((a, b) => a.id.localeCompare(b.id));
  return { nodes, links };
}

function findBridgesWrong(graph, labels) {
  // Miss real cut vertices and flag a non-bridge node and link instead.
  const id = graph.nodes[0];
  const nodes = id ? [{
    kind: 'bridge-node',
    id,
    nodeIds: [id],
    linkIds: [],
    explanation: `Wrong: ${labelOf(id, labels)} is treated as a bridge.`,
    componentsAfter: 0,
  }] : [];
  const link = graph.links[0];
  const links = link ? [{
    kind: 'bridge-link',
    id: link.id,
    nodeIds: [link.s, link.t],
    linkIds: [link.id],
    explanation: `Wrong: link ${link.id} is treated as a bridge.`,
    componentsAfter: 0,
  }] : [];
  return { nodes, links };
}

function findOutliersCorrect(graph, labels) {
  const algoInput = { nodes: graph.nodes, links: graph.links.map(l => ({ ...l, directed: false })) };
  const deg = degree(algoInput).values;
  const bc = betweenness(algoInput, { exactMax: 4000, samples: 256, seed: 1 }).values;
  const degVals = graph.nodes.map(id => deg[id] || 0);
  const bcVals = graph.nodes.map(id => bc[id] || 0);
  const findings = [];
  for (const id of graph.nodes) {
    const d = deg[id] || 0, b = bc[id] || 0;
    const dz = robustZ(d, degVals), bz = robustZ(b, bcVals);
    const reasons = [];
    if (Math.abs(dz.z) >= OUTLIER_Z) {
      const dir = dz.z > 0 ? 'above' : 'below';
      reasons.push(`degree ${fmtNum(d)} is ${fmtNum(Math.abs(dz.z))} robust deviations ${dir} the typical ${fmtNum(dz.median)}`);
    }
    if (Math.abs(bz.z) >= OUTLIER_Z) {
      const dir = bz.z > 0 ? 'above' : 'below';
      reasons.push(`betweenness ${fmtNum(b)} is ${fmtNum(Math.abs(bz.z))} robust deviations ${dir} the typical ${fmtNum(bz.median)}`);
    }
    if (!reasons.length) continue;
    findings.push({
      kind: 'outlier',
      id,
      nodeIds: [id],
      linkIds: [],
      degree: d,
      betweenness: b,
      degreeZ: dz.z,
      betweennessZ: bz.z,
      score: Math.max(Math.abs(dz.z), Math.abs(bz.z)),
      explanation: `${labelOf(id, labels)} is unusual: ${reasons.join('; ')}.`,
    });
  }
  return findings.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

function findOutliersWrong(graph, labels) {
  const algoInput = { nodes: graph.nodes, links: graph.links };
  const deg = degree(algoInput).values;
  const vals = graph.nodes.map(id => deg[id] || 0);
  const med = median(vals);
  const typical = graph.nodes.find(id => (deg[id] || 0) === med) || graph.nodes[0];
  if (!typical) return [];
  return [{
    kind: 'outlier',
    id: typical,
    nodeIds: [typical],
    linkIds: [],
    degree: deg[typical] || 0,
    betweenness: 0,
    degreeZ: 0,
    betweennessZ: 0,
    score: 0,
    explanation: `Wrong: ${labelOf(typical, labels)} is flagged even though its degree is typical.`,
  }];
}

function internalStats(members, links) {
  const set = new Set(members);
  const seen = new Set();
  let edges = 0;
  for (const link of links) {
    if (!set.has(link.s) || !set.has(link.t) || link.s === link.t) continue;
    const key = pairKey(link.s, link.t);
    if (seen.has(key)) continue;
    seen.add(key);
    edges += 1;
  }
  const n = members.length;
  const possible = n > 1 ? n * (n - 1) / 2 : 0;
  return { edges, possible, density: possible ? edges / possible : 0 };
}

function neighbourSets(graph) {
  const adj = new Map(graph.nodes.map(id => [id, new Set()]));
  for (const link of graph.links) {
    adj.get(link.s).add(link.t);
    adj.get(link.t).add(link.s);
  }
  return adj;
}

/** Bron–Kerbosch maximal cliques. A clique is the densest possible internal group. */
function maximalCliques(graph, minSize = CLIQUE_MIN_SIZE) {
  const adj = neighbourSets(graph);
  const cliques = [];
  const search = (r, p, x) => {
    if (!p.size && !x.size) {
      if (r.length >= minSize) cliques.push([...r].sort());
      return;
    }
    const pivot = [...p, ...x][0];
    const blocked = adj.get(pivot) || new Set();
    for (const v of [...p]) {
      if (blocked.has(v)) continue;
      const nv = adj.get(v) || new Set();
      search([...r, v], new Set([...p].filter(u => nv.has(u))), new Set([...x].filter(u => nv.has(u))));
      p.delete(v);
      x.add(v);
    }
  };
  search([], new Set(graph.nodes), new Set());
  return cliques;
}

function clusterFinding(id, members, graph, labels, source) {
  const stats = internalStats(members, graph.links);
  const preview = members.slice(0, 2).map(node => labelOf(node, labels)).join(', ');
  return {
    kind: 'cluster',
    id,
    source,
    nodeIds: members,
    linkIds: graph.links.filter(l => members.includes(l.s) && members.includes(l.t)).map(l => l.id),
    size: members.length,
    edges: stats.edges,
    density: stats.density,
    explanation: `${members.length} nodes including ${preview} share ${stats.edges} of ${stats.possible} possible internal links (density ${stats.density.toFixed(2)}).`,
  };
}

function findClustersCorrect(graph, labels) {
  if (graph.nodes.length < DENSE_MIN_SIZE) return [];
  const algoInput = { nodes: graph.nodes, links: graph.links.map(l => ({ ...l, directed: false })) };
  const membership = leiden(algoInput, { seed: 1 }).values;
  const groups = new Map();
  for (const id of graph.nodes) {
    const c = membership[id];
    if (!groups.has(c)) groups.set(c, []);
    groups.get(c).push(id);
  }
  const findings = [];
  const seen = new Set();
  for (const [community, members] of groups) {
    members.sort();
    if (members.length < DENSE_MIN_SIZE) continue;
    const stats = internalStats(members, graph.links);
    if (stats.density < DENSE_MIN_DENSITY || stats.edges < DENSE_MIN_EDGES) continue;
    const key = members.join('\0');
    seen.add(key);
    findings.push(clusterFinding(`cluster:leiden:${community}`, members, graph, labels, 'leiden'));
  }
  maximalCliques(graph).forEach((members, i) => {
    const key = members.join('\0');
    if (seen.has(key)) return;
    seen.add(key);
    findings.push(clusterFinding(`cluster:clique:${i}`, members, graph, labels, 'clique'));
  });
  return findings.sort((a, b) => b.size - a.size || b.density - a.density || a.id.localeCompare(b.id));
}

function findClustersWrong(graph, labels) {
  if (graph.nodes.length < 2) return [];
  const members = graph.nodes.slice(0, 2);
  return [{
    kind: 'cluster',
    id: 'cluster:wrong',
    community: 0,
    nodeIds: members,
    linkIds: [],
    size: members.length,
    edges: 0,
    density: 0,
    explanation: `Wrong: ${members.map(id => labelOf(id, labels)).join(' and ')} are treated as a dense cluster.`,
  }];
}

/**
 * Surface bridges, outliers, and dense clusters on a visible graph.
 * Supernodes are ordinary nodes; hidden members must already be omitted.
 */
export function surfaceInsights(input = {}, { labels = null, wrong = WRONG } = {}) {
  const graph = visibleInsightGraph(input);
  const supernodes = graph.nodes.filter(isInsightSupernode);
  const bridges = wrong ? findBridgesWrong(graph, labels) : findBridgesCorrect(graph, labels);
  const outliers = wrong ? findOutliersWrong(graph, labels) : findOutliersCorrect(graph, labels);
  const clusters = wrong ? findClustersWrong(graph, labels) : findClustersCorrect(graph, labels);
  return {
    graph,
    directed: false,
    supernodes,
    rules: {
      connectivity: 'undirected',
      outliers: `modified z-score |z| >= ${OUTLIER_Z} on degree or betweenness (MAD, or mean absolute deviation when MAD is 0)`,
      clusters: `Leiden communities with at least ${DENSE_MIN_SIZE} nodes, internal density >= ${DENSE_MIN_DENSITY}, and at least ${DENSE_MIN_EDGES} internal links, plus maximal cliques of at least ${CLIQUE_MIN_SIZE} nodes`,
      supernodes: 'visible supernodes are analysed as single nodes; hidden members are left out',
    },
    bridges,
    outliers,
    clusters,
  };
}
