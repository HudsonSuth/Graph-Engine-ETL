// In-memory OpenSearch for the L4 vector tests: index create/delete, _mapping (with _meta), _cat/plugins, _bulk,
// k-NN search with a `terms acl.label` filter, the exact-search fallback, and single-doc delete. No network.
import { cosine } from '../../src/search/knn.js';

const matches = (filter, src) => {
  if (!filter) return true;
  const t = filter.terms?.['acl.label'];
  return t ? t.includes(src?.acl?.label) : true;
};

export function knnMock({ plugin = true } = {}) {
  const indexes = new Map(), calls = [];
  const fetchImpl = async (url, init = {}) => {
    const u = new URL(String(url)), method = init.method || 'GET';
    const parts = u.pathname.split('/').filter(Boolean), name = parts[0];
    const ndjson = init.headers?.['content-type'] === 'application/x-ndjson';
    const payload = init.body ? (ndjson ? init.body : JSON.parse(init.body)) : null;
    calls.push({ method, path: u.pathname, payload });
    const reply = (status, body) => ({ ok: status >= 200 && status < 300, status, async text() { return body == null ? '' : JSON.stringify(body); } });
    if (method === 'GET' && name === '_cat' && parts[1] === 'plugins') return reply(200, plugin ? [{ name: 'node-1', component: 'opensearch-knn', version: '2.19.0' }] : [{ name: 'node-1', component: 'opensearch-security', version: '2.19.0' }]);
    if (method === 'HEAD') return reply(indexes.has(name) ? 200 : 404, null);
    if (method === 'GET' && parts[1] === '_mapping') { const i = indexes.get(name); return i ? reply(200, { [name]: { mappings: i.mapping.mappings || {} } }) : reply(404, { error: { type: 'index_not_found_exception' } }); }
    if (method === 'DELETE' && parts.length === 1) { const had = indexes.delete(name); return reply(had ? 200 : 404, { acknowledged: had }); }
    if (method === 'PUT' && parts.length === 1) {
      if (!plugin && payload?.settings?.index?.knn) return reply(400, { error: { type: 'illegal_argument_exception', reason: 'unknown setting [index.knn]' } });
      indexes.set(name, { docs: new Map(), mapping: payload });
      return reply(200, { acknowledged: true });
    }
    if (method === 'POST' && name === '_bulk') {
      const lines = String(payload).trim().split('\n').map(l => JSON.parse(l)), items = [];
      for (let i = 0; i < lines.length; i += 2) {
        const op = Object.keys(lines[i])[0], meta = lines[i][op], idx = indexes.get(meta._index);
        if (!idx) { items.push({ [op]: { _id: meta._id, status: 404, error: { type: 'index_not_found' } } }); continue; }
        if (op === 'delete') { idx.docs.delete(meta._id); i -= 1; } else idx.docs.set(meta._id, lines[i + 1]);
        items.push({ [op]: { _id: meta._id, status: 200 } });
      }
      return reply(200, { errors: false, items });
    }
    if (method === 'POST' && parts[1] === '_delete_by_query') return reply(200, { deleted: 0 });
    if (method === 'POST' && parts[1] === '_search') {
      const idx = indexes.get(name);
      if (!idx) return reply(404, { error: { type: 'index_not_found_exception' } });
      const docs = [...idx.docs.entries()].map(([id, _source]) => ({ _id: id, _source }));
      if (payload?.query?.knn) {
        if (!idx.mapping?.settings?.index?.knn) return reply(400, { error: { type: 'parsing_exception', reason: 'unknown query [knn]' } });
        const q = payload.query.knn.embedding;
        const hits = docs.filter(d => matches(q.filter, d._source)).map(h => ({ ...h, _score: cosine(q.vector, h._source.embedding || []) })).sort((a, b) => b._score - a._score).slice(0, q.k || docs.length);
        return reply(200, { hits: { hits } });
      }
      const f = payload?.query?.bool?.filter?.[0] || null;
      return reply(200, { hits: { hits: docs.filter(d => matches(f, d._source)).map(h => ({ ...h, _score: 1 })) } });
    }
    if (method === 'DELETE' && parts[1] === '_doc') { indexes.get(name)?.docs.delete(decodeURIComponent(parts[2] || '')); return reply(200, { result: 'deleted' }); }
    return reply(200, {});
  };
  return { fetchImpl, indexes, calls };
}
