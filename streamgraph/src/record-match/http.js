// HTTP handlers for cross-source matching. Disabled unless record matching is on.
import { compilePolicy } from '../markings.js';
import { decideMatch, matchQueue, queueMatches } from './review.js';
import { persistMatches, persistSources } from './persist.js';
import { labeledFixture, scoreClusters, scoreSplit } from './fixture.js';
import { createEngine } from './engine.js';
import { scoreWithSplinkIfAvailable } from './splink.js';

export function ensureMatcher(app, cfg = {}) {
  if (app.recordMatch?.engine) return app.recordMatch.engine;
  const engine = createEngine({ enabled: true, ...cfg });
  app.recordMatch = { engine, enabled: true };
  return engine;
}

export async function loadDemo(app, graph) {
  const engine = ensureMatcher(app, { enabled: true });
  const fixture = labeledFixture();
  persistSources(graph, fixture.records);
  engine.ingest(fixture.records);
  persistMatches(graph, engine);
  await queueMatches(graph, engine, { runId: 'record-match-demo' });
  await scoreWithSplinkIfAvailable(engine, { preferSplink: false });
  const metrics = {
    ...scoreClusters(engine, fixture.truth),
    dev: scoreSplit(engine, fixture, 'dev'),
    holdout: scoreSplit(engine, fixture, 'holdout'),
  };
  app.recordMatch.metrics = metrics;
  app.recordMatch.fixture = fixture;
  return { engine, fixture, metrics };
}

function policyFrom(url, graph) {
  const clearance = url.searchParams.get('clearance');
  if (!clearance) return graph?.markings || compilePolicy({});
  return compilePolicy({ ...(graph?.markings || {}), clearance });
}

export async function handleRecordMatch(app, graph, req, url, body) {
  const path = url.pathname;
  const enabled = !!(app.recordMatch?.enabled || app.recordMatch?.engine);
  if (path === '/api/record-match/status' && req.method === 'GET') {
    return { status: 200, body: { enabled, metrics: app.recordMatch?.metrics || null, engine: enabled ? 'record-match' : null } };
  }
  if (!enabled && path !== '/api/record-match/demo') {
    return { status: 200, body: { enabled: false } };
  }
  if (path === '/api/record-match/demo' && req.method === 'POST') {
    const loaded = await loadDemo(app, graph);
    return { status: 200, body: { enabled: true, metrics: loaded.metrics, clusters: loaded.engine.view().clusters.length } };
  }
  const engine = app.recordMatch.engine;
  const policy = policyFrom(url, graph);
  if (path === '/api/record-match/clusters' && req.method === 'GET') {
    return { status: 200, body: engine.view(policy) };
  }
  if (path === '/api/record-match/golden' && req.method === 'GET') {
    const golden = engine.viewGolden(url.searchParams.get('id'), policy);
    return golden ? { status: 200, body: golden } : { status: 404, body: { error: 'not found' } };
  }
  if (path === '/api/record-match/explain' && req.method === 'GET') {
    const explanation = engine.viewExplain(url.searchParams.get('a'), url.searchParams.get('b'), policy);
    return explanation ? { status: 200, body: explanation } : { status: 404, body: { error: 'not found' } };
  }
  if (path === '/api/record-match/queue' && req.method === 'GET') {
    return { status: 200, body: { proposals: matchQueue(graph, engine, { policy }) } };
  }
  if (path === '/api/record-match/run' && req.method === 'POST') {
    const records = Array.isArray(body?.records) ? body.records : [];
    persistSources(graph, records);
    engine.ingest(records);
    persistMatches(graph, engine);
    const queued = await queueMatches(graph, engine, { runId: body?.runId || null, policy });
    return { status: 200, body: { enabled: true, queued: queued.proposals.length, metrics: engine.metrics } };
  }
  if ((path === '/api/record-match/accept' || path === '/api/record-match/reject' || path === '/api/record-match/split') && req.method === 'POST') {
    const decision = path.endsWith('accept') ? 'accept' : path.endsWith('reject') ? 'reject' : 'split';
    const result = await decideMatch(graph, engine, {
      decision,
      proposalId: body?.proposalId,
      actor: body?.actor || 'owner',
      clusterId: body?.clusterId,
      recordId: body?.recordId,
      policy,
      tboxId: body?.tbox || graph.validation?.tbox,
    });
    persistMatches(graph, engine);
    return { status: 200, body: result };
  }
  return { status: 404, body: { error: 'not found' } };
}
