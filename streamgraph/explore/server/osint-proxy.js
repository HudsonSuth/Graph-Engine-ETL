// Loopback OSINT proxy. The browser asks by layer id. Upstream URLs live only in this allowlist.
// Redirects stay on that layer's host. Private addresses are rejected unless a test opts in.
// Cache is in memory. A failed refresh keeps the last good result and marks it stale.
import { canSeeMark, compilePolicy } from '../../src/markings.js';
import {
  DISABLED_MESSAGE, MAX_ITEMS, OSINT_LAYERS, TEXT_CAP, brokenOsint, normalizeLayer,
} from '../shared/osint.js';

export const LIMITS = { maxBytes: 5 * 1024 * 1024, maxItems: MAX_ITEMS, timeoutMs: 15000, textCap: TEXT_CAP };
export const OSINT_USER_AGENT = 'StreamGraph/0.1 (loopback map; public-feed reader)';

const UPSTREAM = {
  'osint.usgs-quakes': 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson',
  'osint.eonet': 'https://eonet.gsfc.nasa.gov/api/v3/events?status=open',
  'osint.gdacs': 'https://www.gdacs.org/gdacsapi/api/events/geteventlist/SEARCH',
  'osint.nws-alerts': 'https://api.weather.gov/alerts/active',
  'osint.bbc-world': 'https://feeds.bbci.co.uk/news/world/rss.xml',
  'osint.guardian-world': 'https://www.theguardian.com/world/rss',
  'osint.cisa-kev': 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json',
  'osint.cisa-advisories': 'https://www.cisa.gov/cybersecurity-advisories/all.xml',
  'osint.swpc': 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json',
  'osint.celestrak': 'https://celestrak.org/NORAD/elements/gp.php?GROUP=stations&FORMAT=json',
  // The live SDN publication is larger than the 5 MiB response cap, so a refresh reports too_large.
  'osint.ofac-sdn': 'https://sanctionslistservice.ofac.treas.gov/api/PublicationPreview/exports/SDN.XML',
  'osint.reliefweb': 'https://reliefweb.int/updates/rss.xml',
  'osint.crisiswatch': 'https://www.crisisgroup.org/rss',
};

export function externalLayersEnabled(env = globalThis.process?.env || {}) {
  const value = env.STREAMGRAPH_EXTERNAL_LAYERS;
  if (value === '0' || value === 'off' || value === 'false') return false;
  return true;
}

export function isPrivateHost(hostname) {
  const host = String(hostname || '').toLowerCase().replace(/^\[|\]$/g, '');
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) return true;
  if (host === '::1' || host === '0.0.0.0' || host === '::') return true;
  const parts = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (parts) {
    const a = Number(parts[1]);
    const b = Number(parts[2]);
    if ([a, b, Number(parts[3]), Number(parts[4])].some(n => n > 255)) return true;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (host.startsWith('fc') || host.startsWith('fd') || host.startsWith('fe80') || host.startsWith('::ffff:')) return true;
  return false;
}

export function productionLayers() {
  return OSINT_LAYERS.map(layer => {
    const upstream = UPSTREAM[layer.id];
    const url = new URL(upstream);
    return { ...layer, upstream, hosts: new Set([url.hostname.toLowerCase()]) };
  });
}

export function assertPublicAllowlist(layers) {
  for (const layer of layers) {
    const url = new URL(layer.upstream);
    if (url.protocol !== 'https:') throw new Error(`osint allowlist ${layer.id} must be https`);
    if (url.username || url.password) throw new Error(`osint allowlist ${layer.id} must not carry credentials`);
    if (isPrivateHost(url.hostname)) throw new Error(`osint allowlist ${layer.id} must not use a private host`);
  }
}

function codeError(code) {
  const err = new Error(code);
  err.code = code;
  return err;
}

function acceptFor(layer) {
  if (layer.format === 'rss' || layer.format === 'gdacs' || layer.format === 'ofac') return 'application/rss+xml, application/atom+xml, application/xml, application/json, text/xml;q=0.9, */*;q=0.1';
  return 'application/geo+json, application/json;q=0.9, */*;q=0.1';
}

async function readCapped(res, maxBytes) {
  const declared = Number(res.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) {
    await res.body?.cancel?.();
    throw codeError('too_large');
  }
  if (!res.body?.getReader) {
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > maxBytes) throw codeError('too_large');
    return buf;
  }
  const reader = res.body.getReader();
  const chunks = [];
  let seen = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    seen += value.byteLength;
    if (seen > maxBytes) {
      await reader.cancel();
      throw codeError('too_large');
    }
    chunks.push(Buffer.from(value));
  }
  return Buffer.concat(chunks);
}

function envelope(layer, partial) {
  const items = partial.items || [];
  return {
    layerId: layer?.id || null,
    provider: layer?.provider || null,
    upstream: layer?.upstream || null,
    license: layer?.license || null,
    attribution: layer?.attribution || null,
    marking: partial.marking || layer?.marking || 'PUBLIC',
    trust: 'UNTRUSTED',
    origin: 'external',
    items,
    count: items.length,
    truncated: !!partial.truncated,
    dropped: partial.dropped || 0,
    fetchedAt: partial.fetchedAt || null,
    upstreamTime: partial.upstreamTime || null,
    freshness: partial.freshness,
    stale: partial.freshness === 'stale',
    error: partial.error || null,
    message: partial.message || null,
  };
}

export function createOsintProxy({
  layers = productionLayers(),
  fetchImpl = globalThis.fetch,
  allowPrivate = false,
  enabled = externalLayersEnabled(),
  markings = {},
  clearance = 'PUBLIC',
  maxBytes = LIMITS.maxBytes,
  maxItems = LIMITS.maxItems,
  timeoutMs = LIMITS.timeoutMs,
  now = () => Date.now(),
} = {}) {
  if (!allowPrivate) assertPublicAllowlist(layers);
  const byId = new Map(layers.map(layer => [layer.id, { ...layer, hosts: layer.hosts instanceof Set ? layer.hosts : new Set(layer.hosts || []) }]));
  const cache = new Map();
  const inflight = new Map();
  const policy = compilePolicy({ clearance });
  const broken = brokenOsint();

  function redirectAllowed(layer, url) {
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    const host = url.hostname.toLowerCase();
    if (!layer.hosts.has(host)) return false;
    if (isPrivateHost(host) && !allowPrivate) return false;
    return true;
  }

  async function fetchUpstream(layer) {
    const start = new URL(layer.upstream);
    if (isPrivateHost(start.hostname) && !allowPrivate) throw codeError('blocked_redirect');
    let current = layer.upstream;
    for (let hop = 0; hop < 3; hop++) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      try {
        const res = await fetchImpl(current, {
          method: 'GET',
          redirect: 'manual',
          signal: ctrl.signal,
          headers: { 'User-Agent': OSINT_USER_AGENT, Accept: acceptFor(layer) },
        });
        if (res.status >= 300 && res.status < 400) {
          const next = res.headers.get('location') ? new URL(res.headers.get('location'), current) : null;
          await res.body?.cancel?.();
          if (!next || !redirectAllowed(layer, next)) throw codeError('blocked_redirect');
          current = next.toString();
          continue;
        }
        if (!res.ok) throw codeError(`upstream_${res.status}`);
        const buf = await readCapped(res, maxBytes);
        return buf.toString('utf8');
      } catch (err) {
        if (typeof err.code === 'string') throw err;
        if (err.name === 'AbortError' || err.name === 'TimeoutError' || err.code === 20) throw codeError('timeout');
        throw codeError('upstream_error');
      } finally {
        clearTimeout(timer);
      }
    }
    throw codeError('blocked_redirect');
  }

  async function refresh(layer, cached) {
    const at = now();
    try {
      const text = await fetchUpstream(layer);
      const parsed = normalizeLayer(layer, text, { maxItems });
      const stored = {
        items: parsed.items,
        truncated: parsed.truncated,
        dropped: parsed.dropped,
        fetchedAt: new Date(at).toISOString(),
        upstreamTime: parsed.upstreamTime,
        marking: markings[layer.id] || layer.marking || 'PUBLIC',
      };
      cache.set(layer.id, stored);
      return { status: 200, body: envelope(layer, { ...stored, freshness: 'fresh' }) };
    } catch (err) {
      const reason = err.code || 'upstream_error';
      if (cached) return { status: 200, body: envelope(layer, { ...cached, freshness: 'stale', error: reason }) };
      return { status: 200, body: envelope(layer, { items: [], freshness: 'error', error: reason, fetchedAt: null }) };
    }
  }

  async function get(layerId, { clientUrl = null, force = false } = {}) {
    if (clientUrl && !broken) {
      return { status: 400, body: { error: 'url_rejected', trust: 'UNTRUSTED', origin: 'external', items: [], count: 0 } };
    }
    if (!enabled) {
      return { status: 200, body: { freshness: 'disabled', error: 'disabled', message: DISABLED_MESSAGE, trust: 'UNTRUSTED', origin: 'external', items: [], count: 0 } };
    }
    let layer = byId.get(layerId);
    if (broken && clientUrl) {
      let host = '';
      try { host = new URL(clientUrl).hostname.toLowerCase(); } catch { host = ''; }
      layer = { ...(layer || OSINT_LAYERS[0]), id: layerId, upstream: clientUrl, hosts: new Set(host ? [host] : []), format: layer?.format || 'geojson' };
    }
    if (!layer) return { status: 404, body: { error: 'unknown_layer', trust: 'UNTRUSTED', origin: 'external', items: [], count: 0 } };
    const marking = markings[layer.id] || layer.marking || 'PUBLIC';
    if (!canSeeMark(marking, policy)) {
      return { status: 403, body: envelope(layer, { items: [], freshness: 'off', error: 'marked', marking, fetchedAt: null }) };
    }
    const cached = cache.get(layer.id);
    const at = now();
    if (cached && !force && at - Date.parse(cached.fetchedAt) < layer.refreshMs) {
      return { status: 200, body: envelope(layer, { ...cached, freshness: 'fresh' }) };
    }
    const key = `${layer.id}|${layer.upstream}`;
    if (inflight.has(key)) return inflight.get(key);
    const job = refresh(layer, cached).finally(() => inflight.delete(key));
    inflight.set(key, job);
    return job;
  }

  function status() {
    return {
      enabled,
      message: enabled ? null : DISABLED_MESSAGE,
      trust: 'UNTRUSTED',
      origin: 'external',
      layers: OSINT_LAYERS.map(layer => ({ id: layer.id, label: layer.label, geometry: layer.geometry, refreshMs: layer.refreshMs, marking: markings[layer.id] || layer.marking || 'PUBLIC', defaultOn: false })),
    };
  }

  return { get, status, cache };
}

export async function handleOsintRequest(pathname, searchParams, proxy) {
  const clientUrl = searchParams.get('url') || searchParams.get('upstream');
  if (clientUrl && !brokenOsint()) {
    return { status: 400, body: { error: 'url_rejected', trust: 'UNTRUSTED', origin: 'external', items: [], count: 0 } };
  }
  if (pathname === '/api/explore/osint') return { status: 200, body: proxy.status() };
  const match = pathname.match(/^\/api\/explore\/osint\/([a-z0-9.-]+)$/);
  if (!match || match[1].includes('..')) return { status: 404, body: { error: 'unknown_layer', trust: 'UNTRUSTED', origin: 'external', items: [] } };
  return proxy.get(match[1], { clientUrl: clientUrl || null });
}
