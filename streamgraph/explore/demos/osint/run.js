// Highlander Ridge OSINT demo: bundled synthetic graph, no network, no sidecars.
//   npm run demo:osint
// Explore: http://127.0.0.1:8080/explore?view=osint-opening&style=/explore/osint-style.json
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { startCombined } from '../../combined.js';
import { loadConfig } from '../../server/app.js';
import { enableOsintDemoLocal } from './local-demo.js';
import { OSINT_DIR, } from './graph.js';
import { loadOsintDemo, OSINT_EXPLORE_PATH, publishOsintStyle } from './load.js';

export const APP_ROOT = join(OSINT_DIR, '../../..');

export async function startOsintDemo({ port = Number(process.env.PORT || 8080), dataDir, log = console.log, config: over = {} } = {}) {
  enableOsintDemoLocal();
  publishOsintStyle();
  const base = loadConfig(join(OSINT_DIR, 'explore.config.json'));
  const config = {
    ...base,
    ...over,
    savedViews: { seedFile: join(OSINT_DIR, 'views.json') },
    geo: { ...base.geo, ...(over.geo || {}), basemap: 'offline' },
    markings: { ...(base.markings || {}), ...(over.markings || {}), clearance: process.env.STREAMGRAPH_CLEARANCE || 'INTERNAL' },
  };
  const dir = dataDir || join(APP_ROOT, 'data/osint-demo');
  mkdirSync(dir, { recursive: true });
  const app = await startCombined({ port, dataDir: dir, graphFile: ':memory:', demo: false, runAtBoot: false, log, config, holdReady: true });
  try {
    await loadOsintDemo({ graph: app.sg.app.graph, app: app.sg.app, ex: app.ex, datasetRoles: app.sg.studio?.datasetRoles, log });
  } finally {
    app.markReady();
  }
  const b = `http://127.0.0.1:${app.port}`;
  const urls = { explore: `${b}${OSINT_EXPLORE_PATH}`, home: `${b}/`, mcp: `${b}/mcp` };
  log?.(`Explore: ${urls.explore}\nHome: ${urls.home}`);
  const close = app.close.bind(app);
  return {
    ...app,
    urls,
    close: async () => {
      await close();
      try { app.sg.app.graph?.close?.(); } catch { /* already closed */ }
      try { app.sg.studio?.policy?.g?.close?.(); } catch { /* already closed */ }
      try { app.ex?.history?.close?.(); } catch { /* already closed */ }
    },
  };
}

if (process.argv[1]?.endsWith('run.js')) await startOsintDemo();
