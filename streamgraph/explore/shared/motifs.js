// Small repeated patterns on the visible Explore graph.
// Detection is read-only. Self-links are ignored. Parallel links between the
// same pair collapse to one undirected edge or one directed arc; highlighting
// still draws every parallel link among the motif nodes.
// Undirected motifs treat every visible link as two-way. Directed motifs use
// link direction; a link marked undirected (directed: false) counts both ways.
// Written for this view from standard motif definitions (closed triples,
// triads, stars, 4-cycles, feed-forward loops). No third-party motif code.

const WRONG = typeof process !== 'undefined' && process.env?.MOTIFS_IMPL === 'wrong';

export const STAR_MIN_LEAVES = 3;
export const HUB_MIN_DEGREE = 4;
export const MAX_INSTANCES_PER_TYPE = 400;
export const MAX_NODES_FOR_SQUARES = 8000;
export const TIME_BUDGET_MS = 400;

const SUPERNODE_PREFIX = 'sn:';

export const MOTIF_TYPES = [
  {
    id: 'triangle',
    name: 'Triangle',
    directed: false,
    explanation: 'Three nodes with a link between every pair (closed triple). Direction is ignored.',
  },
  {
    id: 'open-triad',
    name: 'Open triad',
    directed: false,
    explanation: 'A node linked to two others that are not linked to each other. Direction is ignored.',
  },
  {
    id: 'star',
    name: 'Star',
    directed: false,
    explanation: 'A centre linked to at least three leaves, with no links among those leaves. Direction is ignored.',
  },
  {
    id: 'hub',
    name: 'Hub',
    directed: false,
    explanation: 'A node with undirected degree at least 4, shown with its neighbours. Direction is ignored.',
  },
  {
    id: 'square',
    name: 'Square',
    directed: false,
    explanation: 'Four nodes joined in a 4-cycle. Chords are allowed. Direction is ignored.',
  },
  {
    id: 'feed-forward',
    name: 'Feed-forward loop',
    directed: true,
    explanation: 'A → B, B → C, and A → C: a shortcut over a two-step path. Link direction matters.',
  },
  {
    id: 'directed-cycle',
    name: 'Directed 3-cycle',
    directed: true,
    explanation: 'A → B → C → A. Link direction matters.',
  },
  {
    id: 'chain',
    name: 'Directed chain',
    directed: true,
    explanation: 'A → B → C with three distinct nodes. Link direction matters.',
  },
];

export function isMotifSupernode(id) {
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
    directed: link?.directed !== false,
  };
}

function pairKey(a, b) {
  return a < b ? `${a}\0${b}` : `${b}\0${a}`;
}

function arcKey(a, b) {
  return `${a}\0${b}`;
}

/** Normalise nodes/links and drop hidden members. Self-links are dropped. */
export function visibleMotifGraph(input = {}) {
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
    const { id, s, t, directed } = linkEnds(raw);
    if (!s || !t || s === t || !seen.has(s) || !seen.has(t)) continue;
    links.push({ id: id || `e${i}`, s, t, directed });
  }
  return { nodes, links };
}

function addNeighbour(map, key, value) {
  const set = map.get(key);
  if (set) set.add(value);
}

function buildIndex(graph) {
  const undirected = new Map(graph.nodes.map(id => [id, new Set()]));
  const out = new Map(graph.nodes.map(id => [id, new Set()]));
  const inn = new Map(graph.nodes.map(id => [id, new Set()]));
  const pairLinks = new Map();
  const arcLinks = new Map();
  for (const link of graph.links) {
    addNeighbour(undirected, link.s, link.t);
    addNeighbour(undirected, link.t, link.s);
    const pk = pairKey(link.s, link.t);
    if (!pairLinks.has(pk)) pairLinks.set(pk, []);
    pairLinks.get(pk).push(link.id);
    if (link.directed) {
      out.get(link.s).add(link.t);
      inn.get(link.t).add(link.s);
      const ak = arcKey(link.s, link.t);
      if (!arcLinks.has(ak)) arcLinks.set(ak, []);
      arcLinks.get(ak).push(link.id);
    } else {
      out.get(link.s).add(link.t);
      out.get(link.t).add(link.s);
      inn.get(link.s).add(link.t);
      inn.get(link.t).add(link.s);
      for (const ak of [arcKey(link.s, link.t), arcKey(link.t, link.s)]) {
        if (!arcLinks.has(ak)) arcLinks.set(ak, []);
        arcLinks.get(ak).push(link.id);
      }
    }
  }
  return { undirected, out, inn, pairLinks, arcLinks };
}

function linksAmong(graph, nodeIds) {
  const set = new Set(nodeIds);
  return graph.links.filter(link => set.has(link.s) && set.has(link.t)).map(link => link.id);
}

function undirectedLinksAmong(index, nodeIds) {
  const ids = [];
  for (let i = 0; i < nodeIds.length; i++) {
    for (let j = i + 1; j < nodeIds.length; j++) {
      const list = index.pairLinks.get(pairKey(nodeIds[i], nodeIds[j]));
      if (list) ids.push(...list);
    }
  }
  return ids;
}

function directedLinksForArcs(index, arcs) {
  const ids = [];
  const seen = new Set();
  for (const [s, t] of arcs) {
    for (const id of index.arcLinks.get(arcKey(s, t)) || []) {
      if (seen.has(id)) continue;
      seen.add(id);
      ids.push(id);
    }
  }
  return ids;
}

function labelOf(id, labels) {
  if (!labels) return id;
  if (typeof labels === 'function') return labels(id) || id;
  return labels[id] || id;
}

function names(ids, labels) {
  return ids.map(id => labelOf(id, labels)).join(', ');
}

function instance(kind, id, nodeIds, linkIds, explanation, extra = {}) {
  return { kind, id, nodeIds, linkIds, explanation, ...extra };
}

function canonCycle(order, { directed = false } = {}) {
  const n = order.length;
  let best = null;
  const dirs = directed ? [order] : [order, [...order].reverse()];
  for (const dir of dirs) {
    for (let i = 0; i < n; i++) {
      const rot = [...dir.slice(i), ...dir.slice(0, i)];
      const key = rot.join('\0');
      if (best == null || key < best) best = key;
    }
  }
  return best.split('\0');
}

function overBudget(started, budget) {
  return Date.now() - started > budget;
}

function pushCapped(list, item, cap, flags, typeId) {
  if (list.length >= cap) {
    flags[typeId] = true;
    return false;
  }
  list.push(item);
  return true;
}

function findTriangles(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const seen = new Set();
  const nodes = [...graph.nodes].sort();
  for (const a of nodes) {
    if (overBudget(started, budget)) { flags.triangle = true; flags.time = true; break; }
    const na = [...(index.undirected.get(a) || [])].filter(id => id > a).sort();
    for (let i = 0; i < na.length; i++) {
      const b = na[i];
      const nb = index.undirected.get(b) || new Set();
      for (let j = i + 1; j < na.length; j++) {
        const c = na[j];
        if (!nb.has(c)) continue;
        const key = `${a}\0${b}\0${c}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const nodeIds = [a, b, c];
        const item = instance(
          'triangle',
          `triangle:${key}`,
          nodeIds,
          undirectedLinksAmong(index, nodeIds),
          `${names(nodeIds, labels)} form a triangle: each pair is linked.`,
        );
        if (!pushCapped(found, item, cap, flags, 'triangle')) return found;
      }
    }
  }
  return found;
}

function findOpenTriads(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const nodes = [...graph.nodes].sort();
  for (const centre of nodes) {
    if (overBudget(started, budget)) { flags['open-triad'] = true; flags.time = true; break; }
    const leaves = [...(index.undirected.get(centre) || [])].sort();
    for (let i = 0; i < leaves.length; i++) {
      const a = leaves[i];
      const na = index.undirected.get(a) || new Set();
      for (let j = i + 1; j < leaves.length; j++) {
        const b = leaves[j];
        if (na.has(b)) continue;
        const nodeIds = [centre, a, b];
        const item = instance(
          'open-triad',
          `open-triad:${centre}\0${a}\0${b}`,
          nodeIds,
          undirectedLinksAmong(index, nodeIds),
          `${labelOf(centre, labels)} is linked to ${labelOf(a, labels)} and ${labelOf(b, labels)}, which are not linked to each other.`,
        );
        if (!pushCapped(found, item, cap, flags, 'open-triad')) return found;
      }
    }
  }
  return found;
}

function leavesIndependent(index, leaves) {
  for (let i = 0; i < leaves.length; i++) {
    const n = index.undirected.get(leaves[i]) || new Set();
    for (let j = i + 1; j < leaves.length; j++) if (n.has(leaves[j])) return false;
  }
  return true;
}

function findStars(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const ranked = graph.nodes
    .map(id => ({ id, deg: (index.undirected.get(id) || new Set()).size }))
    .filter(row => row.deg >= STAR_MIN_LEAVES)
    .sort((a, b) => b.deg - a.deg || a.id.localeCompare(b.id));
  for (const { id } of ranked) {
    if (overBudget(started, budget)) { flags.star = true; flags.time = true; break; }
    const leaves = [...(index.undirected.get(id) || [])].sort();
    if (!leavesIndependent(index, leaves)) continue;
    const nodeIds = [id, ...leaves];
    const item = instance(
      'star',
      `star:${id}`,
      nodeIds,
      undirectedLinksAmong(index, nodeIds),
      `${labelOf(id, labels)} is a star centre with ${leaves.length} leaves and no links among those leaves.`,
      { leaves: leaves.length },
    );
    if (!pushCapped(found, item, cap, flags, 'star')) return found;
  }
  return found;
}

function findHubs(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const ranked = graph.nodes
    .map(id => ({ id, deg: (index.undirected.get(id) || new Set()).size }))
    .filter(row => row.deg >= HUB_MIN_DEGREE)
    .sort((a, b) => b.deg - a.deg || a.id.localeCompare(b.id));
  for (const { id, deg } of ranked) {
    if (overBudget(started, budget)) { flags.hub = true; flags.time = true; break; }
    const leaves = [...(index.undirected.get(id) || [])].sort();
    const nodeIds = [id, ...leaves];
    const item = instance(
      'hub',
      `hub:${id}`,
      nodeIds,
      undirectedLinksAmong(index, [id, ...leaves]),
      `${labelOf(id, labels)} is a hub with undirected degree ${deg}.`,
      { degree: deg },
    );
    if (!pushCapped(found, item, cap, flags, 'hub')) return found;
  }
  return found;
}

function findSquares(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  if (graph.nodes.length > MAX_NODES_FOR_SQUARES) {
    flags.square = true;
    flags.squareSkipped = true;
    return found;
  }
  const seen = new Set();
  const nodes = [...graph.nodes].sort();
  for (const mid of nodes) {
    if (overBudget(started, budget)) { flags.square = true; flags.time = true; break; }
    const nbrs = [...(index.undirected.get(mid) || [])].sort();
    for (let i = 0; i < nbrs.length; i++) {
      const u = nbrs[i];
      const nu = index.undirected.get(u) || new Set();
      for (let j = i + 1; j < nbrs.length; j++) {
        const v = nbrs[j];
        const nv = index.undirected.get(v) || new Set();
        const smaller = nu.size < nv.size ? nu : nv;
        const larger = smaller === nu ? nv : nu;
        for (const other of smaller) {
          if (other === mid || other === u || other === v || !larger.has(other)) continue;
          const cycle = canonCycle([u, mid, v, other]);
          const key = cycle.join('\0');
          if (seen.has(key)) continue;
          seen.add(key);
          const item = instance(
            'square',
            `square:${key}`,
            cycle,
            undirectedLinksAmong(index, cycle),
            `${names(cycle, labels)} form a 4-cycle.`,
          );
          if (!pushCapped(found, item, cap, flags, 'square')) return found;
        }
      }
    }
  }
  return found;
}

function findFeedForward(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const seen = new Set();
  for (const a of [...graph.nodes].sort()) {
    if (overBudget(started, budget)) { flags['feed-forward'] = true; flags.time = true; break; }
    for (const b of [...(index.out.get(a) || [])].sort()) {
      if (b === a) continue;
      for (const c of index.out.get(b) || []) {
        if (c === a || c === b) continue;
        if (!(index.out.get(a) || new Set()).has(c)) continue;
        const key = `${a}\0${b}\0${c}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const nodeIds = [a, b, c];
        const item = instance(
          'feed-forward',
          `feed-forward:${key}`,
          nodeIds,
          directedLinksForArcs(index, [[a, b], [b, c], [a, c]]),
          `${labelOf(a, labels)} → ${labelOf(b, labels)} → ${labelOf(c, labels)}, with a shortcut ${labelOf(a, labels)} → ${labelOf(c, labels)}.`,
        );
        if (!pushCapped(found, item, cap, flags, 'feed-forward')) return found;
      }
    }
  }
  return found;
}

function findDirectedCycles(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const seen = new Set();
  for (const a of [...graph.nodes].sort()) {
    if (overBudget(started, budget)) { flags['directed-cycle'] = true; flags.time = true; break; }
    for (const b of index.out.get(a) || []) {
      if (b <= a) continue;
      for (const c of index.out.get(b) || []) {
        if (c === a || c === b || c <= a) continue;
        if (!(index.out.get(c) || new Set()).has(a)) continue;
        const order = canonCycle([a, b, c], { directed: true });
        const key = order.join('\0');
        if (seen.has(key)) continue;
        seen.add(key);
        const item = instance(
          'directed-cycle',
          `directed-cycle:${key}`,
          order,
          directedLinksForArcs(index, [[order[0], order[1]], [order[1], order[2]], [order[2], order[0]]]),
          `${labelOf(order[0], labels)} → ${labelOf(order[1], labels)} → ${labelOf(order[2], labels)} → ${labelOf(order[0], labels)}.`,
        );
        if (!pushCapped(found, item, cap, flags, 'directed-cycle')) return found;
      }
    }
  }
  return found;
}

function findChains(graph, index, labels, cap, flags, started, budget) {
  const found = [];
  const seen = new Set();
  for (const a of [...graph.nodes].sort()) {
    if (overBudget(started, budget)) { flags.chain = true; flags.time = true; break; }
    for (const b of [...(index.out.get(a) || [])].sort()) {
      if (b === a) continue;
      for (const c of [...(index.out.get(b) || [])].sort()) {
        if (c === a || c === b) continue;
        const key = `${a}\0${b}\0${c}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const nodeIds = [a, b, c];
        const item = instance(
          'chain',
          `chain:${key}`,
          nodeIds,
          directedLinksForArcs(index, [[a, b], [b, c]]),
          `${labelOf(a, labels)} → ${labelOf(b, labels)} → ${labelOf(c, labels)}.`,
        );
        if (!pushCapped(found, item, cap, flags, 'chain')) return found;
      }
    }
  }
  return found;
}

function findWrong(graph, labels) {
  // Deliberately wrong: treat every 3-node undirected path as a triangle,
  // ignore feed-forward direction, count a self-link as a motif, and skip caps.
  const adj = new Map(graph.nodes.map(id => [id, new Set()]));
  for (const link of graph.links) {
    adj.get(link.s)?.add(link.t);
    adj.get(link.t)?.add(link.s);
  }
  const triangles = [];
  for (const b of graph.nodes) {
    const nbrs = [...(adj.get(b) || [])];
    for (let i = 0; i < nbrs.length; i++) {
      for (let j = i + 1; j < nbrs.length; j++) {
        const nodeIds = [nbrs[i], b, nbrs[j]].sort();
        triangles.push(instance(
          'triangle',
          `triangle:wrong:${nodeIds.join('\0')}:${triangles.length}`,
          nodeIds,
          linksAmong(graph, nodeIds),
          `Wrong: ${names(nodeIds, labels)} counted as a triangle without requiring the closing link.`,
        ));
      }
    }
  }
  const empty = [];
  return {
    triangle: triangles,
    'open-triad': empty,
    star: empty,
    hub: empty,
    square: empty,
    'feed-forward': triangles.map((item, i) => ({ ...item, kind: 'feed-forward', id: `feed-forward:wrong:${i}` })),
    'directed-cycle': empty,
    chain: empty,
  };
}

function participationOf(graph, byType) {
  const counts = {};
  for (const id of graph.nodes) {
    counts[id] = {
      triangle: 0, 'open-triad': 0, star: 0, hub: 0, square: 0,
      'feed-forward': 0, 'directed-cycle': 0, chain: 0,
    };
  }
  for (const type of MOTIF_TYPES) {
    for (const item of byType[type.id] || []) {
      for (const id of item.nodeIds) {
        if (counts[id]) counts[id][type.id] += 1;
      }
    }
  }
  return counts;
}

function membershipOf(nodeId, byType) {
  const hits = [];
  for (const type of MOTIF_TYPES) {
    const items = (byType[type.id] || []).filter(item => item.nodeIds.includes(nodeId));
    if (items.length) hits.push({ type: type.id, name: type.name, count: items.length, instanceIds: items.map(item => item.id) });
  }
  return hits;
}

/**
 * Find small motifs on a visible graph.
 * Supernodes are ordinary nodes; hidden members must already be omitted.
 */
export function findMotifs(input = {}, { labels = null, wrong = WRONG, cap = MAX_INSTANCES_PER_TYPE, timeBudgetMs = TIME_BUDGET_MS } = {}) {
  const graph = visibleMotifGraph(input);
  const supernodes = graph.nodes.filter(isMotifSupernode);
  const flags = {};
  const started = Date.now();
  const index = buildIndex(graph);
  const byType = wrong ? findWrong(graph, labels) : {
    triangle: findTriangles(graph, index, labels, cap, flags, started, timeBudgetMs),
    'open-triad': findOpenTriads(graph, index, labels, cap, flags, started, timeBudgetMs),
    star: findStars(graph, index, labels, cap, flags, started, timeBudgetMs),
    hub: findHubs(graph, index, labels, cap, flags, started, timeBudgetMs),
    square: findSquares(graph, index, labels, cap, flags, started, timeBudgetMs),
    'feed-forward': findFeedForward(graph, index, labels, cap, flags, started, timeBudgetMs),
    'directed-cycle': findDirectedCycles(graph, index, labels, cap, flags, started, timeBudgetMs),
    chain: findChains(graph, index, labels, cap, flags, started, timeBudgetMs),
  };
  const types = MOTIF_TYPES.map(type => ({
    ...type,
    count: (byType[type.id] || []).length,
    truncated: !!flags[type.id],
    instances: byType[type.id] || [],
  }));
  return {
    graph,
    supernodes,
    types,
    byType,
    participation: participationOf(graph, byType),
    membershipOf: id => membershipOf(id, byType),
    truncated: Object.keys(flags).some(key => flags[key]),
    caps: {
      perType: cap,
      timeBudgetMs,
      squaresSkippedAbove: MAX_NODES_FOR_SQUARES,
      starMinLeaves: STAR_MIN_LEAVES,
      hubMinDegree: HUB_MIN_DEGREE,
    },
    flags,
    rules: {
      selfLinks: 'ignored',
      parallelLinks: 'collapsed for detection; every parallel link among the motif nodes is highlighted',
      undirected: 'triangles, open triads, stars, hubs, and squares treat links as undirected',
      directed: 'feed-forward loops, directed 3-cycles, and chains use link direction; undirected links count both ways',
      triangle: 'three nodes with an undirected link between every pair',
      openTriad: 'exactly two of the three undirected pairs are linked',
      star: `centre with at least ${STAR_MIN_LEAVES} neighbours and no links among those neighbours`,
      hub: `undirected degree at least ${HUB_MIN_DEGREE}`,
      square: 'four distinct nodes with undirected edges forming a cycle; chords allowed',
      feedForward: 'directed arcs A→B, B→C, and A→C',
      directedCycle: 'directed arcs A→B, B→C, and C→A',
      chain: 'directed path A→B→C on three distinct nodes',
      supernodes: 'visible supernodes are analysed as single nodes; hidden members are left out',
      cap: `at most ${cap} instances per motif type; enumeration also stops after ${timeBudgetMs} ms`,
    },
    ms: Date.now() - started,
  };
}

export function motifHighlight(result, { typeId = null, instanceId = null, allOfType = false } = {}) {
  if (!result) return { nodeIds: [], linkIds: [] };
  let items = [];
  if (instanceId) {
    for (const type of result.types) {
      const hit = type.instances.find(item => item.id === instanceId);
      if (hit) { items = [hit]; break; }
    }
  } else if (allOfType && typeId) {
    items = result.byType[typeId] || [];
  }
  const nodeIds = new Set();
  const linkIds = new Set();
  for (const item of items) {
    for (const id of item.nodeIds) nodeIds.add(id);
    for (const id of item.linkIds) linkIds.add(id);
  }
  return { nodeIds: [...nodeIds], linkIds: [...linkIds] };
}

export function participationValues(result, typeId = 'triangle') {
  const values = {};
  if (!result?.participation) return values;
  for (const [id, counts] of Object.entries(result.participation)) values[id] = counts[typeId] || 0;
  return values;
}
