// FIBO financial demo: FIBO EXMP individuals (MIT) + a small GLEIF LEI slice (CC0)
// + public-domain SEC EDGAR, FDIC BankFind, and FFIEC NIC slices.
//   npm run demo:fibo
// Explore: http://127.0.0.1:8080/explore?style=/explore/fibo-style.json
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { startCombined } from '../../combined.js';
import { loadConfig } from '../../server/app.js';
import { attachShacl } from '../../../src/shacl/gate.js';
import { auditGraph, slimViolation } from '../../../src/shacl/validate.js';
import { exportGraph } from '../../../src/rdf/layer.js';
import { FIBO_DIR, buildFiboGraph, classIriFor, ingestFibo, loadFiboGraphStore, relIrisFor } from './graph.js';
import { enableDemoLocal } from '../../../src/demo-local.js';

export const APP_ROOT = join(FIBO_DIR, '../../..');
export function publishStyle() { copyFileSync(join(FIBO_DIR, 'style.json'), join(APP_ROOT, 'explore/public/fibo-style.json')); }

export async function validateFiboDemo() {
  const { graph } = loadFiboGraphStore();
  await attachShacl(graph, { tbox: 'fibo', mode: 'strict', log: () => {} });
  const violations = (await auditGraph(graph, 'fibo')).map(slimViolation);
  return { graph, violations, nodes: graph.nodes().length, edges: graph.edges().length };
}

export async function exportFiboRdf(graph) {
  return exportGraph(graph, {
    format: 'jsonld',
    classIri: classIriFor,
    relIris: relIrisFor,
    context: {
      '@version': 1.1,
      fibo: 'https://streamgraph.local/kb/fibo#',
      'fibo-be-le-lp': 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/LegalPersons/',
      'fibo-be-oac-cctl': 'https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/CorporateControl/',
    },
  });
}

export async function startFiboDemo({ port = Number(process.env.PORT || 8080), dataDir, log = console.log, config: over = {} } = {}) {
  enableDemoLocal();
  publishStyle();
  const base = loadConfig(join(FIBO_DIR, 'explore.config.json'));
  const config = { ...base, ...over };
  const dir = dataDir || join(APP_ROOT, 'data/fibo-demo'); mkdirSync(dir, { recursive: true });
  const app = await startCombined({ port, dataDir: dir, graphFile: ':memory:', demo: false, runAtBoot: false, log, config, holdReady: true });
  const built = buildFiboGraph();
  try {
    await ingestFibo(app.ex, built);
    await attachShacl(app.sg.app.graph, { tbox: 'fibo', mode: 'warn', log });
  } finally { app.markReady(); }
  const report = await validateFiboDemo();
  const rdf = await exportFiboRdf(report.graph);
  const b = `http://127.0.0.1:${app.port}`;
  const urls = {
    explore: `${b}/explore?style=/explore/fibo-style.json`,
    rdf: `${b}/api/explore/x/rdf?format=jsonld`,
    shacl: `${b}/api/shacl`,
    mcp: `${b}/mcp`,
  };
  log?.(`[fibo-demo] ${built.nodes.length} nodes, ${built.links.length} links (FIBO EXMP MIT + GLEIF CC0 + EDGAR/FDIC/FFIEC public domain, retrieved ${built.meta.retrieved})`);
  log?.(`[fibo-demo] SHACL fibo TBox: ${report.violations.length} violation(s) across ${report.nodes} nodes / ${report.edges} edges`);
  if (report.violations.length) log?.(JSON.stringify(report.violations.slice(0, 8), null, 2));
  log?.(`[fibo-demo] JSON-LD export ${rdf.text.length} bytes`);
  log?.(`Explore: ${urls.explore}\nRDF: ${urls.rdf}\nSHACL: ${urls.shacl}\nMCP: ${urls.mcp}`);
  return { ...app, graph: built, urls, validation: report, rdf };
}

if (process.argv[1]?.endsWith('run.js')) await startFiboDemo();
