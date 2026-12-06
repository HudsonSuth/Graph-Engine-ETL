# Geo tiling plan (after spatial join)

Status: **plan only, not built.** The map and the ETL now do hex binning, rollups, source provenance and a spatial
join. Tiling is the next geospatial step, but only when a trigger below is met; until then the existing GeoJSON path is
cheaper and simpler.

## What exists today

- **Basemap.** MapLibre GL JS with three modes: an online style (`styleUrl`), an offline Natural Earth GeoJSON style
  (public domain, bundled), or a raster XYZ template (`tileUrl`). The raster path is already tile-based, for basemaps
  only. See `explore/client/map.js` (`styleFor`, `rasterStyle`, `offlineStyle`).
- **Graph overlay.** Nodes, links and grids are MapLibre GeoJSON sources (`sg-nodes`, `sg-links`, `sg-grid`), rebuilt
  from the current view. Links are great-circle arcs. No vector tiles.
- **Clustering.** MapLibre's built-in supercluster (`sg-cl`) collapses nearby points at low zoom; clusters split on
  click. This is client-side and already handles dense point sets.
- **Grids.** H3 and MGRS aggregation happens in the browser (`explore/shared/geo.js` `aggregate`, `gridGeoJSON`) at one
  resolution chosen by the slider (`GRID_RES.h3.default = 3`).
- **Read path.** `nodesInBbox` and `gridCounts` scan the visible items per request, with `limit` (default 500) and a
  `truncated` flag.

## Why tiling is not next by default

Tiling pays off for **large, static, repeatedly-read** layers. The graph overlay is live, access-filtered per caller,
and bounded by the neighborhood/bbox API. H3 aggregation already compresses a large point set into a few thousand cells
without a tile pipeline. Adding MVT/PMTiles now would add a build step, a cache invalidation problem and a second code
path for data that changes.

A tile pipeline becomes the right answer when one of these is true:

1. A **static reference layer** (parcels, buildings, full street network, national boundaries at high detail) has more
   than ~100k features and the browser must draw most of it.
2. The basemap must be **vector** (labels, zoom-dependent styling) rather than the current raster or offline GeoJSON.
3. `nodesInBbox`/`gridCounts` commonly hit the `limit` and the user needs the missing features at low zoom, not just a
   `truncated: true` flag.
4. The same multi-million-row H3 aggregate is recomputed on every view change and the recompute shows up in frame time.

None of these is measured yet. The first task is to measure, not to tile.

## Options

| Option | Use when | Cost | Notes |
|---|---|---|---|
| Keep GeoJSON (current) | overlay is live, filtered, < ~100k drawn features | none | already works; clustering and H3 hide density |
| H3 zoom hierarchy | the same aggregate must render at several zooms | low | `cellToParent`/`cellToChildren`, no new dependency; one ETL aggregate, parent cells at low zoom |
| Precomputed PMTiles / MVT for a static layer | trigger 1 or 2, layer changes rarely | medium | build once offline, serve as a single file or object-store range reads; needs a permissive-licence reader |
| Server-generated MVT from live data | trigger 2–4, layer changes often | high | tile endpoint, cache keys, access control per tile; only after the static path is proven |

Preferred order: H3 hierarchy first (cheap, uses an existing dependency and keeps ETL/map cell equality), then PMTiles
for a named static layer, then a live tile endpoint only if PMTiles cannot keep up.

## Phases

### Phase 0 — measure (before any tiling code)

- Add a metric to the map status line: rendered feature count, `truncated` from the bbox/grid response, and grid
  recompute time (the map module already keeps `metrics.gridMs`).
- Record one run at world, country and city zoom against the largest dataset the demo uses.
- Write the numbers in this file. If no trigger fires, stop here.

### Phase 1 — H3 zoom hierarchy

- ETL keeps producing one cell per record at the finest resolution the dataset needs.
- The map renders parent cells at low zoom using `cellToParent` (already available through `h3-js`); no second ETL job.
- Parent counts must sum child counts; add a unit test next to `explore/test/geo.test.js` and a map assertion that the
  same cell string is produced by ETL and by the map.
- Acceptance: world view draws ≤ ~2k cells from a 1M-point aggregate, and zooming in shows the same totals, not a
  re-scan.

### Phase 2 — static layer as PMTiles

- Pick one layer by name (e.g. admin boundaries or parcels), not "all data".
- Build tiles offline from a pinned source file; keep the source file and the build command in the repo or a documented
  script, so the layer is reproducible.
- Serve one `.pmtiles` file (range requests) or a directory of tiles; add it as a MapLibre vector source, above the
  basemap and below graph layers.
- Verify a permissive licence for the tile reader and the source data before adding either.
- Acceptance: the layer renders at every zoom with labels/styling driven by tile properties, and removing the file
  falls back to the current GeoJSON behaviour with a visible warning.

### Phase 3 — live tiles (only if needed)

- A tile endpoint would have to apply the same source policy and access rules as `nodesInBbox` before writing a tile;
  a tile cache must be keyed by principal/actAs, not just z/x/y.
- This is the phase most likely to leak hidden data if done casually. Do not start it without a written access matrix
  and a test that a lower-clearance caller cannot see a hidden feature in a tile.

## Non-goals

- No change to the ETL cell strings: `spatial_bin` must keep producing the same H3 ids the map draws.
- No third-party code or assets from the "Civilization map" demo; only ideas and public data.
- No tile build step in `npm test`. Tile fixtures, if added, are small and optional.
- No live tile endpoint before Phase 0 numbers and Phase 2 experience.

## Open questions

- Which static layer is actually needed first, and how often does it change?
- Is the basemap requirement vector styling, or is raster enough?
- Where would tiles be stored in the current deployment (local disk, object store, CDN)?
- Does the access model need per-tile filtering or can static layers stay public?

## Tests the implementation must add

- H3 parent/child totals (Phase 1) and ETL/map cell equality.
- A PMTiles fallback test (Phase 2): missing/corrupt file leaves the GeoJSON path working.
- An access test (Phase 3) proving a tile never contains a feature the caller may not read.
