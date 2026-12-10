// Explore initial-load bench: build, ingest, and POST /api/explore/session on 127.0.0.1.
//   npm run bench:load
// The printed "before" row is the measurement taken on main 86585d5 before this change, on this machine.
import { performance } from 'node:perf_hooks';
import { createServer, request } from 'node:http';
import { createExplore, loadConfig } from '../server/app.js';
import { buildGeoGraph, ingestGeo, loadGeoFixture } from '../demos/geo/graph.js';
import { join } from 'node:path';

const GEO_CFG = join(import.meta.dirname, '../demos/geo/explore.config.json');
const fx = loadGeoFixture();
const ms = t => +(performance.now() - t).toFixed(1);

async function loadGeo(since) {
  const ex = await createExplore({ config: loadConfig(GEO_CFG), log: () => {} });
  const tBuild = performance.now();
  const g = buildGeoGraph(fx, { since });
  const buildMs = ms(tBuild);
  const tIn = performance.now();
  await ingestGeo(ex, g, {});
  return { ex, nodes: g.nodes.length, links: g.links.length, buildMs, ingestMs: ms(tIn) };
}

function postSession(port, headers) {
  return new Promise((resolve, reject) => {
    const t = performance.now();
    const req = request({ hostname: '127.0.0.1', port, path: '/api/explore/session', method: 'POST', headers: { 'content-type': 'application/json', 'content-length': '2', ...headers } }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve({ ms: ms(t), status: res.statusCode, enc: res.headers['content-encoding'] || 'identity', bytes: Buffer.concat(chunks).length }));
    });
    req.on('error', reject);
    req.end('{}');
  });
}

async function sessionHttp(ex) {
  const srv = createServer((req, res) => ex.handle(req, res, new URL(req.url, 'http://127.0.0.1')));
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const median = async headers => {
    const xs = [];
    for (let i = 0; i < 5; i++) xs.push(await postSession(port, headers));
    xs.sort((a, b) => a.ms - b.ms);
    return xs[2];
  };
  await postSession(port, {});
  const plain = await median({});
  const gzip = await median({ 'accept-encoding': 'gzip' });
  const br = await median({ 'accept-encoding': 'br' });
  await new Promise(r => srv.close(r));
  return { plain, gzip, br };
}

const BEFORE = [
  { label: 'geo october', nodes: 2717, links: 1719, buildMs: 217, ingestMs: 81, plainMs: 38, plainBytes: 2174559, gzipBytes: 203315, brBytes: null, layoutMs: 3083 },
  { label: 'geo all', nodes: 10419, links: 6490, buildMs: 824, ingestMs: 351, plainMs: null, plainBytes: 8441308, gzipBytes: 783665, brBytes: null, layoutMs: 9520 },
  { label: 'synthetic 10k', nodes: 10000, links: 20000, buildMs: null, ingestMs: 516, plainMs: null, plainBytes: 9879442, gzipBytes: 512758, brBytes: null, layoutMs: null },
];

const oct = await loadGeo('2026-10-01');
const octHttp = await sessionHttp(oct.ex);
const all = await loadGeo(null);
const allHttp = await sessionHttp(all.ex);
const syn = await createExplore({ config: loadConfig(GEO_CFG), log: () => {} });
const tSyn = performance.now();
await syn.synthetic(10000, 20000, 5);
const synIngest = ms(tSyn);
const synHttp = await sessionHttp(syn);

const after = [
  { label: 'geo october', nodes: oct.nodes, links: oct.links, buildMs: oct.buildMs, ingestMs: oct.ingestMs, ...octHttp },
  { label: 'geo all', nodes: all.nodes, links: all.links, buildMs: all.buildMs, ingestMs: all.ingestMs, ...allHttp },
  { label: 'synthetic 10k', nodes: 10000, links: 20000, buildMs: null, ingestMs: synIngest, ...synHttp },
];

console.log('Before (main 86585d5, same machine). gzip/br bytes are offline zlib of the JSON; the server did not compress. Force layout ran even for mode=map.');
console.log('| graph | nodes | build ms | ingest ms | session ms | raw bytes | gzip bytes | br bytes | force layout ms |');
console.log('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const r of BEFORE) console.log(`| ${r.label} | ${r.nodes} | ${r.buildMs ?? ''} | ${r.ingestMs} | ${r.plainMs ?? ''} | ${r.plainBytes} | ${r.gzipBytes} | ${r.brBytes ?? ''} | ${r.layoutMs ?? ''} |`);
console.log('\nAfter. Session columns are the median of 5 POSTs. gzip/br bytes are what the socket sent (Content-Encoding). Map mode skips force layout; graph and split still run it (unchanged, ~3.1 s / ~9.5 s).');
console.log('| graph | nodes | build ms | ingest ms | plain ms | raw bytes | gzip ms | gzip bytes | br ms | br bytes |');
console.log('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
for (const r of after) {
  console.log(`| ${r.label} | ${r.nodes} | ${r.buildMs ?? ''} | ${r.ingestMs} | ${r.plain.ms} | ${r.plain.bytes} | ${r.gzip.ms} | ${r.gzip.bytes} | ${r.br.ms} | ${r.br.bytes} |`);
}
console.log('encodings', after.map(r => ({ label: r.label, plain: r.plain.enc, gzip: r.gzip.enc, br: r.br.enc, gzipStatus: r.gzip.status })));

await oct.ex.close();
await all.ex.close();
await syn.close();
