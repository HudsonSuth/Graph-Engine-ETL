// Spatial join helpers for the ETL `spatial_join` step: one point against a GeoJSON polygon layer.
// Pure geometry, no dependencies. Rings are unwrapped around the dateline before the ray cast, so a polygon whose
// vertices jump from 179 to -179 keeps working. Holes are subtracted per polygon; Polygon, MultiPolygon and
// GeometryCollection are accepted. The layer is loaded once per run by loadLayer() and cached in the run state.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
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

/**
 * Load and parse the layer once per step per run. `cfg.layer` is inline GeoJSON, `cfg.path` is read relative to the
 * flow's baseDir, `cfg.url` is fetched. The promise is cached in rt.state, so a streaming run parses the layer once;
 * a failed load is not cached, so a retry can succeed.
 */
export async function loadLayer(cfg, rt) {
  const key = `geo-layer:${rt?.stepId ?? 'default'}`;
  const cache = rt?.state;
  if (cache?.has(key)) return cache.get(key);
  const p = (async () => {
    let src;
    if (cfg.layer != null) src = cfg.layer;
    else if (cfg.path != null) src = await readFile(resolve(rt?.flow?.baseDir || '.', cfg.path), 'utf8');
    else if (cfg.url != null) {
      const res = await fetch(cfg.url, { signal: AbortSignal.timeout(Math.max(1000, Number(cfg.timeoutMs) || 30000)) });
      if (!res.ok) throw new Error(`spatial_join layer ${cfg.url}: HTTP ${res.status}`);
      src = await res.text();
    } else throw new Error('spatial_join needs config.layer, config.path or config.url');
    return parseLayer(src);
  })();
  if (!cache) return p;
  const guarded = p.catch(e => { cache.delete(key); throw e; });
  cache.set(key, guarded);
  return guarded;
}
