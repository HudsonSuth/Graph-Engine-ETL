// Local SPARQL 1.1 endpoint for tests. Binds 127.0.0.1 only. No AllegroGraph process.
import http from 'node:http';
import { applyUpdate, evalSelect, TripleStore } from './sparql-engine.js';
import { stripSparqlLiterals } from '../src/rdf/terms.js';

export function startSparqlMock() {
  const store = new TripleStore();
  const requests = [];
  const server = http.createServer(async (req, res) => {
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const raw = Buffer.concat(chunks).toString('utf8');
      const type = String(req.headers['content-type'] || '');
      const query = type.includes('application/x-www-form-urlencoded')
        ? (new URLSearchParams(raw).get('query') || '')
        : raw;
      requests.push({ method: req.method, url: req.url || '', query, authorization: String(req.headers.authorization || '') });
      const stripped = stripSparqlLiterals(query);
      if (/^\s*(SELECT|ASK|CONSTRUCT|DESCRIBE)\b/i.test(stripped)) {
        const json = evalSelect(store, query);
        res.writeHead(200, { 'content-type': 'application/sparql-results+json' });
        res.end(JSON.stringify(json));
        return;
      }
      applyUpdate(store, query);
      res.writeHead(200, { 'content-type': 'text/plain' });
      res.end('OK');
    } catch (err) {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
      res.end(String(err?.message || err));
    }
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({
        url: `http://127.0.0.1:${port}/repositories/streamgraph`,
        store,
        requests,
        close: () => new Promise(done => server.close(() => done())),
      });
    });
  });
}

export { TripleStore };
