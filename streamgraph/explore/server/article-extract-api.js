// HTTP surface for OSINT article extraction. The browser sends layerId + itemId only.
// Accept is the UI human. Staging never writes the graph.
import { als } from './access.js';
import { extractArticles, ensureExtractTypes } from '../../src/article-extract/extract.js';
import { presentExtracts, reviewArticles } from '../../src/article-extract/review.js';
import { loadAll } from '../../src/article-extract/store.js';
import { DEFAULT_HUMANS } from '../../src/wiki/trust.js';
import { discoverOllama } from '../../src/llm/model-picker.js';

const fail = (status, message) => Object.assign(new Error(message), { status });

function dataDirOf(ex) {
  return ex.config?.dataDir || ex.app?.dataDir || null;
}

function harnessOf(ex) {
  return ex.wiki?.llm?.harness || ex.app?.llmContext?.()?.harness || ex.studio?.llm || null;
}

function engineOf(ex) {
  return ex.studio?.engine || ex.wiki?.llm?.engine || null;
}

export function asArticleUI(ex) {
  const store = als.getStore();
  const engine = engineOf(ex);
  const settingsUser = engine?.store?.read?.()?.settings?.activeUser;
  const subjectId = store?.who?.subject?.id || ex.config?.uiActAs || settingsUser || 'owner';
  const testAs = !!store?.who?.testAs;
  const mapped = ex.wiki?.humanFor?.(subjectId) || null;
  const humanActor = mapped || (subjectId === 'owner' ? DEFAULT_HUMANS[0] : null);
  const human = !!humanActor && !testAs && DEFAULT_HUMANS.includes(humanActor);
  return {
    subjectId,
    human,
    humanActor,
    actor: human ? humanActor : `process:explore-ui:${subjectId}`,
    allowHuman: human,
    via: 'ui',
  };
}

function reveal(ex, exploreIds) {
  const sessions = ex.service?.sessions;
  if (!sessions || !exploreIds?.length) return;
  for (const session of sessions.values()) session.addToWorkingSet?.(exploreIds);
}

export async function handleArticleExtract(ex, req, url, body) {
  const path = url.pathname;
  const graph = ex.app?.graph;
  const dataDir = dataDirOf(ex);
  const engine = engineOf(ex);
  if (req.method === 'GET' && path === '/api/explore/osint/extracts') {
    ensureExtractTypes(engine);
    const layerId = url.searchParams.get('layerId');
    const rows = loadAll(dataDir).filter(row => !layerId || row.layerId === layerId);
    return { status: 200, body: presentExtracts(rows, graph) };
  }
  if (req.method === 'POST' && path === '/api/explore/osint/extract') {
    const harness = harnessOf(ex);
    if (!harness) throw fail(503, 'No chat model is configured. Article extraction uses the local model by default.');
    const as = asArticleUI(ex);
    const cfg = harness.models?.() || {};
    const requested = body?.model || cfg.defaults?.chat;
    const entry = cfg.models?.[requested];
    const ollamaDiscovery = entry?.provider === 'ollama'
      ? await discoverOllama({ baseURL: entry.baseURL, fetchImpl: ex.modelFetch })
      : null;
    const result = await extractArticles({
      request: body || {}, cache: ex.osint, dataDir, harness, graph, engine,
      subject: as.subjectId, model: body?.model || null, exportOptIn: body?.exportOptIn === true, ollamaDiscovery,
    });
    return { status: 200, body: { ...result, staged: true, badge: 'AI-extracted · unverified' } };
  }
  if (req.method === 'POST' && path === '/api/explore/osint/extracts/review') {
    const as = asArticleUI(ex);
    const result = await reviewArticles({
      dataDir, graph, engine, id: body?.id, ids: body?.ids, decision: body?.decision, patch: body?.patch || null,
      actor: as.actor, allowHuman: as.allowHuman, via: as.via,
    });
    if (result.decision === 'accept') {
      try { ex.app?.onTick?.(); } catch { /* access rules catch up on the next tick */ }
      await ex.adapter?.flush?.();
      reveal(ex, result.exploreIds);
    }
    return { status: 200, body: result };
  }
  return { status: 404, body: { error: 'not found' } };
}
