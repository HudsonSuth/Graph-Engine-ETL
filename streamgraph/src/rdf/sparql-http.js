// HTTP client for a SPARQL 1.1 endpoint. Read posts use the protocol's form-encoded `query` parameter.
// AllegroGraph accepts the same parameter for SPARQL Update (POST only). No listener is opened here.
import { assertLoopbackUrl, allowRemoteFromEnv, DEFAULT_SPARQL_ENDPOINT } from './endpoint.js';
import { assertReadOnlySparql, assertSinkUpdate } from './terms.js';

export { DEFAULT_SPARQL_ENDPOINT };

export function scrubSecret(err, secret) {
  if (!err) return err;
  const hidden = secret ? String(secret) : '';
  if (!hidden || !err.message || !String(err.message).includes(hidden)) return err;
  err.message = String(err.message).split(hidden).join('[redacted]');
  return err;
}

/**
 * Connection settings. A password in config is refused. ALLEGROGRAPH_PASSWORD is the only place it is read.
 * The endpoint defaults to loopback and stays there unless ALLEGROGRAPH_ALLOW_REMOTE=1.
 */
export function readSparqlConfig(config = {}, env = process.env, { requirePassword = true } = {}) {
  const block = config.allegrograph && typeof config.allegrograph === 'object' && !Array.isArray(config.allegrograph) ? config.allegrograph : {};
  if ((block.password != null && block.password !== '') || (config.sparql?.password != null && config.sparql.password !== '')) {
    throw Object.assign(new Error('An AllegroGraph password in config is not accepted. Set ALLEGROGRAPH_PASSWORD in the environment.'), { code: 'password_in_config' });
  }
  const url = block.url || block.endpoint || env.ALLEGROGRAPH_URL || env.ALLEGROGRAPH_ENDPOINT || DEFAULT_SPARQL_ENDPOINT;
  assertLoopbackUrl(url, { allowRemote: allowRemoteFromEnv(env) });
  const user = block.user || env.ALLEGROGRAPH_USER || 'admin';
  const password = env.ALLEGROGRAPH_PASSWORD || '';
  if (requirePassword && !password) {
    throw Object.assign(new Error('ALLEGROGRAPH_PASSWORD is not set; graph retrieval did not query AllegroGraph'), { code: 'no_password' });
  }
  return { url: String(url), user: String(user), password, bundled: false, writes: false };
}

function authHeader(user, password) {
  if (!user && !password) return null;
  return 'Basic ' + Buffer.from(`${user}:${password}`, 'utf8').toString('base64');
}

/**
 * POST a SPARQL query or update. Read calls pass `update: false` and are rejected before the socket opens
 * when the text is not a read query. The password is sent only as an Authorization header and is scrubbed
 * from any error. Redirects are refused so a loopback URL cannot bounce to another host.
 */
export async function sparqlPost({ url, user, password, query, update = false, readOnly = !update, fetchImpl, env = process.env } = {}) {
  assertLoopbackUrl(url, { allowRemote: allowRemoteFromEnv(env) });
  let text;
  if (update) text = assertSinkUpdate(query);
  else if (readOnly) text = assertReadOnlySparql(query);
  else text = String(query ?? '');
  const headers = {
    'content-type': 'application/x-www-form-urlencoded',
    accept: update ? 'text/plain, application/sparql-results+json' : 'application/sparql-results+json, application/json',
  };
  const authorization = authHeader(user, password);
  if (authorization) headers.authorization = authorization;
  const body = new URLSearchParams({ query: text }).toString();
  const fetchFn = fetchImpl || fetch;
  let res;
  try {
    res = await fetchFn(url, { method: 'POST', headers, body, redirect: 'error', signal: AbortSignal.timeout(15000) });
  } catch (e) {
    throw scrubSecret(e instanceof Error ? e : new Error(String(e)), password);
  }
  const payload = await res.text();
  if (!res.ok) {
    const snippet = payload.replace(/\s+/g, ' ').slice(0, 180);
    throw scrubSecret(Object.assign(new Error(`SPARQL endpoint returned HTTP ${res.status}${snippet ? `: ${snippet}` : ''}`), { code: 'sparql_http', status: res.status }), password);
  }
  return payload;
}

/** SPARQL results JSON, plus AllegroGraph's `{ names, values }` table. */
export function parseSparqlResults(payload) {
  let json;
  try { json = JSON.parse(payload || 'null'); }
  catch { throw Object.assign(new Error('SPARQL endpoint did not return JSON results'), { code: 'sparql_results' }); }
  if (json?.results?.bindings) {
    return json.results.bindings.map(row => {
      const out = {};
      for (const [key, cell] of Object.entries(row || {})) out[key] = cellValue(cell);
      return out;
    });
  }
  if (Array.isArray(json?.names) && Array.isArray(json?.values)) {
    return json.values.map(row => {
      const out = {};
      json.names.forEach((name, i) => { out[name] = guessValue(row?.[i]); });
      return out;
    });
  }
  if (json?.boolean != null) return [{ boolean: json.boolean === true || json.boolean === 'true' }];
  throw Object.assign(new Error('SPARQL endpoint returned no result table'), { code: 'sparql_results' });
}

function cellValue(cell) {
  if (!cell || typeof cell !== 'object') return cell ?? null;
  if (cell.type === 'uri' || cell.type === 'bnode') return String(cell.value);
  return typedLiteral(cell.value, cell.datatype);
}

function guessValue(value) {
  if (value == null) return null;
  const s = String(value);
  if (/^https?:\/\//.test(s) || s.startsWith('urn:')) return s;
  return s;
}

function typedLiteral(value, datatype) {
  const dt = String(datatype || '');
  if (/integer|double|decimal|float$/i.test(dt)) return Number(value);
  if (dt.endsWith('boolean')) return value === true || value === 'true';
  return value == null ? null : String(value);
}
