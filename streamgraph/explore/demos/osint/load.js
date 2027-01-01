// Load the bundled OSINT demo into a running StreamGraph graph. Offline only.
import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { bindMarkings } from '../../../src/markings.js';
import { createEngine } from '../../../src/record-match/engine.js';
import { persistMatches } from '../../../src/record-match/persist.js';
import { queueMatches } from '../../../src/record-match/review.js';
import { DEFAULT_MAPPINGS } from '../../../src/record-match/config.js';
import { OSINT_DIR, buildOsintGraph } from './graph.js';
import { OSINT_DATASET, grantOsintDemoRoles } from './local-demo.js';

export const OSINT_EXPLORE_PATH = '/explore?view=osint-opening&style=/explore/osint-style.json';

export function publishOsintStyle() {
  const src = join(OSINT_DIR, 'style.json');
  const dest = join(OSINT_DIR, '../../public/osint-style.json');
  try {
    if (readFileSync(dest, 'utf8') === readFileSync(src, 'utf8')) return;
  } catch { /* first publish */ }
  copyFileSync(src, dest);
}

const MATCH_MAPPINGS = {
  ...DEFAULT_MAPPINGS,
  payroll: { person: { name: ['name'], email: ['email'], phone: ['phone'], city: ['city'] } },
  shipping: { person: { name: ['name'], email: ['email'], phone: ['phone'], city: ['city'] } },
  registry: { organization: { name: ['name'], address: ['address'], city: ['city'], region: ['region'], country: ['country'] } },
  osint: {
    person: { name: ['name'], email: ['email'], phone: ['phone'], city: ['city'] },
    organization: { name: ['name'], address: ['address'], city: ['city'], region: ['region'], country: ['country'] },
  },
};

export async function loadOsintDemo({ graph, app, ex, datasetRoles = null, log = () => {} } = {}) {
  if (!graph) throw new Error('graph is required');
  publishOsintStyle();
  const built = buildOsintGraph();
  // Pause the live adapter so a bulk load is one snapshot, not one drain per row.
  // Per-row drains were fast on Linux and stalled the Windows CI runner.
  const adapter = ex?.adapter;
  adapter?.stop();
  graph.clear();
  for (const n of built.nodes) graph.upsertNode(n.id, n.label, n.key, { ...n.props, dataset: OSINT_DATASET });
  for (const e of built.links) graph.upsertEdge(e.type, e.from, e.to, e.props);

  bindMarkings(graph, {
    markings: {
      clearance: process.env.STREAMGRAPH_CLEARANCE || 'INTERNAL',
      types: { Person: 'INTERNAL', Account: 'INTERNAL', Transfer: 'INTERNAL', Phone: 'PII', Email: 'PII' },
      properties: {
        'Person.email': 'PII', 'Person.phone': 'PII', 'Person.dob': 'PII',
        'Transfer.amount': 'INTERNAL', 'Organization.summary': 'INTERNAL',
      },
    },
  });

  const engine = createEngine({ enabled: true, mappings: MATCH_MAPPINGS });
  engine.ingest(built.matchRecords);
  persistMatches(graph, engine);
  const queued = await queueMatches(graph, engine, { runId: 'osint-demo' });
  for (const n of graph.nodes()) {
    if (n.props?.dataset === OSINT_DATASET) continue;
    graph.upsertNode(n.id, n.label, n.key, { dataset: OSINT_DATASET });
  }
  grantOsintDemoRoles(datasetRoles || app?.datasetRoles || null);
  if (app) {
    app.recordMatch = { engine, enabled: true, metrics: engine.metrics };
    app.osintDemo = {
      loaded: true,
      nodes: graph.counts().nodes,
      links: graph.counts().edges,
      review: queued.proposals?.length ?? queued.length ?? 0,
      explore: OSINT_EXPLORE_PATH,
      wrong: built.droppedBridgeLinks > 0,
    };
  }

  if (ex?.views) {
    try { ex.views.importBundle(JSON.parse(readFileSync(join(OSINT_DIR, 'views.json'), 'utf8')), { seed: true, origin: 'seed' }); }
    catch (e) { log?.(`[osint-demo] saved views: ${e.message}`); }
  }
  if (adapter) {
    adapter.start();
    await adapter.flush();
  } else if (ex?.adapter?.flush) {
    await ex.adapter.flush();
  }

  // Register policy fields now. The first Explore session used to do this, one SQLite commit per field.
  try { app?.onTick?.(); } catch (e) { log?.(`[osint-demo] policy fields: ${e.message}`); }

  const counts = graph.counts();
  log?.(`[osint-demo] ${counts.nodes} nodes, ${counts.edges} links, review queue ${app?.osintDemo?.review ?? 0}`);
  return { ...built, counts, review: app?.osintDemo?.review ?? 0, explore: OSINT_EXPLORE_PATH };
}

export function osintDemoStatus(app, graph) {
  const loaded = !!app?.osintDemo?.loaded || !!graph?.getNode?.('Organization:highlander-ridge');
  return {
    loaded,
    nodes: graph?.counts?.().nodes ?? 0,
    links: graph?.counts?.().edges ?? 0,
    review: app?.osintDemo?.review ?? 0,
    explore: OSINT_EXPLORE_PATH,
    storyline: loaded ? buildOsintGraph().storyline : null,
  };
}
