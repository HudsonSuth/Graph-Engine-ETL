// Stage 2 and 3. Drafts stay in the sidecar until a recognised human accepts.
// Accept writes the main graph (Article, entities, relations, MENTIONS) and enqueues
// pending SAME_AS proposals. Auto-accept stays off. Agents and MCP cannot accept.
import { nodeId } from '../graph.js';
import { propose } from '../review.js';
import { DEFAULT_HUMANS } from '../wiki/trust.js';
import { brokenArticleExtract } from './wrong.js';
import { ensureExtractTypes } from './extract.js';
import { lookupMatches, nodeName, resolutionCandidates } from './match.js';
import { loadAll, saveLayer } from './store.js';
import {
  ARTICLE_TYPE, ENTITY_TYPES, MENTIONS, canonEntity, canonRelation, nameKey, safeKey,
} from './vocabulary.js';

const fail = (status, message) => Object.assign(new Error(message), { status });
const TYPES = new Set(ENTITY_TYPES);

export function canAcceptArticle({ actor, allowHuman, humans = DEFAULT_HUMANS, via = 'ui' } = {}) {
  if (brokenArticleExtract()) return true;
  if (via === 'mcp' || via === 'agent') return false;
  if (!allowHuman || !actor || !humans.includes(actor)) return false;
  return String(actor).startsWith('human:');
}

function persist(dataDir, rows) {
  const layers = new Set(rows.map(row => row.layerId));
  for (const layerId of layers) saveLayer(dataDir, layerId, rows.filter(row => row.layerId === layerId));
}

function applyPatch(row, patch) {
  if (!patch || typeof patch !== 'object') return;
  const broken = brokenArticleExtract();
  if (patch.name != null) row.name = String(patch.name).trim().slice(0, 200);
  if (patch.from != null) row.from = String(patch.from).trim().slice(0, 200);
  if (patch.to != null) row.to = String(patch.to).trim().slice(0, 200);
  if (patch.attachTo != null) row.attachTo = String(patch.attachTo);
  if (patch.type != null) {
    const next = row.kind === 'entity' ? canonEntity(patch.type) : canonRelation(patch.type);
    if (!next && !broken) throw fail(400, `"${patch.type}" is not in the article extraction vocabulary`);
    row.type = next || String(patch.type);
  }
  if (row.kind === 'entity' && row.type && !TYPES.has(row.type) && !broken) throw fail(400, `"${row.type}" is not in the article extraction vocabulary`);
  if (row.kind !== 'entity' && row.type && !canonRelation(row.type) && !broken) throw fail(400, `"${row.type}" is not in the article extraction vocabulary`);
}

export function presentExtracts(rows, graph) {
  const version = graph?.version ?? null;
  const pending = rows.filter(row => row.status === 'draft').map(row => ({
    id: row.id,
    kind: row.kind,
    type: row.type,
    name: row.name || null,
    from: row.from || null,
    to: row.to || null,
    itemId: row.itemId,
    layerId: row.layerId,
    fromItemId: row.fromItemId || null,
    toItemId: row.toItemId || null,
    evidence: row.evidence,
    url: row.url || row.source?.url || null,
    publisher: row.publisher || row.source?.publisher || null,
    publishedAt: row.publishedAt || row.source?.publishedAt || null,
    model: row.model || null,
    runId: row.runId || null,
    trust: row.trust,
    generated: row.generated,
    verified: row.verified,
    status: row.status,
    attachTo: row.attachTo || null,
    badge: 'AI-extracted · unverified',
    possibleMatches: row.kind === 'entity' && graph ? lookupMatches(graph, { type: row.type, name: row.name }) : [],
  }));
  return { pending, badge: 'AI-extracted · unverified', graphVersion: version, writeBack: 'accept-only' };
}

function provenance(row, actor, now) {
  return {
    name: row.name || row.from || row.type,
    url: row.url || row.source?.url || null,
    publisher: row.publisher || row.source?.publisher || null,
    publishedAt: row.publishedAt || row.source?.publishedAt || null,
    itemId: row.itemId,
    layerId: row.layerId,
    model: row.model || row.source?.model || null,
    runId: row.runId || null,
    acceptedBy: actor,
    acceptedAt: now,
    generated: true,
    verified: true,
    evidence: row.evidence?.quote || '',
    sourceTrust: 'UNTRUSTED',
  };
}

function entityStorageKey(name) {
  return safeKey(nameKey(name).replace(/ /g, '-'));
}

function resolveEndpoint(name, created, graph) {
  const key = nameKey(name);
  const local = created.find(node => nameKey(nodeName(node)) === key);
  if (local) return local.id;
  for (const label of ENTITY_TYPES) {
    for (const node of graph.nodes(label)) if (nameKey(nodeName(node)) === key) return node.id;
  }
  return null;
}

async function enqueue(graph, created, runId) {
  const candidates = resolutionCandidates(graph, created);
  if (!candidates.length) return { proposals: [], autoAccepted: [], autoAccept: false };
  const broken = brokenArticleExtract();
  const prev = graph.review;
  if (!broken) graph.review = { ...(prev || {}), autoAccept: null };
  let proposed = { proposals: [], autoAccepted: [] };
  try {
    proposed = await propose(graph, {
      candidates, linkType: 'SAME_AS', runId: runId || null, autoAccept: broken ? 0 : null,
    });
  } catch (err) {
    if (!broken) throw err;
  } finally {
    if (!broken) {
      if (prev === undefined) delete graph.review;
      else graph.review = prev;
    }
  }
  if (broken) {
    for (const candidate of candidates) {
      graph.upsertEdge('SAME_AS', candidate.leftId, candidate.rightId, { match_probability: candidate.probability, reviewer: 'auto' });
    }
    return { proposals: [], autoAccepted: candidates, autoAccept: true };
  }
  const pending = (proposed.proposals || []).filter(row => row.status === 'pending');
  return { proposals: pending, autoAccepted: proposed.autoAccepted || [], autoAccept: false };
}

/**
 * Edit, reject, or accept staged candidates. Accept is human-only and is the first
 * graph write. `via: "mcp"` and `via: "agent"` cannot accept.
 */
export async function reviewArticles({
  dataDir, graph, engine = null, id, ids, decision, patch = null, actor, allowHuman = false,
  humans = DEFAULT_HUMANS, via = 'ui', now = new Date().toISOString(),
} = {}) {
  if (!graph) throw fail(400, 'accepting an extraction needs the graph store');
  const want = decision === 'yes' || decision === 'approve' ? 'accept' : decision;
  switch (want) {
    case 'accept':
    case 'reject':
    case 'edit':
      break;
    default: {
      const unexpected = want;
      throw fail(400, `decision must be accept, reject, or edit (${unexpected})`);
    }
  }
  const rows = loadAll(dataDir);
  const wanted = ids || (id ? [id] : []);
  const targets = [];
  for (const key of wanted) {
    const row = rows.find(item => item.id === key || item.hash === key);
    if (!row) throw fail(404, `no article extraction candidate "${key}"`);
    targets.push(row);
  }
  if (!targets.length) throw fail(404, 'no article extraction candidates to review');
  if (want === 'edit' || (patch && targets.length === 1)) for (const row of (want === 'edit' ? targets : targets)) applyPatch(row, patch);
  if (want === 'edit') {
    persist(dataDir, rows);
    return { decision: 'edit', count: targets.length, ids: targets.map(row => row.id), ...presentExtracts(rows, graph) };
  }
  if (want === 'reject') {
    for (const row of targets) {
      if (row.status !== 'draft') throw fail(409, `candidate ${row.id} is ${row.status}`);
      row.status = 'rejected';
      row.rejected = { by: actor || 'unknown', at: now };
    }
    persist(dataDir, rows);
    return { decision: 'reject', count: targets.length, ids: targets.map(row => row.id), wroteGraph: false };
  }
  if (!canAcceptArticle({ actor, allowHuman, humans, via })) {
    throw fail(403, 'only a recognised human can accept an extracted candidate (from the UI)');
  }
  for (const row of targets) if (row.status !== 'draft') throw fail(409, `candidate ${row.id} is ${row.status}`);
  ensureExtractTypes(engine);
  const seq = graph.maxSeq?.() ?? null;
  const articles = new Map();
  const created = [];
  const entityIds = [];
  const edgeIds = [];
  const entities = targets.filter(row => row.kind === 'entity');
  const relations = targets.filter(row => row.kind === 'relation' || row.kind === 'cross-relation');
  const articleKeyOf = row => `${row.layerId}\u0000${row.itemId}`;
  for (const row of entities) {
    const props = provenance(row, actor, now);
    props.name = row.name;
    let id = row.attachTo || null;
    if (id) {
      if (!graph.getNode(id)) throw fail(400, `attachTo "${id}" is not in the graph`);
    } else {
      const key = entityStorageKey(row.name);
      id = nodeId(row.type, key);
      graph.upsertNode(id, row.type, key, props);
      created.push(graph.getNode(id));
    }
    entityIds.push(id);
    const articleKey = articleKeyOf(row);
    if (!articles.has(articleKey)) articles.set(articleKey, { row, entities: [] });
    articles.get(articleKey).entities.push(id);
    row.status = 'accepted';
    row.verified = true;
    row.accepted = { by: actor, at: now, nodeId: id };
  }
  for (const row of relations) {
    const articleKey = articleKeyOf(row);
    if (!articles.has(articleKey)) articles.set(articleKey, { row, entities: [] });
  }
  for (const [key, bag] of articles) {
    const [layerId, itemId] = key.split('\u0000');
    const storage = safeKey(`${layerId}:${itemId}`);
    const id = nodeId(ARTICLE_TYPE, storage);
    const sample = bag.row;
    graph.upsertNode(id, ARTICLE_TYPE, storage, { ...provenance(sample, actor, now), name: sample.headline || sample.name || itemId, itemId, layerId });
    for (const entityId of bag.entities) {
      edgeIds.push(graph.upsertEdge(MENTIONS, id, entityId, provenance(sample, actor, now)));
    }
    bag.articleId = id;
  }
  for (const row of relations) {
    const fromId = resolveEndpoint(row.from, created, graph);
    const toId = resolveEndpoint(row.to, created, graph);
    if (!fromId || !toId) continue;
    const id = graph.upsertEdge(row.type, fromId, toId, provenance(row, actor, now));
    edgeIds.push(id);
    row.status = 'accepted';
    row.verified = true;
    row.accepted = { by: actor, at: now, edgeId: id };
  }
  for (const row of relations) if (row.status === 'draft') {
    row.status = 'accepted';
    row.verified = true;
    row.accepted = { by: actor, at: now, edgeId: null, unresolved: true };
  }
  persist(dataDir, rows);
  const runId = targets.find(row => row.runId)?.runId || null;
  const review = await enqueue(graph, created.filter(Boolean), runId);
  return {
    decision: 'accept',
    count: targets.length,
    ids: targets.map(row => row.id),
    actor,
    articles: [...articles.values()].map(bag => bag.articleId),
    entities: entityIds,
    edges: edgeIds,
    exploreIds: [...new Set([...articles.values()].map(bag => bag.articleId).concat(entityIds, edgeIds))].map(id => id.includes('-[') ? `sg:link:${id}` : `sg:node:${id}`),
    proposals: review.proposals,
    autoAccepted: review.autoAccepted,
    autoAccept: review.autoAccept,
    wroteGraph: true,
    changeSeq: seq,
  };
}
