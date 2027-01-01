// Cross-source record matching demo. Loads the labeled GLEIF / EDGAR / FDIC /
// FFIEC fixture plus person, place, and account examples, then serves Explore.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../graph.js';
import { attachShacl } from '../shacl/gate.js';
import { handleRecordMatch, loadDemo } from './http.js';
import { enableDemoLocal } from '../demo-local.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PAGE = join(ROOT, 'explore', 'public', 'record-match.html');

export async function startRecordMatchDemo({ port = 0, host = '127.0.0.1' } = {}) {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode: 'off', log: () => {} });
  const app = { recordMatch: null };
  const loaded = await loadDemo(app, graph);
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${host}`);
    const send = (code, body, type = 'application/json') => {
      res.writeHead(code, { 'content-type': type });
      res.end(type === 'application/json' ? JSON.stringify(body) : body);
    };
    try {
      if (url.pathname === '/' || url.pathname === '/explore/record-match' || url.pathname === '/record-match') {
        const html = await readFile(PAGE, 'utf8');
        return send(200, html, 'text/html; charset=utf-8');
      }
      if (url.pathname.startsWith('/api/record-match')) {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const raw = Buffer.concat(chunks).toString('utf8');
        const posted = raw ? JSON.parse(raw) : {};
        const out = await handleRecordMatch(app, graph, req, url, posted);
        return send(out.status, out.body);
      }
      send(404, { error: 'not found' });
    } catch (e) {
      send(400, { error: e.message });
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, resolve);
  });
  const addr = server.address();
  return {
    server, graph, app, loaded,
    port: addr.port,
    url: `http://${host}:${addr.port}/explore/record-match`,
    close: () => new Promise(resolve => server.close(resolve)),
  };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  enableDemoLocal();
  const serve = process.argv.includes('--serve');
  const demo = await startRecordMatchDemo({ port: serve ? Number(process.env.PORT || 8080) : 0 });
  const { metrics, engine } = demo.loaded;
  const clusters = engine.listClusters().filter(c => c.memberIds.length > 1);
  console.log(JSON.stringify({
    records: engine.records.size,
    clusters: clusters.length,
    matches: engine.metrics.matches,
    precision: Number(metrics.precision.toFixed(4)),
    recall: Number(metrics.recall.toFixed(4)),
    f1: Number(metrics.f1.toFixed(4)),
    dev: metrics.dev,
    holdout: metrics.holdout,
    golden: clusters.map(c => ({ id: c.golden.id, label: c.golden.label, sources: c.golden.sources.map(s => s.source), members: c.memberIds })),
  }, null, 2));
  if (serve) {
    console.log(`Explore: ${demo.url}`);
  } else {
    await demo.close();
    graphClose(demo);
  }
}

function graphClose(demo) {
  try { demo.graph.close(); } catch {}
}
