// Retrieval for an agent retrieve node (L3 text search, L4 vector search, L5 both).
// Strings are what the model reads. Objects `{ text, entity }` also name the graph type so the
// locality gate can refuse a remote model that lacks `export` on that type.
import { brokenL45 } from '../llm/l45-wrong.js';
import { brokenL4 } from './l4-wrong.js';
import { estimateNeighborhood, shapeOf } from '../../explore/shared/cost.js';
import { MASK } from '../abac/engine.js';
import { extractTerms, metaList, metaWeightOf, rankCandidates, substringMode } from './retrieve-query.js';
import { openGraphReadAdapter } from './read-backend.js';

function snippet(r) {
  if (typeof r === 'string') return r;
  if (!r || typeof r !== 'object') return String(r ?? '');
  // Masked values stay in the text as [hidden] so the model can see that a field exists and was withheld.
  const props = Object.entries(r.props || {})
    .filter(([k, v]) => !k.startsWith('_') && !Array.isArray(v) && v != null && typeof v !== 'object')
    .map(([k, v]) => `${k}: ${v === MASK ? '[hidden]' : v}`).join('; ');
  const head = [r.label, r.key].filter(Boolean).join(' ');
  const typed = (r.label || r.key) ? `type: ${r.label || ''}; key: ${r.key ?? ''}` : '';
  const body = [typed, props].filter(Boolean).join('; ');
  if (head && body) return `${head} — ${body}`;
  return head || body || r.id || JSON.stringify(r);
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

const GRAPH_CAPS = { maxNodes: 25, hardMaxNodes: 200, hops: 1, maxHops: 3, seeds: 3, maxEstMs: 2000, scan: 500, scanHard: 5000 };
const PROVENANCE = /^(derived_from|derives_from|source|sourced_from|has_source|provenance|from_source)$/i;

function memoryAdapter(graph) {
  const edgesOf = graph.db.prepare('SELECT id FROM edges WHERE src=? OR dst=?');
  return {
    async counts() { return graph.counts(); },
    async degrees(ids) { return ids.map(id => edgesOf.all(id, id).length); },
    async substringSearch(q, limit) { return graph.search(String(q || ''), limit) || []; },
    async keywordCandidates() { return graph.nodes(); },
    async edges(ids) {
      const out = [];
      const seen = new Set();
      for (const id of ids) for (const row of edgesOf.all(id, id)) {
        if (seen.has(row.id)) continue;
        seen.add(row.id);
        const e = graph.getEdge(row.id);
        if (e) out.push(e);
      }
      return out;
    },
    async getNode(id) { return graph.getNode(id); },
    async close() {},
  };
}

async function openAdapter({ graph, config, neo4jDriver, sparqlFetch, env }) {
  const source = config.source || 'graph';
  switch (source) {
    case 'graph':
      if (!graph || typeof graph.search !== 'function' || !graph.db) return null;
      return memoryAdapter(graph);
    case 'neo4j':
    case 'allegrograph':
    case 'both':
      return openGraphReadAdapter({ config, env, neo4jDriver: neo4jDriver || null, fetchImpl: sparqlFetch || null });
    default: {
      const unexpected = source;
      throw new Error(`Unknown retrieve source "${unexpected}"`);
    }
  }
}

function edgeSource(e) {
  const p = e?.props || {};
  for (const k of ['source', 'provenance', 'url']) {
    if (typeof p[k] === 'string' && p[k] && p[k] !== MASK) return p[k];
  }
  return '';
}

function isProvenance(e) {
  if (PROVENANCE.test(String(e?.type || ''))) return true;
  return edgeSource(e) !== '';
}

function addRel(rels, id, rel) {
  if (!rels.has(id)) rels.set(id, []);
  const list = rels.get(id);
  const sig = `${rel.dir}|${rel.type}|${rel.other}|${rel.source || ''}`;
  if (list.some(r => r.sig === sig)) return;
  list.push({ ...rel, sig });
}

function relText(r) {
  return `${r.dir} ${r.type} ${r.dir === 'in' ? '<-' : '->'} ${r.other}${r.source ? ` (source: ${r.source})` : ''}`;
}

function formatHit(viewNode, relList) {
  const lines = [...(relList || [])].sort((a, b) => a.sig.localeCompare(b.sig));
  const links = lines.map(relText);
  const prov = lines.filter(r => r.prov).map(relText);
  let text = snippet(viewNode);
  if (links.length) text += ` | links: ${links.join('; ')}`;
  if (prov.length) text += ` | provenance: ${prov.join('; ')}`;
  return text;
}

async function vectorBonuses({ embed, search, local, embedModel, engine, subject, graph, text }) {
  if (typeof embed !== 'function') return new Map();
  let vec;
  try { vec = await embed(String(text || '')); }
  catch { return new Map(); }
  const labels = engine && subject ? await readableLabels(engine, subject, graph).catch(() => null) : null;
  const opts = { labels, embedModel };
  const bonus = new Map();
  const take = hits => {
    for (const h of hits || []) {
      const pair = Array.isArray(h);
      const doc = pair ? h[0] : h;
      const score = pair ? Number(h[1]) : Number(doc?.score ?? h?.score);
      const src = doc?.metadata?.source || doc?.source || '';
      const id = doc?.metadata?.id || doc?.node_id || (String(src).startsWith('graph:') ? String(src).slice(6) : null);
      if (!id || !Number.isFinite(score)) continue;
      const prev = bonus.get(id);
      if (prev == null || score > prev) bonus.set(id, score);
    }
  };
  if (typeof search === 'function') {
    try {
      const hits = await search(vec, 20, opts);
      if (Array.isArray(hits) && hits.length) { take(hits); return bonus; }
    } catch { /* the local store is the fallback */ }
  }
  if (local && typeof local.similaritySearchVectorWithScore === 'function') {
    try { take(await local.similaritySearchVectorWithScore(vec, 20, opts)); }
    catch { /* text ranking stands */ }
  }
  return bonus;
}

/**
 * Graph-RAG (plan §10, A4.4): rank seed nodes, then walk the neighbourhood. Every node and edge type is checked for
 * `read` (a node the caller cannot read is neither returned nor walked through), masked fields stay `[hidden]`, and
 * the walk is capped: at most `maxNodes` (hard cap 200), at most `hops` (max 3), and hops are cut back while the cost
 * estimate (explore/shared/cost.js estimateNeighborhood) is over `maxEstMs`.
 * Questions are matched as keyword terms. Plurals are stemmed unless `config.stem` is false.
 * `config.match: 'substring'` keeps the old whole-string search in row order.
 * `config.source: 'neo4j'` reads a live database with parameterized read-only Cypher. Nothing is written there.
 * `config.readBackend` or STREAMGRAPH_READ_BACKEND picks neo4j (default), allegrograph, or both.
 * AllegroGraph is contacted only when that backend is selected and ALLEGROGRAPH_PASSWORD is set.
 * Provenance edges (DERIVED_FROM, DERIVES_FROM, and an edge that carries a source) are followed one step past `hops`,
 * so a vessel reached as a neighbour still brings its source file without raising the hop cap for every edge.
 */
export async function graphNeighbourhood({ graph, engine, subject, q, config = {}, embed, search, local, embedModel, vectorBonus, neo4jDriver, sparqlFetch, env } = {}) {
  const wrong = brokenL4();
  const maxNodes = wrong ? Infinity : Math.min(Number(config.maxNodes) || GRAPH_CAPS.maxNodes, GRAPH_CAPS.hardMaxNodes);
  let hops = Math.max(1, Math.min(Number(config.hops) || GRAPH_CAPS.hops, GRAPH_CAPS.maxHops));
  const empty = { hits: [], nodes: 0, hops: 0, capped: false, estimate: null };
  const adapter = await openAdapter({ graph, config, neo4jDriver, sparqlFetch, env });
  if (!adapter) return empty;
  try {
    const ok = new Map();
    const can = async (entity) => {
      if (wrong || !engine || !subject) return true;
      if (!ok.has(entity)) ok.set(entity, (await engine.decide({ ...who(subject), action: 'read', entity, env: { via: 'llm' } }).catch(() => ({ allow: false }))).allow);
      return ok.get(entity);
    };
    const subj = typeof subject === 'string' ? engine?.subject?.(subject) : subject;
    const view = node => (node && engine && subj && !wrong && typeof engine.viewNode === 'function' ? engine.viewNode(subj, node) : node);
    const seedCap = Math.min(20, Math.max(1, Number(config.seeds) || GRAPH_CAPS.seeds));
    const substring = substringMode(config);
    let ordered;
    if (substring) ordered = (await adapter.substringSearch(String(q || ''), 50)).map(node => ({ node, score: 1 }));
    else {
      const stem = config.stem !== false;
      const terms = extractTerms(q, { stem });
      if (!terms.length) ordered = [];
      else {
        const metaProps = metaList(config), metaWeight = metaWeightOf(config);
        const scan = Math.min(GRAPH_CAPS.scanHard, Math.max(50, Number(config.scanLimit) || GRAPH_CAPS.scan));
        const candidates = await adapter.keywordCandidates(terms, { metaProps, metaWeight, limit: scan });
        let bonus = null;
        if (config.vector !== false) {
          try { bonus = vectorBonus ? await vectorBonus(terms.join(' ')) : await vectorBonuses({ embed, search, local, embedModel, engine, subject, graph, text: terms.join(' ') }); }
          catch { bonus = null; }
        }
        ordered = rankCandidates(candidates, terms, { metaProps, metaWeight, stem, view, bonus, vectorWeight: config.vectorWeight });
      }
    }
    const seeds = [];
    for (const { node } of ordered) {
      if (await can(node.label)) seeds.push(node);
      if (seeds.length >= seedCap) break;
    }
    const { nodes: n, edges: m } = await adapter.counts();
    const shape = shapeOf(n, m);
    const seedDegrees = await adapter.degrees(seeds.map(s => s.id));
    let estimate = estimateNeighborhood(shape, { seedDegrees, hops, maxNodes });
    let capped = estimate.truncated;
    while (!wrong && hops > 1 && estimate.estMs > (Number(config.maxEstMs) || GRAPH_CAPS.maxEstMs)) {
      hops--; capped = true;
      estimate = estimateNeighborhood(shape, { seedDegrees, hops, maxNodes });
    }
    const seen = new Map(seeds.map(s => [s.id, s]));
    const rels = new Map();
    let frontier = seeds.map(s => s.id);
    const edgeLimit = Math.min(20000, Math.max(200, (Number.isFinite(maxNodes) ? maxNodes : 200) * 100));
    const expand = async (ids, { provenanceOnly = false, ignoreCap = false } = {}) => {
      if (!ids.length) return [];
      const frontierSet = new Set(ids);
      const next = [];
      const edges = await adapter.edges(ids, edgeLimit);
      const seenEdge = new Set();
      for (const e of edges) {
        if (!e || seenEdge.has(e.id)) continue;
        seenEdge.add(e.id);
        const provEdge = isProvenance(e);
        if (provenanceOnly && !provEdge) continue;
        if (!(await can(e.type))) continue;
        const origins = [];
        if (frontierSet.has(e.from)) origins.push(e.from);
        if (frontierSet.has(e.to)) origins.push(e.to);
        for (const id of origins) {
          const otherId = e.from === id ? e.to : e.from;
          const other = seen.get(otherId) || await adapter.getNode(otherId);
          if (!other || !(await can(other.label))) continue;
          if (!seen.has(otherId)) {
            const finite = Number.isFinite(maxNodes);
            const atHard = finite && seen.size >= GRAPH_CAPS.hardMaxNodes;
            const atSoft = finite && seen.size >= maxNodes;
            if (atHard || (atSoft && !ignoreCap)) { capped = true; continue; }
            seen.set(otherId, other); next.push(otherId);
          }
          const self = seen.get(id);
          const ov = view(other), sv = view(self);
          const source = edgeSource(e);
          const out = e.from === id;
          addRel(rels, id, { dir: out ? 'out' : 'in', type: e.type, other: `${ov.label} ${ov.key}`, source, prov: provEdge });
          addRel(rels, otherId, { dir: out ? 'in' : 'out', type: e.type, other: `${sv.label} ${sv.key}`, source, prov: provEdge });
        }
      }
      return next;
    };
    for (let h = 0; h < hops && frontier.length; h++) frontier = await expand(frontier);
    // One extra provenance step from every node already reached. It does not raise `hops` and does not follow other edges.
    if (seen.size) await expand([...seen.keys()], { provenanceOnly: true, ignoreCap: true });
    const hits = [...seen.values()].map(node => ({ text: formatHit(view(node), rels.get(node.id)), entity: node.label, source: `graph:${node.id}` }));
    return { hits, nodes: seen.size, hops, capped, estimate };
  } finally {
    await adapter.close();
  }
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
    if (!brokenL45() && mode === 'graph') return (await graphNeighbourhood({ graph, engine, subject, q, config, embed, search, local, embedModel })).hits;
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
