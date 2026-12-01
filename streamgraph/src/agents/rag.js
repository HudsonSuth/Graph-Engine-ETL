// Retrieval for an agent retrieve node (L3 text search, L4 vector search, L5 both).
// Strings are what the model reads. Objects `{ text, entity }` also name the graph type so the
// locality gate can refuse a remote model that lacks `export` on that type.
import { brokenL45 } from '../llm/l45-wrong.js';
import { brokenL4 } from './l4-wrong.js';
import { estimateNeighborhood, shapeOf } from '../../explore/shared/cost.js';

const MASK = '[hidden]';

function snippet(r) {
  if (typeof r === 'string') return r;
  if (!r || typeof r !== 'object') return String(r ?? '');
  const props = Object.entries(r.props || {})
    .filter(([k, v]) => !k.startsWith('_') && !Array.isArray(v) && v !== MASK && v != null && typeof v !== 'object')
    .map(([k, v]) => `${k}: ${v}`).join('; ');
  const head = [r.label, r.key].filter(Boolean).join(' ');
  return props ? `${head} — ${props}` : (head || r.id || JSON.stringify(r));
}

export function hitOf(d) {
  if (typeof d === 'string') return { text: d, entity: null };
  if (d && typeof d === 'object') {
    const text = d.text != null ? String(d.text) : (d.title != null ? String(d.title) : snippet(d));
    return { text, entity: d.entity || d.label || null, ...(d.source ? { source: String(d.source) } : {}) };
  }
  return { text: String(d ?? ''), entity: null };
}

export function makeGraphRetrieve(graph, k = 8, opts = {}) {
  return async (q) => {
    if (!graph || typeof graph.search !== 'function') return [];
    let rows = [];
    try { rows = graph.search(String(q || ''), k) || []; }
    catch { return []; }
    const out = [];
    for (const r of rows) {
      if (opts.engine && opts.subject && r?.label) {
        try {
          const ok = (await opts.engine.decide({ subject: opts.subject, action: 'read', entity: r.label, env: { via: 'llm' } })).allow;
          if (!ok) continue;
          const view = typeof opts.engine.viewNode === 'function' ? opts.engine.viewNode(opts.subject, r) : r;
          out.push({ text: snippet(view), entity: r.label });
        } catch { /* an unreadable type is left out of the prompt */ }
      } else out.push(snippet(r));
    }
    return out;
  };
}

export function makeOpenSearchRetrieve(searchFetch, k = 8) {
  return async (q) => {
    if (typeof searchFetch !== 'function') return [];
    try {
      const res = await searchFetch(String(q || ''), k);
      return Array.isArray(res) ? res.map(r => (typeof r === 'string' ? r : (r?.text || r?.title || r?.id || JSON.stringify(r)))) : [];
    } catch {
      return [];
    }
  };
}

/** Vector search. `search(vector, k, opts)` talks to the k-NN index; `embed(text)` builds the query vector. */
export function makeVectorRetrieve({ search, embed, k = 8, engine, subject, graph, embedModel = null } = {}) {
  return async (q) => {
    if (typeof search !== 'function' || typeof embed !== 'function') return null;
    const vec = await embed(String(q || ''));
    const labels = engine && subject ? await readableLabels(engine, subject, graph) : null;
    const hits = await search(vec, k, { labels, embedModel });
    if (!Array.isArray(hits)) return [];
    return recheck(hits, { engine, subject, graph });
  };
}

/** decide() takes a subject object or a user id. */
const who = s => (typeof s === 'string' ? { subjectId: s } : { subject: s });

/** Entity types the caller may `read` (plan §10 layer 1: this list goes into the vector query as a filter). */
export async function readableLabels(engine, subject, graph) {
  const labels = new Set(Object.keys(engine?.snap?.entities || {}));
  try { for (const r of graph?.db?.prepare?.('SELECT DISTINCT label FROM nodes').all?.() || []) labels.add(r.label); } catch { /* not a GraphStore */ }
  const out = [];
  for (const l of labels) {
    try { if ((await engine.decide({ ...who(subject), action: 'read', entity: l, env: { via: 'llm' } })).allow) out.push(l); } catch { /* left out */ }
  }
  return out;
}

/**
 * Layer 2: every vector hit is re-checked for `read` on its type, and a hit that points at a graph node is re-read
 * from the graph as the caller sees it (masked fields stay masked). A hit with no type is dropped when there is a user.
 */
async function recheck(hits, { engine, subject, graph }) {
  const out = [];
  const cache = new Map();
  for (const raw of hits) {
    const h = hitOf(raw);
    if (!engine || !subject || brokenL4()) { out.push(h); continue; } // DELIBERATELY WRONG when broken: no read re-check
    const entity = h.entity || raw?.label || null;
    if (!entity) continue;
    if (!cache.has(entity)) cache.set(entity, (await engine.decide({ ...who(subject), action: 'read', entity, env: { via: 'llm' } }).catch(() => ({ allow: false }))).allow);
    if (!cache.get(entity)) continue;
    const id = raw?.node_id || (String(raw?.source || raw?.metadata?.source || '').startsWith('graph:') ? String(raw.source || raw.metadata.source).slice(6) : null);
    const node = id && typeof graph?.getNode === 'function' ? graph.getNode(id) : null;
    if (node && typeof engine.viewNode === 'function') out.push({ text: snippet(engine.viewNode(typeof subject === 'string' ? engine.subject(subject) : subject, node)), entity, source: `graph:${id}` });
    else out.push({ ...h, entity, ...(raw?.source ? { source: raw.source } : {}) });
  }
  return out;
}

/** Hits from a LangChain-style local store ([Document, score] pairs or Documents) as retrieval hits. */
function docHits(list) {
  return (list || []).map(x => (Array.isArray(x) ? x[0] : x)).map(d => ({ text: d.pageContent, entity: d.metadata?.label || null, label: d.metadata?.label || null, source: d.metadata?.source || null, node_id: String(d.metadata?.source || '').startsWith('graph:') ? d.metadata.source.slice(6) : null }));
}

const GRAPH_CAPS = { maxNodes: 25, hardMaxNodes: 200, hops: 1, maxHops: 3, seeds: 3, maxEstMs: 2000 };

/**
 * Graph-RAG (plan §10, A4.4): seed text search, then the neighbourhood around the seeds. Every node and edge type is
 * checked for `read` (nodes the caller cannot read are neither returned nor walked through), masked fields stay
 * masked, and the walk is capped: at most `maxNodes` (hard cap 200), at most `hops` (max 3), and hops are cut back
 * while the cost estimate (explore/shared/cost.js estimateNeighborhood) is over `maxEstMs`.
 */
export async function graphNeighbourhood({ graph, engine, subject, q, config = {} }) {
  const wrong = brokenL4();
  const maxNodes = wrong ? Infinity : Math.min(Number(config.maxNodes) || GRAPH_CAPS.maxNodes, GRAPH_CAPS.hardMaxNodes);
  let hops = Math.max(1, Math.min(Number(config.hops) || GRAPH_CAPS.hops, GRAPH_CAPS.maxHops));
  if (!graph || typeof graph.search !== 'function' || !graph.db) return { hits: [], nodes: 0, hops: 0, capped: false, estimate: null };
  const ok = new Map();
  const can = async (entity) => {
    if (wrong || !engine || !subject) return true;
    if (!ok.has(entity)) ok.set(entity, (await engine.decide({ ...who(subject), action: 'read', entity, env: { via: 'llm' } }).catch(() => ({ allow: false }))).allow);
    return ok.get(entity);
  };
  const seeds = [];
  for (const n of graph.search(String(q || ''), 50) || []) {
    if (await can(n.label)) seeds.push(n);
    if (seeds.length >= (Number(config.seeds) || GRAPH_CAPS.seeds)) break;
  }
  const edgesOf = graph.db.prepare('SELECT id FROM edges WHERE src=? OR dst=?');
  const degree = id => edgesOf.all(id, id).length;
  const { nodes: n, edges: m } = graph.counts();
  const shape = shapeOf(n, m);
  let estimate = estimateNeighborhood(shape, { seedDegrees: seeds.map(s => degree(s.id)), hops, maxNodes });
  let capped = estimate.truncated;
  while (!wrong && hops > 1 && estimate.estMs > (Number(config.maxEstMs) || GRAPH_CAPS.maxEstMs)) {
    hops--; capped = true;
    estimate = estimateNeighborhood(shape, { seedDegrees: seeds.map(s => degree(s.id)), hops, maxNodes });
  }
  const subj = typeof subject === 'string' ? engine?.subject?.(subject) : subject;
  const view = node => (engine && subj && !wrong && typeof engine.viewNode === 'function' ? engine.viewNode(subj, node) : node);
  const seen = new Map(seeds.map(s => [s.id, s]));
  const links = new Map();
  let frontier = seeds.map(s => s.id);
  for (let h = 0; h < hops && frontier.length; h++) {
    const next = [];
    for (const id of frontier) {
      for (const { id: eid } of edgesOf.all(id, id)) {
        const e = graph.getEdge(eid);
        if (!e || !(await can(e.type))) continue;
        const otherId = e.from === id ? e.to : e.from;
        const other = seen.get(otherId) || graph.getNode(otherId);
        if (!other || !(await can(other.label))) continue;
        if (!seen.has(otherId)) {
          if (seen.size >= maxNodes) { capped = true; continue; }
          seen.set(otherId, other); next.push(otherId);
        }
        const toNode = e.to === otherId ? other : (seen.get(e.to) || graph.getNode(e.to));
        const tv = view(toNode);
        if (!links.has(e.from)) links.set(e.from, new Set());
        links.get(e.from).add(`${e.type} -> ${tv.label} ${tv.key}`);
      }
    }
    frontier = next;
  }
  const hits = [...seen.values()].map(node => {
    const rel = [...(links.get(node.id) || [])];
    return { text: `${snippet(view(node))}${rel.length ? ` | links: ${rel.join('; ')}` : ''}`, entity: node.label, source: `graph:${node.id}` };
  });
  return { hits, nodes: seen.size, hops, capped, estimate };
}

function dedupe(hits) {
  const seen = new Set(), out = [];
  for (const h of hits) {
    const text = typeof h === 'string' ? h : h?.text;
    if (!text || seen.has(text)) continue;
    seen.add(text);
    out.push(h);
  }
  return out;
}

/**
 * L5 combined retrieval: vector hits plus the graph's text hits.
 * When the vector index is missing or errors (OpenSearch at :9200 is off, or the query cannot be embedded),
 * the graph text search is the whole answer. That is the L4 fallback.
 */
export function makeAgentRetrieve({ graph, k = 8, engine, subject, search, embed, local = null, embedModel = null, onMismatch } = {}) {
  const graphRetrieve = makeGraphRetrieve(graph, k, { engine, subject });
  const vectorRetrieve = makeVectorRetrieve({ search, embed, k, engine, subject, graph, embedModel });
  const localSearch = local && !brokenL4() ? (vector, kk, opts) => local.similaritySearchVectorWithScore(vector, kk, opts).then(docHits) : null;
  const localRetrieve = localSearch ? makeVectorRetrieve({ search: localSearch, embed, k, engine, subject, graph, embedModel }) : null;
  return async (q, config = {}) => {
    const mode = config?.mode || 'auto';
    if (!brokenL45() && mode === 'graph') return (await graphNeighbourhood({ graph, engine, subject, q, config })).hits;
    if (!brokenL45() && mode === 'text') return graphRetrieve(q);
    if (!brokenL45() && (mode === 'vector' || mode === 'hybrid' || mode === 'auto') && typeof embed === 'function' && (typeof search === 'function' || localRetrieve)) {
      // OpenSearch k-NN first; the local store when OpenSearch is not configured or does not answer (A4.1).
      let vectorHits = null;
      const tries = [typeof search === 'function' ? vectorRetrieve : null, localRetrieve].filter(Boolean);
      for (const run of tries) {
        try { vectorHits = await run(q); if (vectorHits) break; }
        catch (e) { vectorHits = null; if (e?.code === 'embed_model_mismatch') { onMismatch?.(e); break; } } // never mix vector spaces
      }
      if (mode === 'vector') return vectorHits || graphRetrieve(q);
      const graphHits = await graphRetrieve(q);
      return vectorHits == null ? graphHits : dedupe([...vectorHits, ...graphHits]);
    }
    if (brokenL45()) {
      // DELIBERATELY WRONG: no graph fallback, and a working vector index is not combined with the graph.
      if (typeof search !== 'function') throw new Error('vector index offline');
      const only = await vectorRetrieve(q);
      return only || [];
    }
    let vectorHits = null;
    if (typeof search === 'function' && typeof embed === 'function') {
      try { vectorHits = await vectorRetrieve(q); }
      catch { vectorHits = null; }
    }
    const graphHits = await graphRetrieve(q);
    if (vectorHits == null) return graphHits;
    return dedupe([...vectorHits, ...graphHits]);
  };
}

export function combineRetrieve(...retrievers) {
  return async (q) => {
    const out = [];
    for (const r of retrievers) {
      try { out.push(...(await r(q) || [])); } catch { /* one retriever failing leaves the others */ }
    }
    return dedupe(out);
  };
}

/**
 * Retrieval over a local SgLocalVectorStore (the Q&A demo, plan §10): hybrid text + vector by default. The caller's
 * readable types go into the store query (layer 1) and every hit is re-checked (layer 2). A query vector from another
 * embedding model is refused by the store (A4.3) and the search falls back to text only, so spaces are never mixed.
 */
export function makeStoreRetrieve({ store, embed, engine, subject, embedModel = null, k = 6, onMismatch } = {}) {
  return async (q, config = {}) => {
    const mode = config?.mode || 'hybrid';
    const labels = engine && subject && !brokenL4() ? await readableLabels(engine, subject, null) : null;
    const filter = { labels, embedModel };
    let docs;
    if (mode === 'text' || typeof embed !== 'function') docs = store.textSearch(q, k, filter);
    else {
      try {
        const vec = await embed(String(q || ''));
        docs = mode === 'vector' ? (await store.similaritySearchVectorWithScore(vec, k, filter)).map(([d]) => d) : await store.hybridSearch(q, vec, k, filter);
      } catch (e) {
        if (e?.code !== 'embed_model_mismatch') throw e;
        onMismatch?.(e);
        docs = store.textSearch(q, k, filter);
      }
    }
    return recheck(docHits(docs), { engine, subject, graph: null });
  };
}
