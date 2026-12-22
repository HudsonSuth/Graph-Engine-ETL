// Layout and grouping recommendations for Explore.
// Deterministic rules over the graph currently shown. No model, no network.
// LAYOUT_RECO_IMPL=wrong picks the opposite layout, drops measured values from
// the reason, and recommends grouping that the rules would not choose.

import { leiden } from './algorithms.js';
import { geoOf } from './geo-core.js';
import { plotTime } from './playback.js';
import { LAYOUT_KINDS } from './layouts.js';

const WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_RECO_IMPL === 'wrong';

export const TIME_FIELDS = ['eventTime', 'updatedAt', 'date', 'time', 'ts', 'timestamp', 'signup'];
export const COMMUNITY_SEED = 1;
export const LEIDEN_MAX_NODES = 2500;

const GROUPING_KINDS = ['none', 'hulls', 'group-by', 'supernodes'];

function nodeId(n) {
  return typeof n === 'string' ? n : String(n?.id ?? '');
}

function asNode(raw) {
  if (typeof raw === 'string') return { id: raw, type: '', label: raw, properties: {} };
  return {
    id: String(raw.id),
    type: raw.type || '',
    label: raw.label || raw.id,
    properties: raw.properties || {},
    eventTime: raw.eventTime,
    updatedAt: raw.updatedAt,
    geometry: raw.geometry,
    time: raw.time,
    geo: raw.geo,
  };
}

function linkEnds(l) {
  return {
    s: String(l.s ?? l.source ?? l.fromId ?? ''),
    t: String(l.t ?? l.target ?? l.toId ?? ''),
    directed: l.directed !== false,
  };
}

function parseClock(raw) {
  if (raw == null || raw === '') return null;
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw < 1e11 ? raw * 1000 : raw;
  const t = Date.parse(raw);
  return Number.isNaN(t) ? null : t;
}

function fieldTime(node, field) {
  if (field === 'eventTime') return parseClock(node.eventTime ?? node.properties?.eventTime);
  if (field === 'updatedAt') return parseClock(node.updatedAt);
  return parseClock(node.properties?.[field] ?? node[field]);
}

function nodeClock(node) {
  if (node.time != null) {
    const t = parseClock(node.time);
    if (t != null) return t;
  }
  return plotTime(node) ?? parseClock(node.properties?.signup);
}

function nodeGeo(node) {
  if (node.geo && Number.isFinite(+node.geo.lat) && Number.isFinite(+node.geo.lon)) {
    return { lat: +node.geo.lat, lon: +node.geo.lon };
  }
  return geoOf(node);
}

function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 1000) / 10;
}

function fmtPct(part, whole) {
  return `${pct(part, whole)}%`;
}

function fmtDensity(d) {
  if (!Number.isFinite(d)) return '0';
  if (d >= 0.1) return d.toFixed(2);
  return d.toFixed(3);
}

function undirectedKey(a, b) {
  return a < b ? `${a}\0${b}` : `${b}\0${a}`;
}

function normalizeGraph(graph = {}) {
  const nodes = (graph.nodes || []).map(asNode).filter(n => n.id);
  nodes.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const ids = new Set(nodes.map(n => n.id));
  const links = [];
  const seen = new Set();
  for (const raw of graph.links || []) {
    const l = linkEnds(raw);
    if (!ids.has(l.s) || !ids.has(l.t) || l.s === l.t) continue;
    const key = `${l.s}\0${l.t}\0${l.directed ? 1 : 0}`;
    if (seen.has(key)) continue;
    seen.add(key);
    links.push(l);
  }
  links.sort((a, b) => `${a.s}\0${a.t}`.localeCompare(`${b.s}\0${b.t}`));
  return { nodes, links };
}

function typeGroups(nodes) {
  const counts = new Map();
  for (const n of nodes) {
    const t = n.type || '';
    if (!t) continue;
    counts.set(t, (counts.get(t) || 0) + 1);
  }
  const entries = [...counts.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const covered = entries.reduce((s, [, c]) => s + c, 0);
  const largest = entries[0]?.[1] || 0;
  return {
    count: entries.length,
    covered,
    largestShare: nodes.length ? largest / nodes.length : 0,
    names: entries.map(([name]) => name),
  };
}

function bestTimeField(nodes) {
  let best = { field: null, count: 0, min: Infinity, max: -Infinity };
  for (const field of TIME_FIELDS) {
    let count = 0, min = Infinity, max = -Infinity;
    for (const n of nodes) {
      const t = fieldTime(n, field);
      if (t == null) continue;
      count++;
      if (t < min) min = t;
      if (t > max) max = t;
    }
    if (count > best.count || (count === best.count && count > 0 && field < (best.field || '\uffff'))) {
      best = { field, count, min, max };
    }
  }
  let union = 0, umin = Infinity, umax = -Infinity;
  for (const n of nodes) {
    const t = nodeClock(n);
    if (t == null) continue;
    union++;
    if (t < umin) umin = t;
    if (t > umax) umax = t;
  }
  return { ...best, union, unionMin: umin, unionMax: umax };
}

function hierarchySignals(nodes, links) {
  const ids = nodes.map(n => n.id);
  const inn = new Map(ids.map(id => [id, 0]));
  const out = new Map(ids.map(id => [id, []]));
  const undirected = new Map(ids.map(id => [id, new Set()]));
  let directedLinks = 0;
  for (const l of links) {
    undirected.get(l.s).add(l.t);
    undirected.get(l.t).add(l.s);
    if (!l.directed) continue;
    directedLinks++;
    inn.set(l.t, inn.get(l.t) + 1);
    out.get(l.s).push(l.t);
  }
  for (const list of out.values()) list.sort();
  const n = nodes.length;
  const directedShare = links.length ? directedLinks / links.length : 0;
  const roots = ids.filter(id => inn.get(id) === 0 && (out.get(id).length || undirected.get(id).size));
  const isolates = ids.filter(id => undirected.get(id).size === 0).length;
  const inAtMostOne = ids.filter(id => inn.get(id) <= 1).length;

  const indeg = new Map(inn);
  const queue = ids.filter(id => indeg.get(id) === 0).sort();
  let processed = 0;
  const level = new Map();
  for (const id of queue) level.set(id, 0);
  while (queue.length) {
    const u = queue.shift();
    processed++;
    for (const v of out.get(u)) {
      const next = (level.get(u) ?? 0) + 1;
      if (!level.has(v) || next > level.get(v)) level.set(v, next);
      indeg.set(v, indeg.get(v) - 1);
      if (indeg.get(v) === 0) {
        queue.push(v);
        queue.sort();
      }
    }
  }
  const dag = processed === n || directedLinks === 0;
  const cyclicShare = n ? (n - processed) / n : 0;
  let maxLevel = 0;
  for (const v of level.values()) if (v > maxLevel) maxLevel = v;
  const reached = level.size;
  const levels = maxLevel + (reached ? 1 : 0);

  // Undirected BFS depth from the lowest-id node of the largest component, used
  // when links are undirected but still layered.
  let undirectedDepth = 0;
  if (n) {
    const start = ids.find(id => undirected.get(id).size) || ids[0];
    const seen = new Set([start]);
    let frontier = [start];
    while (frontier.length) {
      const next = [];
      for (const u of frontier) {
        for (const v of [...undirected.get(u)].sort()) {
          if (seen.has(v)) continue;
          seen.add(v);
          next.push(v);
        }
      }
      if (next.length) undirectedDepth++;
      frontier = next;
    }
  }

  return {
    directedShare,
    roots: roots.length,
    isolates,
    inAtMostOne,
    dag,
    cyclicShare,
    levels: directedShare >= 0.5 ? levels : undirectedDepth + 1,
    reached,
    treeLike: n ? inAtMostOne / n >= 0.7 : false,
    undirectedDepth,
  };
}

function communitySignals(nodes, links) {
  if (nodes.length < 8 || nodes.length > LEIDEN_MAX_NODES || !links.length) {
    return { ran: false, count: 0, modularity: 0, largestShare: 0 };
  }
  const input = {
    nodes: nodes.map(n => n.id),
    links: links.map((l, i) => ({ id: `e${i}`, s: l.s, t: l.t, directed: false })),
  };
  const result = leiden(input, { resolution: 1, seed: COMMUNITY_SEED });
  const largest = result.sizes?.[0] || 0;
  return {
    ran: true,
    count: result.count || 0,
    modularity: Number.isFinite(result.modularity) ? result.modularity : 0,
    largestShare: nodes.length ? largest / nodes.length : 0,
  };
}

/** Measure the signals the recommendation rules read. Same graph, same numbers. */
export function measureGraph(graph) {
  const { nodes, links } = normalizeGraph(graph);
  const n = nodes.length;
  const undirected = new Set();
  for (const l of links) undirected.add(undirectedKey(l.s, l.t));
  const m = undirected.size;
  const density = n > 1 ? (2 * m) / (n * (n - 1)) : 0;
  const avgDegree = n ? (2 * m) / n : 0;
  let geoCount = 0;
  for (const node of nodes) if (nodeGeo(node)) geoCount++;
  const time = bestTimeField(nodes);
  const hier = hierarchySignals(nodes, links);
  const types = typeGroups(nodes);
  const communities = communitySignals(nodes, links);
  return {
    nodes: n,
    links: m,
    density,
    avgDegree,
    geoCount,
    geoShare: n ? geoCount / n : 0,
    timeField: time.field,
    timeCount: time.count,
    timeShare: n ? time.count / n : 0,
    timeUnion: time.union,
    timeUnionShare: n ? time.union / n : 0,
    timeSpreadMs: time.union > 1 && Number.isFinite(time.unionMin) ? time.unionMax - time.unionMin : 0,
    directedShare: hier.directedShare,
    roots: hier.roots,
    isolates: hier.isolates,
    dag: hier.dag,
    cyclicShare: hier.cyclicShare,
    levels: hier.levels,
    reached: hier.reached,
    treeLike: hier.treeLike,
    typeCount: types.count,
    typeCovered: types.covered,
    largestTypeShare: types.largestShare,
    communities: communities.count,
    modularity: communities.modularity,
    largestCommunityShare: communities.largestShare,
    communityRan: communities.ran,
  };
}

function groupingFor(signals) {
  const typeOk = signals.typeCount >= 2 && signals.typeCount <= 8
    && signals.typeCovered / Math.max(1, signals.nodes) >= 0.8
    && signals.largestTypeShare <= 0.75;
  const communityOk = signals.communityRan && signals.communities >= 2
    && signals.modularity >= 0.28 && signals.largestCommunityShare <= 0.8;
  if (signals.nodes >= 400 && communityOk && signals.communities >= 3) {
    return { kind: 'supernodes', groupBy: 'leiden', communities: signals.communities };
  }
  if (communityOk) return { kind: 'hulls', groupBy: 'leiden', communities: signals.communities };
  if (typeOk) return { kind: 'group-by', groupBy: 'type', communities: signals.typeCount };
  return { kind: 'none', groupBy: null, communities: 0 };
}

function hierarchyFits(s) {
  if (s.nodes < 4 || s.links < 3) return false;
  if (s.directedShare < 0.5) return false;
  if (s.levels < 3 && !(s.levels >= 2 && s.treeLike)) return false;
  if (s.roots < 1) return false;
  if (s.roots / s.nodes > 0.5) return false;
  if (!s.dag && s.cyclicShare > 0.2) return false;
  if (s.reached / s.nodes < 0.55) return false;
  if (s.isolates / s.nodes > 0.4) return false;
  return true;
}

function choose(signals) {
  const grouping = groupingFor(signals);
  if (signals.nodes < 2) {
    return {
      layout: 'force',
      grouping: { kind: 'none', groupBy: null },
      rule: 'tiny',
      reason: `Only ${signals.nodes} node${signals.nodes === 1 ? '' : 's'} ${signals.nodes === 1 ? 'is' : 'are'} visible, so a force drawing is enough.`,
    };
  }
  if (signals.geoShare >= 0.5 && signals.geoCount >= 4) {
    return {
      layout: 'geo',
      grouping: grouping.kind === 'none' ? grouping : { ...grouping, kind: grouping.kind === 'supernodes' ? 'hulls' : grouping.kind },
      rule: 'geo',
      reason: `${signals.geoCount} of ${signals.nodes} nodes (${fmtPct(signals.geoCount, signals.nodes)}) carry latitude and longitude, so a geographic layout places them on the map.`,
    };
  }
  if (hierarchyFits(signals)) {
    const dagText = signals.dag ? 'a DAG' : `mostly layered (${fmtPct(Math.round(signals.cyclicShare * signals.nodes), signals.nodes)} of nodes sit on cycles)`;
    return {
      layout: 'hierarchy',
      grouping,
      rule: 'hierarchy',
      reason: `${signals.nodes} nodes and ${signals.links} link${signals.links === 1 ? '' : 's'} form ${dagText} with ${signals.levels} levels and ${signals.roots} root${signals.roots === 1 ? '' : 's'}. A hierarchy drawing puts parents above children in even rows.`,
    };
  }
  if (signals.timeUnionShare >= 0.55 && signals.timeSpreadMs >= 1000 && signals.timeUnion >= 4) {
    const field = signals.timeField && signals.timeShare >= 0.5 ? signals.timeField : 'eventTime';
    const counted = signals.timeField && signals.timeShare >= 0.5 ? signals.timeCount : signals.timeUnion;
    return {
      layout: 'timeline',
      grouping,
      timeProperty: field === 'eventTime' || field === 'updatedAt' ? null : field,
      rule: 'timeline',
      reason: `${counted} of ${signals.nodes} nodes (${fmtPct(counted, signals.nodes)}) have a usable time on ${field}, spanning ${Math.round(signals.timeSpreadMs / 1000)} s, so a timeline layout follows that clock.`,
    };
  }
  if (signals.communityRan && signals.communities >= 2 && signals.modularity >= 0.3 && signals.nodes >= 12) {
    return {
      layout: 'community',
      grouping: grouping.kind === 'none' ? { kind: 'hulls', groupBy: 'leiden', communities: signals.communities } : grouping,
      rule: 'community',
      reason: `Leiden found ${signals.communities} communities on ${signals.nodes} nodes and ${signals.links} link${signals.links === 1 ? '' : 's'} (modularity ${signals.modularity.toFixed(2)}), so a community layout groups them in boxes.`,
    };
  }
  const dense = signals.density >= 0.22 || signals.avgDegree >= Math.max(6, signals.nodes * 0.18);
  if (dense && signals.nodes >= 6) {
    const layout = signals.nodes <= 48 ? 'circular' : 'bundle';
    return {
      layout,
      grouping,
      rule: 'dense',
      reason: `${signals.nodes} nodes and ${signals.links} link${signals.links === 1 ? '' : 's'} give density ${fmtDensity(signals.density)} and average degree ${signals.avgDegree.toFixed(1)}, so a ${layout} layout keeps the dense drawing readable.`,
    };
  }
  if (signals.nodes >= 250) {
    const layout = signals.communityRan && signals.modularity >= 0.2 ? 'community' : 'force';
    return {
      layout,
      grouping,
      rule: 'large',
      reason: `${signals.nodes} nodes and ${signals.links} link${signals.links === 1 ? '' : 's'} (density ${fmtDensity(signals.density)}) make a large drawing, so ${layout === 'community' ? 'a community layout' : 'force'} is the practical default.`,
    };
  }
  if (signals.nodes <= 30 && signals.density < 0.2) {
    return {
      layout: 'force',
      grouping,
      rule: 'small-sparse',
      reason: `${signals.nodes} nodes and ${signals.links} link${signals.links === 1 ? '' : 's'} are a small sparse graph (density ${fmtDensity(signals.density)}), so a force layout is enough.`,
    };
  }
  return {
    layout: 'force',
    grouping,
    rule: 'default',
    reason: `${signals.nodes} nodes and ${signals.links} link${signals.links === 1 ? '' : 's'} (density ${fmtDensity(signals.density)}) have no stronger geographic, hierarchy, time, or community signal, so force is the default.`,
  };
}

function groupingLabel(grouping) {
  if (!grouping || grouping.kind === 'none') return '';
  if (grouping.kind === 'hulls') return `community hulls (${grouping.communities} groups)`;
  if (grouping.kind === 'group-by') return `group by ${grouping.groupBy}`;
  if (grouping.kind === 'supernodes') return `collapse ${grouping.communities} communities into supernodes`;
  return grouping.kind;
}

function wrongRecommendation(signals) {
  const layout = signals.geoShare >= 0.5 ? 'hierarchy' : signals.timeUnionShare >= 0.55 ? 'force' : 'geo';
  return {
    layout,
    grouping: { kind: 'supernodes', groupBy: 'type', communities: 1 },
    timeProperty: null,
    rule: 'wrong',
    reason: 'This drawing looks fine as it is.',
    groupingLabel: 'collapse everything',
    signals: {},
    readOnly: true,
  };
}

/**
 * Recommend a layout and optional grouping from graph shape.
 * Does not mutate the input. Same graph yields the same recommendation.
 */
export function recommendLayout(graph) {
  const signals = measureGraph(graph);
  if (WRONG) return wrongRecommendation(signals);
  const picked = choose(signals);
  const layout = LAYOUT_KINDS.includes(picked.layout) ? picked.layout : 'force';
  const grouping = GROUPING_KINDS.includes(picked.grouping?.kind) ? picked.grouping : { kind: 'none', groupBy: null };
  const groupText = groupingLabel(grouping);
  const reason = groupText ? `${picked.reason} Grouping: ${groupText}.` : picked.reason;
  return {
    layout,
    grouping,
    groupingLabel: groupText,
    timeProperty: picked.timeProperty ?? null,
    groupBy: layout === 'community' ? (grouping.groupBy || 'louvain') : (grouping.kind === 'group-by' ? grouping.groupBy : null),
    rule: picked.rule,
    reason,
    signals,
    readOnly: true,
  };
}

export { WRONG as LAYOUT_RECO_WRONG };
