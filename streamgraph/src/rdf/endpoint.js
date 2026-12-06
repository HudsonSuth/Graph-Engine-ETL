// AllegroGraph is an optional external SPARQL sidecar. It is not bundled, vendored, or started.
// The endpoint is a client URL. Nothing in this module listens. Credentials never belong in the URL.

export const DEFAULT_SPARQL_ENDPOINT = 'http://127.0.0.1:10035/repositories/streamgraph';

const LOOPBACK = new Set(['127.0.0.1', 'localhost']);

/**
 * Accept only http(s) URLs whose host is 127.0.0.1 or localhost, unless `allowRemote` is set.
 * Userinfo is refused either way: a password in the URL would be logged by proxies and error text.
 */
export function assertLoopbackUrl(raw, { allowRemote = false } = {}) {
  let url;
  try { url = new URL(String(raw || '')); }
  catch { throw Object.assign(new Error('SPARQL endpoint URL is not a URL'), { code: 'bad_endpoint' }); }
  if (url.username || url.password) {
    throw Object.assign(new Error('SPARQL endpoint URL must not contain a username or password. Set ALLEGROGRAPH_PASSWORD in the environment.'), { code: 'password_in_url' });
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw Object.assign(new Error('SPARQL endpoint URL must be http or https'), { code: 'bad_endpoint' });
  }
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!allowRemote && !LOOPBACK.has(host)) {
    throw Object.assign(new Error('SPARQL endpoint must be 127.0.0.1 or localhost unless ALLEGROGRAPH_ALLOW_REMOTE=1'), { code: 'remote_endpoint' });
  }
  return url;
}

export function allowRemoteFromEnv(env = process.env) {
  const v = env?.ALLEGROGRAPH_ALLOW_REMOTE;
  return v === '1' || v === 'true';
}
