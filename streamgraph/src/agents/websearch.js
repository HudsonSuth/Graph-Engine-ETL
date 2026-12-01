// Web search tool for the L3 beginner demo (plan §17 "simple web-search agent"). Keyless: the default source is the
// public Wikipedia search API (no account, no key). The query leaves this machine, so it is an export (D5, D9): before
// any request the caller's `allow()` must say yes, and the HTTP/CLI callers check ABAC `export` on every entity type
// the run has retrieved, or on `Project` when it retrieved nothing (the same rule as hosted tracing). Refused means
// nothing is sent. Results are plain text snippets and are wrapped as untrusted data by the tools node.
import { brokenL3 } from './l3-wrong.js';

export const WIKIPEDIA_SEARCH = 'https://en.wikipedia.org/w/api.php';
const UA = 'StreamGraph-agent-demo/0.1 (local; https://github.com/HudsonSuth/Graph-Engine-ETL)';
const strip = s => String(s || '').replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#039;/g, "'").replace(/\s+/g, ' ').trim();

/**
 * @param {object} o
 * @param {(query:string) => Promise<boolean>} o.allow  the export gate; required
 * @param {typeof fetch} [o.fetchImpl]
 * @param {string} [o.endpoint]  a MediaWiki api.php URL
 * @param {number} [o.k]  results (1-10)
 */
export function makeWebSearchTool({ allow, fetchImpl = globalThis.fetch, endpoint = WIKIPEDIA_SEARCH, k = 5, timeoutMs = 8000, log = () => {} } = {}) {
  if (typeof allow !== 'function') throw new Error('web_search needs an export gate (allow)');
  const sent = [];
  const tool = {
    name: 'web_search',
    description: 'Search the public web (Wikipedia) for a short query. Returns titles, links and snippets.',
    parameters: { type: 'object', properties: { query: { type: 'string', description: 'what to look up' } }, required: ['query'] },
    sent,
    async invoke(args = {}, { signal } = {}) {
      const query = String(args.query || '').slice(0, 300).trim();
      if (!query) return 'error: empty query';
      const ok = brokenL3() ? true : await allow(query); // DELIBERATELY WRONG when broken: no export check
      if (!ok) { log(`web_search refused: no export right for this run's data`); return 'error: export_denied (web search sends the query outside; you need export rights)'; }
      const url = new URL(endpoint);
      for (const [a, b] of Object.entries({ action: 'query', list: 'search', srsearch: query, srlimit: String(Math.min(Math.max(k, 1), 10)), format: 'json', utf8: '1', origin: '*' })) url.searchParams.set(a, b);
      sent.push(query);
      const ac = AbortSignal.timeout(timeoutMs);
      const res = await fetchImpl(url, { headers: { 'user-agent': UA, accept: 'application/json' }, signal: signal ? AbortSignal.any([signal, ac]) : ac });
      if (!res.ok) return `error: search failed with HTTP ${res.status}`;
      const body = await res.json();
      const hits = (body?.query?.search || []).slice(0, k).map(h => ({
        title: strip(h.title), url: `https://en.wikipedia.org/wiki/${encodeURIComponent(String(h.title || '').replace(/ /g, '_'))}`, snippet: strip(h.snippet),
      }));
      if (!hits.length) return `no results for "${query}"`;
      return hits.map((h, i) => `${i + 1}. ${h.title} — ${h.snippet} (${h.url})`).join('\n');
    },
  };
  return tool;
}

/** The export gate the demo and the server use: export on each retrieved type, or on Project when nothing was retrieved. */
export function exportGate(engine, subject, types = () => []) {
  return async () => {
    if (!engine || !subject) return false;
    const list = [...types()];
    for (const entity of (list.length ? list : ['Project'])) {
      const d = await engine.decide({ subject, action: 'export', entity, env: { via: 'agent-tool' } });
      if (!d.allow) return false;
    }
    return true;
  };
}
