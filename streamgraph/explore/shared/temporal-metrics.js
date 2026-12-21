// Temporal metrics for Explore: time-respecting paths, temporal closeness,
// evolving Leiden communities, and burst windows.
// Clocks match playback.js: eventTime, then updatedAt, then properties.date / time / ts.
// Algorithms are written here from published descriptions (Holme & Saramäki 2012;
// Traag, Waltman & van Eck 2019 for Leiden, reused from algorithms.js). No third-party
// temporal-graph or commercial toolkit code is copied.

import { leiden } from './algorithms.js';
import { plotTime } from './playback.js';
import { linkAllowed, normalizePathConstraints } from './paths.js';

const WRONG = typeof process !== 'undefined' && process.env?.TEMPORAL_METRICS_IMPL === 'wrong';

export const TIME_FIELDS = ['eventTime', 'updatedAt', 'properties.date', 'properties.time', 'properties.ts'];
export const MIN_SPREAD_MS = 1000;
export const NO_SPREAD_MESSAGE = 'This dataset has no usable time spread: timed items share one clock, or the clocks differ by less than one second (typical of a single ingest batch). Temporal metrics need a real time range.';
export const NO_TEMPORAL_PATH_MESSAGE = 'No time-respecting path exists between these nodes. Links must be traversed in non-decreasing time order.';

export const BURST_RULE = {
  windows: 12,
  factor: 2,
  minCount: 3,
  text: 'Split [tMin, tMax] into 12 equal windows. Activity is the count of visible nodes and links whose plot time falls in the window. Baseline is the median window count. A window is a burst when its count is at least 3 and at least twice max(baseline, 1).',
};

export const COMMUNITY_WINDOWS = 6;
export const COMMUNITY_SEED = 1;
export const MATCH_JACCARD = 0.5;
export const OVERLAP_SHARE = 0.3;

function parseItems(graph) {
  const nodes = Array.isArray(graph?.nodes) ? graph.nodes : [];
  const links = Array.isArray(graph?.links) ? graph.links : [];
  return { nodes, links };
}

/** Plot clock used by Events: eventTime, else updatedAt, else date/time/ts. */
export function metricTime(it) {
  return plotTime(it);
}

export function timeSpread(items) {
  const times = [];
  for (const it of items || []) {
    const t = metricTime(it);
    if (t != null) times.push(t);
  }
  if (!times.length) return { usable: false, timed: 0, distinct: 0, min: null, max: null, message: (items || []).length ? NO_SPREAD_MESSAGE : 'No visible nodes or links are available for temporal metrics.' };
  let min = times[0], max = times[0];
  const distinct = new Set(times);
  for (const t of times) { if (t < min) min = t; if (t > max) max = t; }
  const usable = distinct.size >= 2 && (max - min) >= MIN_SPREAD_MS;
  return {
    usable,
    timed: times.length,
    distinct: distinct.size,
    min,
    max,
    message: usable ? null : NO_SPREAD_MESSAGE,
  };
}

function hopTime(link, nodesById) {
  const direct = metricTime(link);
  if (direct != null) return direct;
  const to = nodesById.get(link?.toId);
  const from = nodesById.get(link?.fromId);
  return metricTime(to) ?? metricTime(from);
}

function nodeMap(nodes) {
  return new Map((nodes || []).map(n => [String(n.id), n]));
}

function nodesByIdSafe(nodes, id) {
  return (nodes || []).find(n => String(n.id) === String(id));
}

function compareArrival(a, b) {
  return a.time - b.time || a.hops - b.hops || (a.node < b.node ? -1 : a.node > b.node ? 1 : 0);
}

class MinHeap {
  constructor() { this.a = []; }
  get size() { return this.a.length; }
  push(item) {
    const a = this.a; a.push(item); let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (compareArrival(a[p], item) <= 0) break;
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
      if (c + 1 < a.length && compareArrival(a[c + 1], a[c]) < 0) c++;
      if (compareArrival(last, a[c]) <= 0) break;
      a[i] = a[c]; i = c;
    }
    a[i] = last; return top;
  }
}

function maskFor(mustIndex, nodeId, mask) {
  const bit = mustIndex.get(nodeId);
  return bit == null ? mask : (mask | (1 << bit));
}

function buildTemporalAdj(links, nodesById, { directed, allowed, blocked, avoid, from, to }) {
  const banned = new Set((avoid || []).filter(id => id !== from && id !== to));
  const adj = new Map();
  const add = (u, v, link, time) => {
    if (!adj.has(u)) adj.set(u, []);
    adj.get(u).push({ id: v, linkId: link.id, time, type: link.type });
  };
  for (const link of links) {
    if (!link || link.fromId === link.toId) continue;
    if (!linkAllowed(link, { allowed, blocked })) continue;
    if (banned.has(link.fromId) || banned.has(link.toId)) continue;
    const time = hopTime(link, nodesById);
    if (time == null) continue;
    const undirected = !directed || link.directed === false;
    add(link.fromId, link.toId, link, time);
    if (undirected) add(link.toId, link.fromId, link, time);
  }
  for (const list of adj.values()) list.sort((a, b) => a.time - b.time || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0) || (a.linkId < b.linkId ? -1 : 1));
  return { adj, banned };
}

function pathTimes(nodeIds, linkIds, linksById, nodesById) {
  return linkIds.map((id, i) => {
    const link = linksById.get(id);
    const t = hopTime(link, nodesById);
    return { linkId: id, fromId: nodeIds[i], toId: nodeIds[i + 1], time: t };
  });
}

function isNonDecreasing(hops) {
  for (let i = 1; i < hops.length; i++) {
    if (hops[i].time == null || hops[i - 1].time == null) return false;
    if (hops[i].time < hops[i - 1].time) return false;
  }
  return hops.every(h => h.time != null);
}

/**
 * Earliest-arrival time-respecting path. A hop may be taken when its time is
 * greater than or equal to the arrival time at the current node. Equal times
 * are allowed (non-decreasing). Links with no clock are skipped.
 */
export function timeRespectingPath(graph, opts = {}) {
  const { nodes, links } = parseItems(graph);
  const from = String(opts.from ?? ''), to = String(opts.to ?? '');
  const maxHops = Math.max(1, Math.min(8, Number(opts.maxHops) || 8));
  const directed = !!opts.directed;
  const spread = timeSpread([...nodes, ...links]);
  if (!spread.usable) {
    return { found: false, reason: 'no-spread', message: spread.message, path: null, spread };
  }
  const nodesById = nodeMap(nodes);
  const linksById = new Map(links.map(l => [l.id, l]));
  const { allowed, blocked, mustPass, avoid } = normalizePathConstraints(opts);
  if (WRONG) {
    // Wrong: ignore time order and return any hop-shortest walk, even if times go backwards.
    return wrongStaticPath(graph, { from, to, maxHops, directed, allowed, blocked, mustPass, avoid, nodesById, linksById, spread });
  }
  if (!nodesById.has(from) || !nodesById.has(to)) {
    return { found: false, reason: 'missing', message: 'start or end is not on the visible graph', path: null, spread };
  }
  if (from === to) {
    return { found: true, path: { nodeIds: [from], linkIds: [], hops: 0, hopTimes: [], arrival: metricTime(nodesById.get(from)), departure: metricTime(nodesById.get(from)) }, spread };
  }

  const { adj, banned } = buildTemporalAdj(links, nodesById, { directed, allowed, blocked, avoid, from, to });
  const required = mustPass.filter(id => id !== from && id !== to);
  if (required.some(id => banned.has(id) || avoid.includes(id))) {
    return { found: false, reason: 'constraints', message: NO_TEMPORAL_PATH_MESSAGE, path: null, spread };
  }
  const mustIndex = new Map(required.map((id, i) => [id, i]));
  const fullMask = required.length ? (1 << required.length) - 1 : 0;
  const startMask = maskFor(mustIndex, from, 0);

  const heap = new MinHeap();
  const best = new Map();
  heap.push({ node: from, time: -Infinity, hops: 0, mask: startMask, nodeIds: [from], linkIds: [] });
  best.set(`${from}|${startMask}`, -Infinity);

  while (heap.size) {
    const cur = heap.pop();
    const key = `${cur.node}|${cur.mask}`;
    if (best.get(key) !== cur.time) continue;
    if (cur.node === to && cur.mask === fullMask) {
      const hopTimes = pathTimes(cur.nodeIds, cur.linkIds, linksById, nodesById);
      return {
        found: true,
        path: {
          nodeIds: cur.nodeIds,
          linkIds: cur.linkIds,
          hops: cur.hops,
          hopTimes,
          departure: hopTimes[0]?.time ?? null,
          arrival: hopTimes.length ? hopTimes[hopTimes.length - 1].time : cur.time,
        },
        spread,
      };
    }
    if (cur.hops >= maxHops) continue;
    const onPath = new Set(cur.nodeIds);
    for (const nb of adj.get(cur.node) || []) {
      if (banned.has(nb.id) && nb.id !== to) continue;
      if (onPath.has(nb.id)) continue;
      if (nb.time < cur.time) continue;
      const hops = cur.hops + 1;
      const mask = maskFor(mustIndex, nb.id, cur.mask);
      const nextKey = `${nb.id}|${mask}`;
      if (best.has(nextKey) && best.get(nextKey) <= nb.time) continue;
      best.set(nextKey, nb.time);
      heap.push({
        node: nb.id, time: nb.time, hops, mask,
        nodeIds: [...cur.nodeIds, nb.id],
        linkIds: [...cur.linkIds, nb.linkId],
      });
    }
  }
  return { found: false, reason: 'none', message: NO_TEMPORAL_PATH_MESSAGE, path: null, spread };
}

function wrongStaticPath(graph, { from, to, maxHops, directed, allowed, blocked, avoid, nodesById, linksById, spread }) {
  const { links } = parseItems(graph);
  const adj = new Map();
  const add = (u, v, link) => { if (!adj.has(u)) adj.set(u, []); adj.get(u).push({ id: v, linkId: link.id }); };
  for (const link of links) {
    if (!linkAllowed(link, { allowed, blocked })) continue;
    if (avoid.includes(link.fromId) || avoid.includes(link.toId)) continue;
    add(link.fromId, link.toId, link);
    if (!directed || link.directed === false) add(link.toId, link.fromId, link);
  }
  const queue = [{ node: from, nodeIds: [from], linkIds: [] }];
  const seen = new Set([from]);
  while (queue.length) {
    const cur = queue.shift();
    if (cur.node === to) {
      const hopTimes = pathTimes(cur.nodeIds, cur.linkIds, linksById, nodesById);
      return { found: true, path: { nodeIds: cur.nodeIds, linkIds: cur.linkIds, hops: cur.linkIds.length, hopTimes, departure: hopTimes[0]?.time ?? null, arrival: hopTimes.at(-1)?.time ?? null }, spread };
    }
    if (cur.linkIds.length >= maxHops) continue;
    for (const nb of adj.get(cur.node) || []) {
      if (seen.has(nb.id)) continue;
      seen.add(nb.id);
      queue.push({ node: nb.id, nodeIds: [...cur.nodeIds, nb.id], linkIds: [...cur.linkIds, nb.linkId] });
    }
  }
  return { found: false, reason: 'none', message: NO_TEMPORAL_PATH_MESSAGE, path: null, spread };
}

export function pathIsTimeRespecting(path, graph) {
  if (!path?.linkIds?.length) return true;
  const { nodes, links } = parseItems(graph);
  const nodesById = nodeMap(nodes);
  const linksById = new Map(links.map(l => [l.id, l]));
  const hops = path.hopTimes?.length ? path.hopTimes : pathTimes(path.nodeIds, path.linkIds, linksById, nodesById);
  return isNonDecreasing(hops);
}

function earliestArrivals(from, adj, maxHops) {
  const arrival = new Map([[from, -Infinity]]);
  const heap = new MinHeap();
  heap.push({ node: from, time: -Infinity, hops: 0 });
  while (heap.size) {
    const cur = heap.pop();
    if (arrival.get(cur.node) !== cur.time) continue;
    if (cur.hops >= maxHops) continue;
    for (const nb of adj.get(cur.node) || []) {
      if (nb.time < cur.time) continue;
      const prev = arrival.get(nb.id);
      if (prev != null && prev <= nb.time) continue;
      arrival.set(nb.id, nb.time);
      heap.push({ node: nb.id, time: nb.time, hops: cur.hops + 1 });
    }
  }
  return arrival;
}

/**
 * Temporal closeness from earliest-arrival time-respecting paths
 * (Holme & Saramäki, Temporal networks, Phys. Rep. 2012).
 * Distance from i to j is the earliest arrival at j minus the graph tMin,
 * floored at 1 ms so a same-instant arrival still counts. Score uses the
 * Wasserman–Faust form on those temporal distances.
 */
export function temporalCloseness(graph, opts = {}) {
  const { nodes, links } = parseItems(graph);
  const ids = nodes.map(n => String(n.id));
  const spread = timeSpread([...nodes, ...links]);
  if (!spread.usable) {
    return { found: false, reason: 'no-spread', message: spread.message, values: {}, spread, algo: 'temporal_closeness' };
  }
  if (WRONG) {
    // Wrong: later clocks score higher, ignoring reachability through time-respecting paths.
    const values = Object.fromEntries(ids.map(id => [id, metricTime(nodesByIdSafe(nodes, id)) || 0]));
    return { found: true, values, spread, algo: 'temporal_closeness', message: null };
  }
  const directed = !!opts.directed;
  const maxHops = Math.max(1, Math.min(12, Number(opts.maxHops) || 8));
  const nodesById = nodeMap(nodes);
  const { adj } = buildTemporalAdj(links, nodesById, { directed, allowed: null, blocked: null, avoid: [], from: null, to: null });
  const n = ids.length;
  const values = {};
  const t0 = spread.min;
  for (const s of ids) {
    const arrival = earliestArrivals(s, adj, maxHops);
    let reached = 1, sum = 0;
    const span = Math.max(1, spread.max - spread.min);
    for (const t of ids) {
      if (t === s) continue;
      const at = arrival.get(t);
      if (at == null || at === -Infinity) continue;
      // Duration from the graph start, scaled by the observed time span so scores stay readable.
      const dist = Math.max(1 / span, (at - t0) / span);
      sum += dist;
      reached++;
    }
    values[s] = reached > 1 && n > 1 && sum > 0 ? ((reached - 1) / (n - 1)) * ((reached - 1) / sum) : 0;
  }
  return { found: true, values, spread, algo: 'temporal_closeness', message: null, level: 'node', kind: 'numeric' };
}

function snapshotAt(nodes, links, cut) {
  const keepNode = nodes.filter(n => {
    const t = metricTime(n);
    return t == null || t <= cut;
  });
  const ids = new Set(keepNode.map(n => String(n.id)));
  const keepLinks = links.filter(l => {
    if (!ids.has(String(l.fromId)) || !ids.has(String(l.toId))) return false;
    const t = metricTime(l);
    return t == null || t <= cut;
  });
  return {
    nodes: keepNode.map(n => String(n.id)),
    links: keepLinks.map(l => ({ id: l.id, s: String(l.fromId), t: String(l.toId), directed: l.directed !== false })),
  };
}

function communitiesOf(values) {
  const groups = new Map();
  for (const [id, c] of Object.entries(values || {})) {
    const key = String(c);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(id);
  }
  return [...groups.entries()].map(([id, members]) => ({ id, members: members.sort() })).sort((a, b) => b.members.length - a.members.length || a.id.localeCompare(b.id));
}

function jaccard(a, b) {
  const A = new Set(a), B = new Set(b);
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  const union = A.size + B.size - inter;
  return union ? inter / union : 0;
}

function overlapShare(part, whole) {
  if (!whole.length) return 0;
  const W = new Set(whole);
  let n = 0;
  for (const x of part) if (W.has(x)) n++;
  return n / whole.length;
}

function classifyTransition(prev, next) {
  const events = [];
  const nextHits = next.map(c => ({ ...c, sources: [] }));
  const prevHits = prev.map(c => ({ ...c, targets: [] }));
  for (let i = 0; i < prev.length; i++) {
    for (let j = 0; j < next.length; j++) {
      const sharePrev = overlapShare(next[j].members, prev[i].members);
      const shareNext = overlapShare(prev[i].members, next[j].members);
      if (sharePrev >= OVERLAP_SHARE || shareNext >= OVERLAP_SHARE || jaccard(prev[i].members, next[j].members) >= MATCH_JACCARD) {
        prevHits[i].targets.push(j);
        nextHits[j].sources.push(i);
      }
    }
  }
  for (let i = 0; i < prevHits.length; i++) {
    const targets = prevHits[i].targets;
    if (!targets.length) events.push({ kind: 'disappear', from: [prev[i].id], to: [], members: prev[i].members });
    else if (targets.length > 1) events.push({ kind: 'split', from: [prev[i].id], to: targets.map(j => next[j].id), members: prev[i].members });
  }
  for (let j = 0; j < nextHits.length; j++) {
    const sources = nextHits[j].sources;
    if (!sources.length) events.push({ kind: 'appear', from: [], to: [next[j].id], members: next[j].members });
    else if (sources.length > 1) events.push({ kind: 'merge', from: sources.map(i => prev[i].id), to: [next[j].id], members: next[j].members });
    else if (prevHits[sources[0]].targets.length === 1) {
      const jac = jaccard(prev[sources[0]].members, next[j].members);
      events.push({ kind: jac >= MATCH_JACCARD ? 'persist' : 'persist', from: [prev[sources[0]].id], to: [next[j].id], members: next[j].members, jaccard: jac });
    }
  }
  return events;
}

/**
 * Leiden (seed 1) on cumulative cuts of the visible graph. Untimed items stay
 * present at every cut. Communities are matched across cuts by member overlap.
 */
export function evolvingCommunities(graph, opts = {}) {
  const { nodes, links } = parseItems(graph);
  const spread = timeSpread([...nodes, ...links]);
  if (!spread.usable) {
    return { found: false, reason: 'no-spread', message: spread.message, windows: [], events: [], spread };
  }
  const cutsN = Math.max(2, Math.min(12, Number(opts.windows) || COMMUNITY_WINDOWS));
  const seed = Number(opts.seed) || COMMUNITY_SEED;
  const span = spread.max - spread.min;
  const windows = [];
  for (let i = 1; i <= cutsN; i++) {
    const cut = spread.min + (span * i) / cutsN;
    const snap = snapshotAt(nodes, links, cut);
    const detected = WRONG
      ? { values: Object.fromEntries(snap.nodes.map(id => [id, 0])), count: snap.nodes.length ? 1 : 0 }
      : leiden({ nodes: snap.nodes, links: snap.links }, { seed });
    const comms = communitiesOf(detected.values);
    windows.push({
      index: i,
      cut,
      nodes: snap.nodes.length,
      links: snap.links.length,
      count: comms.length,
      communities: comms,
    });
  }
  const events = [];
  for (let i = 1; i < windows.length; i++) {
    const step = WRONG
      ? windows[i].communities.map(c => ({ kind: 'persist', from: [c.id], to: [c.id], members: c.members }))
      : classifyTransition(windows[i - 1].communities, windows[i].communities);
    events.push({ from: windows[i - 1].index, to: windows[i].index, cut: windows[i].cut, changes: step });
  }
  return { found: true, windows, events, spread, seed, message: null };
}

function median(values) {
  if (!values.length) return 0;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/**
 * Burst windows on the visible graph. See BURST_RULE.
 */
export function detectBursts(graph, opts = {}) {
  const { nodes, links } = parseItems(graph);
  const items = [...nodes, ...links];
  const spread = timeSpread(items);
  if (!spread.usable) {
    return { found: false, reason: 'no-spread', message: spread.message, windows: [], bursts: [], items: [], spread, rule: BURST_RULE };
  }
  const nWin = Math.max(4, Math.min(24, Number(opts.windows) || BURST_RULE.windows));
  const span = spread.max - spread.min;
  const width = span / nWin;
  const windows = Array.from({ length: nWin }, (_, i) => ({
    index: i,
    start: spread.min + i * width,
    end: i === nWin - 1 ? spread.max : spread.min + (i + 1) * width,
    count: 0,
    itemIds: [],
  }));
  for (const it of items) {
    const t = metricTime(it);
    if (t == null) continue;
    let idx = Math.floor((t - spread.min) / width);
    if (idx >= nWin) idx = nWin - 1;
    if (idx < 0) idx = 0;
    windows[idx].count++;
    windows[idx].itemIds.push(it.id);
  }
  const baseline = median(windows.map(w => w.count));
  const bursts = [];
  for (const w of windows) {
    const threshold = BURST_RULE.factor * Math.max(baseline, 1);
    const hit = WRONG ? w.count > 0 : (w.count >= BURST_RULE.minCount && w.count >= threshold);
    w.burst = hit;
    w.baseline = baseline;
    w.threshold = threshold;
    if (hit) bursts.push(w);
  }
  const itemIds = [...new Set(bursts.flatMap(w => w.itemIds))];
  return {
    found: true,
    windows,
    bursts,
    items: itemIds,
    baseline,
    spread,
    rule: BURST_RULE,
    message: bursts.length ? null : 'No burst windows: no time window is at least twice the median activity and at least 3 items.',
  };
}

export function collectMetricItems(nodes, links) {
  return { nodes: nodes || [], links: links || [] };
}
