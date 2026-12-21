// K-shortest simple paths (Yen's algorithm) and constrained path search for Explore.
// Cost is hop count unless a weight property is set, matching Analyze shortest_path:
// a finite numeric link property is the edge cost, otherwise the edge costs 1.
// Written for this view; no third-party path-search code is copied here.

const WRONG = typeof process !== 'undefined' && process.env?.PATHS_IMPL === 'wrong';

const asList = v => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v]).map(String).filter(Boolean);
const asSet = v => {
  const list = asList(v);
  return list.length ? new Set(list) : null;
};

export function linkCost(link, weightProperty) {
  if (WRONG || !weightProperty) return 1;
  const w = Number(link?.properties?.[weightProperty] ?? link?.w);
  return Number.isFinite(w) ? w : 1;
}

function pathKey(nodeIds) {
  return nodeIds.join('\0');
}

function comparePaths(a, b) {
  return a.cost - b.cost || a.hops - b.hops || pathKey(a.nodeIds).localeCompare(pathKey(b.nodeIds));
}

class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(item) {
    const a = this.a; a.push(item); let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (compareHeap(a[p], item) <= 0) break;
      a[i] = a[p]; i = p;
    }
    a[i] = item;
  }
  pop() {
    const a = this.a; if (!a.length) return null;
    const top = a[0], last = a.pop();
    if (!a.length) return top;
    let i = 0;
    for (;;) {
      let c = i * 2 + 1; if (c >= a.length) break;
      if (c + 1 < a.length && compareHeap(a[c + 1], a[c]) < 0) c++;
      if (compareHeap(last, a[c]) <= 0) break;
      a[i] = a[c]; i = c;
    }
    a[i] = last; return top;
  }
}
function compareHeap(x, y) {
  return x.cost - y.cost || x.hops - y.hops || (x.node < y.node ? -1 : x.node > y.node ? 1 : 0) || x.mask - y.mask;
}

export function normalizePathConstraints(opts = {}) {
  const allowed = WRONG ? null : asSet(opts.allowedLinkTypes ?? opts.linkTypes);
  const blocked = WRONG ? null : asSet(opts.blockedLinkTypes);
  const mustPass = WRONG ? [] : [...new Set(asList(opts.mustPass ?? opts.mustPassNodes))];
  const avoid = WRONG ? [] : [...new Set(asList(opts.avoid ?? opts.avoidNodes))];
  return { allowed, blocked, mustPass, avoid };
}

export function linkAllowed(link, { allowed, blocked }) {
  const type = String(link?.type ?? '');
  if (allowed && !allowed.has(type)) return false;
  if (blocked && blocked.has(type)) return false;
  return true;
}

function maskFor(mustIndex, nodeId, mask) {
  const bit = mustIndex.get(nodeId);
  return bit == null ? mask : (mask | (1 << bit));
}

function buildAdjacency(links, { directed, allowed, blocked, avoid, from, to, weightProperty }) {
  const banned = new Set(avoid.filter(id => id !== from && id !== to));
  const adj = new Map();
  const add = (u, v, link, weight) => {
    if (!adj.has(u)) adj.set(u, new Map());
    const m = adj.get(u), prev = m.get(v);
    if (!prev || weight < prev.weight || (weight === prev.weight && link.id < prev.linkId)) {
      m.set(v, { id: v, linkId: link.id, weight, type: link.type });
    }
  };
  for (const link of links) {
    if (!link || link.fromId === link.toId) continue;
    if (!linkAllowed(link, { allowed, blocked })) continue;
    if (banned.has(link.fromId) || banned.has(link.toId)) continue;
    const w = linkCost(link, weightProperty);
    const undirected = !directed || link.directed === false;
    add(link.fromId, link.toId, link, w);
    if (undirected) add(link.toId, link.fromId, link, w);
  }
  const out = new Map();
  for (const [u, m] of adj) out.set(u, [...m.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)));
  return { adj: out, banned };
}

function neighborsOf(adj, u) {
  return adj.get(u) || [];
}

/** Cheapest simple path from `from` to `to` that visits every must-pass node, hops <= maxHops. */
export function shortestConstrainedPath(graph, opts = {}) {
  const from = String(opts.from ?? ''), to = String(opts.to ?? '');
  const maxHops = Math.max(1, Math.min(8, Number(opts.maxHops) || 8));
  const directed = !!opts.directed;
  const weightProperty = WRONG ? null : (opts.weightProperty ? String(opts.weightProperty) : null);
  const { allowed, blocked, mustPass, avoid } = normalizePathConstraints(opts);
  const bannedNodes = new Set(asList(opts.bannedNodes));
  const bannedEdges = opts.bannedEdges instanceof Set ? opts.bannedEdges : new Set(asList(opts.bannedEdges));
  const links = Array.isArray(graph?.links) ? graph.links : [];
  const { adj, banned } = buildAdjacency(links, { directed, allowed, blocked, avoid, from, to, weightProperty });
  for (const id of bannedNodes) banned.add(id);

  const required = mustPass.filter(id => id !== from && id !== to);
  if (required.some(id => banned.has(id) || avoid.includes(id))) return null;
  if (banned.has(from) || banned.has(to)) return null;
  if (required.length > 8) return null;

  const mustIndex = new Map(required.map((id, i) => [id, i]));
  const fullMask = required.length ? (1 << required.length) - 1 : 0;
  const startMask = maskFor(mustIndex, from, 0);
  if (from === to) {
    return startMask === fullMask ? { nodeIds: [from], linkIds: [], hops: 0, cost: 0 } : null;
  }

  const heap = new MinHeap();
  const best = new Map();
  const startKey = `${from}|${startMask}|0`;
  best.set(startKey, 0);
  heap.push({ node: from, mask: startMask, hops: 0, cost: 0, nodeIds: [from], linkIds: [] });

  while (heap.size) {
    const cur = heap.pop();
    const key = `${cur.node}|${cur.mask}|${cur.hops}`;
    if (best.get(key) !== cur.cost) continue;
    if (cur.node === to && cur.mask === fullMask) {
      return { nodeIds: cur.nodeIds, linkIds: cur.linkIds, hops: cur.hops, cost: cur.cost };
    }
    if (cur.hops >= maxHops) continue;
    const onPath = new Set(cur.nodeIds);
    for (const nb of neighborsOf(adj, cur.node)) {
      if (banned.has(nb.id) && nb.id !== to) continue;
      if (onPath.has(nb.id)) continue;
      if (bannedEdges.has(nb.linkId) || bannedEdges.has(`${cur.node}|${nb.linkId}`)) continue;
      const hops = cur.hops + 1, cost = cur.cost + nb.weight, mask = maskFor(mustIndex, nb.id, cur.mask);
      const nextKey = `${nb.id}|${mask}|${hops}`;
      if (best.has(nextKey) && best.get(nextKey) <= cost) continue;
      best.set(nextKey, cost);
      heap.push({
        node: nb.id, mask, hops, cost,
        nodeIds: [...cur.nodeIds, nb.id],
        linkIds: [...cur.linkIds, nb.linkId],
      });
    }
  }
  return null;
}

/**
 * Yen's loopless k-shortest simple paths, with optional constraints.
 * Returns up to k paths ordered from cheapest to dearest.
 */
export function kShortestPaths(graph, opts = {}) {
  const from = String(opts.from ?? ''), to = String(opts.to ?? '');
  const k = Math.max(1, Math.min(500, Math.trunc(Number(opts.k) || 5)));
  const maxHops = Math.max(1, Math.min(8, Number(opts.maxHops) || 8));
  const first = shortestConstrainedPath(graph, { ...opts, from, to, maxHops });
  if (!first) return { found: false, paths: [], truncated: false, k, maxHops };
  const accepted = [first];
  const candidates = [];
  const seen = new Set([pathKey(first.nodeIds)]);

  for (let n = 1; n < k; n++) {
    const prev = accepted[n - 1];
    for (let i = 0; i < prev.nodeIds.length - 1; i++) {
      const spurNode = prev.nodeIds[i];
      const rootNodes = prev.nodeIds.slice(0, i + 1);
      const rootLinks = prev.linkIds.slice(0, i);
      const rootCost = pathCost(graph, rootLinks, opts.weightProperty);
      const bannedEdges = new Set();
      for (const p of accepted) {
        if (p.nodeIds.length > i && rootNodes.every((id, j) => p.nodeIds[j] === id) && p.linkIds[i]) {
          bannedEdges.add(`${spurNode}|${p.linkIds[i]}`);
        }
      }
      const spur = shortestConstrainedPath(graph, {
        ...opts, from: spurNode, to, maxHops: maxHops - i,
        bannedNodes: rootNodes.slice(0, -1), bannedEdges,
        mustPass: remainingMustPass(opts, rootNodes),
      });
      if (!spur) continue;
      const nodeIds = [...rootNodes.slice(0, -1), ...spur.nodeIds];
      if (new Set(nodeIds).size !== nodeIds.length) continue;
      const linkIds = [...rootLinks, ...spur.linkIds];
      const hops = nodeIds.length - 1;
      if (hops > maxHops) continue;
      const key = pathKey(nodeIds);
      if (seen.has(key)) continue;
      seen.add(key);
      candidates.push({ nodeIds, linkIds, hops, cost: rootCost + spur.cost });
    }
    if (!candidates.length) break;
    candidates.sort(comparePaths);
    accepted.push(candidates.shift());
  }

  let paths = accepted.sort(comparePaths);
  if (WRONG) paths = [...paths].reverse();
  return { found: paths.length > 0, paths, truncated: false, k, maxHops, shortest: paths[0] };
}

function remainingMustPass(opts, rootNodes) {
  const { mustPass } = normalizePathConstraints(opts);
  const seen = new Set(rootNodes);
  return mustPass.filter(id => !seen.has(id));
}

function pathCost(graph, linkIds, weightProperty) {
  const byId = new Map((graph.links || []).map(l => [l.id, l]));
  let cost = 0;
  for (const id of linkIds) cost += linkCost(byId.get(id), WRONG ? null : weightProperty);
  return cost;
}

export function pathSatisfiesConstraints(path, opts = {}) {
  const { allowed, blocked, mustPass, avoid } = normalizePathConstraints(opts);
  const nodes = path?.nodeIds || [];
  const from = nodes[0], to = nodes[nodes.length - 1];
  if (avoid.some(id => id !== from && id !== to && nodes.includes(id))) return false;
  if (mustPass.some(id => !nodes.includes(id))) return false;
  const links = new Map((opts.links || []).map(l => [l.id, l]));
  for (const id of path.linkIds || []) {
    const link = links.get(id);
    if (link && !linkAllowed(link, { allowed, blocked })) return false;
  }
  return true;
}
