// Spatial join helpers for the ETL `spatial_join` step: one point against a GeoJSON polygon layer.
// Pure geometry, no dependencies. Rings are unwrapped around the dateline before the ray cast, so a polygon whose
// vertices jump from 179 to -179 keeps working. Holes are subtracted per polygon; Polygon, MultiPolygon and
// GeometryCollection are accepted. The layer is loaded once per run by loadLayer() and cached in the run state.
import { readFile } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { lookup } from 'node:dns/promises';
import { BlockList, isIP } from 'node:net';
import { GEO_WRONG } from './provenance.js';

const num = v => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN);

/** One ring -> { pts: [[lon, lat], ...] unwrapped around the dateline, w/e/s/n bbox } */
function ringOf(coords, where) {
  if (!Array.isArray(coords) || coords.length < 3) throw new Error(`${where}: a ring needs at least 3 positions`);
  const pts = []; let prev = null;
  for (const p of coords) {
    const lon = num(p?.[0]), lat = num(p?.[1]);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error(`${where}: a position is not [lon, lat] numbers`);
    let x = lon;
    if (prev !== null) { while (x - prev > 180) x -= 360; while (x - prev < -180) x += 360; }
    pts.push([x, lat]); prev = x;
  }
  let w = Infinity, e = -Infinity, s = Infinity, n = -Infinity;
  for (const [x, y] of pts) { if (x < w) w = x; if (x > e) e = x; if (y < s) s = y; if (y > n) n = y; }
  return { pts, w, e, s, n };
}

/** longitude test against an unwrapped ring box (moves lon by whole turns until it is near the box) */
function inBox(r, lat, lon) {
  if (lat < r.s || lat > r.n) return false;
  if (r.e - r.w >= 360) return true;
  let x = lon;
  while (x < r.w) x += 360;
  while (x > r.e) x -= 360;
  return x >= r.w && x <= r.e;
}

/** even-odd ray cast in the ring's unwrapped frame; lat is unchanged by unwrapping */
function inRing(r, lat, lon) {
  if (!inBox(r, lat, lon)) return false;
  let x = lon;
  if (r.e - r.w < 360) { while (x < r.w) x += 360; while (x > r.e) x -= 360; }
  let inside = false; const p = r.pts;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i], [xj, yj] = p[j];
    if ((yi > lat) !== (yj > lat)) { const t = (lat - yi) / (yj - yi); if (x < xi + t * (xj - xi)) inside = !inside; }
  }
  return inside;
}

/** a polygon is its outer ring minus every hole ring */
function polyContains(poly, lat, lon) {
  const rings = poly.rings;
  if (!inRing(rings[0], lat, lon)) return false;
  for (let i = 1; i < rings.length; i++) if (inRing(rings[i], lat, lon)) return false;
  return true;
}

function polygonsOf(g) {
  if (!g || typeof g !== 'object') return [];
  if (g.type === 'Polygon') return [g.coordinates];
  if (g.type === 'MultiPolygon') return g.coordinates;
  if (g.type === 'GeometryCollection') return (g.geometries || []).flatMap(polygonsOf);
  return [];
}

/**
 * GeoJSON (object or JSON text) -> [{ props, polys: [{ rings, box }] }], one entry per Polygon/MultiPolygon feature.
 * Non-areal geometries are skipped; a layer with no polygon at all is an error (a misconfigured join is not "no match").
 */
export function parseLayer(src) {
  let g = src;
  if (typeof src === 'string') { try { g = JSON.parse(src); } catch (e) { throw new Error(`spatial_join layer is not valid JSON: ${e.message}`); } }
  const feats = g?.type === 'FeatureCollection' ? g.features
    : g?.type === 'Feature' ? [g]
      : g?.type ? [{ type: 'Feature', properties: {}, geometry: g }] : null;
  if (!Array.isArray(feats)) throw new Error('spatial_join layer is not a GeoJSON FeatureCollection, Feature or Geometry');
  const out = [];
  feats.forEach((f, i) => {
    if (!f || f.type !== 'Feature') throw new Error(`spatial_join layer feature ${i}: not a GeoJSON Feature`);
    const polys = polygonsOf(f.geometry).map((rings, j) => {
      const where = `spatial_join layer feature ${i} polygon ${j}`;
      if (!Array.isArray(rings) || !rings.length) throw new Error(`${where}: no rings`);
      const prep = rings.map(r => ringOf(r, where));
      return { rings: prep, box: prep[0] };
    });
    if (polys.length) out.push({ props: f.properties || {}, polys });
  });
  if (!out.length) throw new Error('spatial_join layer has no Polygon or MultiPolygon features');
  return out;
}

/** first feature containing the point, or null. Overlapping features resolve by layer order. */
export function featureAt(layer, lat, lon) {
  for (const f of layer) {
    if (GEO_WRONG()) { if (f.polys[0] && inBox(f.polys[0].box, lat, lon)) return f; continue; } // wrong: bbox only
    for (const p of f.polys) if (polyContains(p, lat, lon)) return f;
  }
  return null;
}

const getPath = (o, p) => String(p).split('.').reduce((v, k) => (v == null ? undefined : v[k]), o);

/** output field -> dotted path into the matched feature's properties; missing values are omitted */
export function pickProps(f, spec) {
  const out = {};
  for (const [k, path] of Object.entries(spec || {})) { const v = getPath(f.props, path); if (v !== undefined) out[k] = v; }
  return out;
}

// Fetch limits for config.url. http, https and data only. Hosts that are loopback, private (RFC 1918), link-local
// (including 169.254.169.254), unique-local IPv6 or unspecified are refused unless the step sets allowPrivate.
// allowPrivate covers the configured URL and a redirect that stays on that same host and port. A redirect to any
// other blocked address is refused. The body is capped (default 50 MB, config.maxBytes). config.path must stay
// inside the flow directory unless allowOutside is set. The check is lexical (no realpath): a symlink inside the
// directory can still point outside.
export const LAYER_MAX_BYTES = 50 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const ALLOWED_SCHEMES = new Set(['http:', 'https:', 'data:']);

const addressLists = [
  ['unspecified', list => { list.addSubnet('0.0.0.0', 8, 'ipv4'); list.addSubnet('::', 128, 'ipv6'); }],
  ['loopback', list => { list.addSubnet('127.0.0.0', 8, 'ipv4'); list.addAddress('::1', 'ipv6'); }],
  ['link-local', list => { list.addSubnet('169.254.0.0', 16, 'ipv4'); list.addSubnet('fe80::', 10, 'ipv6'); }],
  ['private', list => { list.addSubnet('10.0.0.0', 8, 'ipv4'); list.addSubnet('172.16.0.0', 12, 'ipv4'); list.addSubnet('192.168.0.0', 16, 'ipv4'); }],
  ['unique-local', list => { list.addSubnet('fc00::', 7, 'ipv6'); }],
].map(([name, fill]) => { const list = new BlockList(); fill(list); return [name, list]; });

/** 'loopback' | 'private' | 'link-local' | 'unique-local' | 'unspecified', or null when the address is routable. */
export function addressKind(ip) {
  const bare = String(ip).replace(/^\[|\]$/g, '');
  const v = isIP(bare);
  if (!v) return null;
  const type = v === 4 ? 'ipv4' : 'ipv6';
  for (const [name, list] of addressLists) if (list.check(bare, type)) return name;
  return null;
}

const bareHost = url => url.hostname.replace(/^\[|\]$/g, '');
function isLocalhostName(host) {
  const h = String(host).toLowerCase().replace(/\.$/, '');
  return h === 'localhost' || h.endsWith('.localhost');
}
function shown(url) {
  const u = new URL(url.href);
  if (u.protocol === 'data:') return u.href.length > 64 ? `${u.href.slice(0, 48)}…` : u.href;
  u.username = ''; u.password = '';
  return u.href;
}
function blockedMessage(url, kind, { redirect, via }) {
  const why = via ? `${via}, ${kind}` : `${kind} address`;
  if (redirect) return `spatial_join refused redirect to ${shown(url)} (${why}). allowPrivate covers the configured URL and a redirect that stays on that same host and port, not a different blocked host.`;
  return `spatial_join URL ${shown(url)} is blocked (${why}). Set allowPrivate: true to fetch it anyway.`;
}
function schemeAndHostProblem(url, { permit, redirect }) {
  if (!ALLOWED_SCHEMES.has(url.protocol)) return `spatial_join URL scheme "${url.protocol.replace(/:$/, '')}" is not allowed (use http, https or data)`;
  if (url.protocol === 'data:') return null;
  const host = bareHost(url);
  if (!host) return 'spatial_join URL has no host';
  if (isLocalhostName(host) && !permit) return blockedMessage(url, 'loopback', { redirect, via: 'localhost' });
  const kind = addressKind(host);
  if (kind && !permit) return blockedMessage(url, kind, { redirect });
  return null;
}

/**
 * Problems with config.url that can be seen without DNS: scheme, an IP literal, or a localhost name.
 * A normal hostname returns null; loadLayer resolves it and applies the same block list.
 * `allowPrivate: true` permits a blocked address on this URL. It does not permit a redirect to a different one.
 */
export function layerUrlStaticProblem(raw, { allowPrivate = false } = {}) {
  if (typeof raw !== 'string' || !raw) return 'spatial_join config.url must be a URL string';
  let url;
  try { url = new URL(raw); } catch { return 'spatial_join config.url is not an absolute URL'; }
  return schemeAndHostProblem(url, { permit: allowPrivate === true, redirect: false });
}

function byteLimit(cfg) {
  if (cfg.maxBytes == null) return LAYER_MAX_BYTES;
  if (typeof cfg.maxBytes !== 'number' || !Number.isFinite(cfg.maxBytes) || cfg.maxBytes <= 0) throw new Error('spatial_join config.maxBytes must be a positive number of bytes');
  return cfg.maxBytes;
}
function timeLimit(cfg) {
  if (cfg.timeoutMs == null) return 30000;
  if (typeof cfg.timeoutMs !== 'number' || !Number.isFinite(cfg.timeoutMs) || cfg.timeoutMs <= 0) throw new Error('spatial_join config.timeoutMs must be a positive number of milliseconds');
  return Math.max(1000, cfg.timeoutMs); // the previous floor: a sub-second timeoutMs is raised to 1s
}

/** Absolute path to read. Rejects `..` escapes and paths outside baseDir unless allowOutside is true. */
export function layerFilePath(requestPath, { baseDir, allowOutside = false } = {}) {
  if (typeof requestPath !== 'string' || requestPath === '') throw new Error('spatial_join config.path must be a file path');
  if (requestPath.includes('\0')) throw new Error('spatial_join config.path contains a null byte');
  const base = resolve(baseDir || '.');
  const abs = resolve(base, requestPath);
  if (allowOutside !== true) {
    const rel = relative(base, abs);
    if (rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel)) {
      throw new Error(`spatial_join config.path ${JSON.stringify(requestPath)} is outside the flow directory. Set allowOutside: true to read it anyway.`);
    }
  }
  return abs;
}
export function layerPathProblem(requestPath, opts) {
  try { layerFilePath(requestPath, opts); return null; } catch (e) { return e.message; }
}

async function assertUrlSafe(raw, { allowPrivate, redirect, trustedOrigin }) {
  if (typeof raw !== 'string' || !raw) throw new Error('spatial_join config.url must be a URL string');
  let url;
  try { url = new URL(raw); } catch { throw new Error('spatial_join config.url is not an absolute URL'); }
  // A redirect may stay on the host:port already fetched (scheme can change, so an http server can bounce to https
  // on the same port). allowPrivate does not extend to any other blocked host.
  const permit = url.protocol === 'data:' ? true
    : !redirect ? allowPrivate === true
      : trustedOrigin != null && url.host === trustedOrigin;
  const problem = schemeAndHostProblem(url, { permit, redirect });
  if (problem) throw new Error(problem);
  if (url.protocol === 'data:') return;
  const host = bareHost(url);
  if (isIP(host) || isLocalhostName(host)) return;
  let addrs;
  try { addrs = await lookup(host, { all: true, verbatim: true }); }
  catch (e) { throw new Error(`spatial_join URL host "${host}" could not be resolved (${e.code || e.message})`); }
  if (!addrs?.length) throw new Error(`spatial_join URL host "${host}" did not resolve to an address`);
  if (permit) return;
  for (const a of addrs) {
    const kind = addressKind(a.address);
    if (kind) throw new Error(blockedMessage(url, kind, { redirect, via: `${host} resolves to ${a.address}` }));
  }
}

async function readCapped(res, maxBytes) {
  const declared = res.headers.get('content-length');
  if (declared != null && declared !== '' && Number(declared) > maxBytes) {
    await res.body?.cancel?.().catch(() => {});
    throw new Error(`spatial_join layer is ${declared} bytes, over the ${maxBytes} byte limit (config.maxBytes, default ${LAYER_MAX_BYTES})`);
  }
  const reader = res.body?.getReader?.();
  if (!reader) {
    const text = await res.text();
    if (Buffer.byteLength(text) > maxBytes) throw new Error(`spatial_join layer exceeded ${maxBytes} bytes (config.maxBytes, default ${LAYER_MAX_BYTES})`);
    return text;
  }
  const chunks = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) throw new Error(`spatial_join layer exceeded ${maxBytes} bytes (config.maxBytes, default ${LAYER_MAX_BYTES})`);
      chunks.push(Buffer.from(value));
    }
  } catch (e) {
    await reader.cancel().catch(() => {});
    throw e;
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function fetchLayer(cfg) {
  const allowPrivate = cfg.allowPrivate === true;
  const maxBytes = byteLimit(cfg);
  const timeoutMs = timeLimit(cfg);
  const signal = AbortSignal.timeout(timeoutMs);
  let current = cfg.url;
  let trustedOrigin = null;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertUrlSafe(current, { allowPrivate, redirect: hop > 0, trustedOrigin });
    let res;
    try { res = await fetch(current, { redirect: 'manual', signal }); }
    catch (e) {
      if (e?.name === 'TimeoutError' || e?.name === 'AbortError') throw new Error(`spatial_join layer timed out after ${timeoutMs}ms`);
      throw new Error(`spatial_join layer ${shown(new URL(current))} failed: ${e.message}`);
    }
    const url = new URL(current);
    if (url.protocol === 'http:' || url.protocol === 'https:') trustedOrigin = url.host;
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      await res.body?.cancel?.().catch(() => {});
      if (hop === MAX_REDIRECTS) throw new Error(`spatial_join URL followed more than ${MAX_REDIRECTS} redirects`);
      if (!loc) throw new Error(`spatial_join URL ${shown(url)} redirected (${res.status}) without a Location header`);
      current = new URL(loc, current).href;
      continue;
    }
    if (!res.ok) {
      await res.body?.cancel?.().catch(() => {});
      throw new Error(`spatial_join layer ${shown(url)}: HTTP ${res.status}`);
    }
    return readCapped(res, maxBytes);
  }
  throw new Error(`spatial_join URL followed more than ${MAX_REDIRECTS} redirects`);
}

/**
 * Load and parse the layer once per step per run. `cfg.layer` is inline GeoJSON, `cfg.path` is read inside the
 * flow's baseDir (allowOutside to opt out), `cfg.url` is fetched under the limits above. The promise is cached in
 * rt.state, so a streaming run parses the layer once; a failed load is not cached, so a retry can succeed.
 * DNS is checked before the request. The connection then uses the hostname, so a resolver that changes its answer
 * in that gap is not pinned.
 */
export async function loadLayer(cfg, rt) {
  const key = `geo-layer:${rt?.stepId ?? 'default'}`;
  const cache = rt?.state;
  if (cache?.has(key)) return cache.get(key);
  const p = (async () => {
    let src;
    if (cfg.layer != null) src = cfg.layer;
    else if (cfg.path != null) src = await readFile(layerFilePath(cfg.path, { baseDir: rt?.flow?.baseDir, allowOutside: cfg.allowOutside === true }), 'utf8');
    else if (cfg.url != null) src = await fetchLayer(cfg);
    else throw new Error('spatial_join needs config.layer, config.path or config.url');
    return parseLayer(src);
  })();
  if (!cache) return p;
  const guarded = p.catch(e => { cache.delete(key); throw e; });
  cache.set(key, guarded);
  return guarded;
}
