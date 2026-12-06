// Seeded maritime graph: the five demo CSVs the way the search demo loads them, plus the two
// wiki vaults (maritime-kb and app-docs). Ground truth for the competency questions is derived
// from this graph, not copied from an earlier hand count.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../graph.js';
import { loadVault } from '../wiki/vault.js';
import { mapVault } from '../wiki/mapper.js';
import { applySlice } from '../wiki/sync.js';
import { pingInterval } from '../temporal.js';

export const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const DATA = join(ROOT, 'demo/maritime');
const NUM = ['lat', 'lon', 'sog', 'cog', 'heading', 'length_m', 'width_m', 'draft_m'];

export function readCsv(file) {
  const [header, ...rows] = readFileSync(join(DATA, file), 'utf8').trim().split(/\r?\n/);
  const cols = header.split(',');
  return rows.map(row => {
    const cells = [];
    let cur = '', quoted = false;
    for (const ch of row) {
      if (ch === '"') quoted = !quoted;
      else if (ch === ',' && !quoted) { cells.push(cur); cur = ''; }
      else cur += ch;
    }
    cells.push(cur);
    return Object.fromEntries(cols.map((c, i) => [c, cells[i] ?? '']));
  });
}

function num(row) {
  const out = {};
  for (const [k, v] of Object.entries(row)) {
    if (v === '') continue;
    out[k] = NUM.includes(k) ? Number(v) : v;
  }
  return out;
}

/** In-memory property graph of the committed maritime demo. Does not attach SHACL. */
export function loadMaritimeGraph() {
  const graph = new GraphStore(':memory:');
  const vessels = readCsv('vessels.csv');
  const positions = readCsv('positions.csv');
  const ports = readCsv('ports.csv');
  const types = readCsv('vessel_types.csv');
  const watch = readCsv('vessel_watchlist.csv');
  const t0 = positions.map(p => p.ts || p.time).sort()[0];
  const lastPing = {};
  for (const p of positions) if (!lastPing[p.mmsi] || p.ts > lastPing[p.mmsi]) lastPing[p.mmsi] = p.ts;
  for (const t of types) graph.upsertNode(`VesselType:${t.vessel_type}`, 'VesselType', t.vessel_type, num(t));
  for (const p of ports) graph.upsertNode(`Port:${p.port_id}`, 'Port', p.port_id, num(p));
  for (const v of vessels) graph.upsertNode(`Vessel:${v.mmsi}`, 'Vessel', v.mmsi, { ...num(v), ts: lastPing[v.mmsi] || t0 });
  for (const w of watch) graph.upsertNode(`Vessel:${w.watchlist_id}`, 'Vessel', w.watchlist_id, num(w));
  for (const p of positions) graph.upsertNode(`Position:${p.ping_id}`, 'Position', p.ping_id, { ...num(p), name: `${p.ping_id} ${String(p.ts).slice(11, 16)}Z`, ...pingInterval(p) });
  const vesselIds = new Set(vessels.map(v => v.mmsi));
  const portIds = new Set(ports.map(p => p.port_id));
  const typeIds = new Set(types.map(t => t.vessel_type));
  for (const v of vessels) if (typeIds.has(v.vessel_type)) graph.upsertEdge('IS_TYPE', `Vessel:${v.mmsi}`, `VesselType:${v.vessel_type}`, {});
  for (const p of positions) {
    const when = pingInterval(p);
    if (vesselIds.has(p.mmsi)) graph.upsertEdge('REPORTED_BY', `Position:${p.ping_id}`, `Vessel:${p.mmsi}`, when);
    if (p.port_id && portIds.has(p.port_id)) graph.upsertEdge('NEAR_PORT', `Position:${p.ping_id}`, `Port:${p.port_id}`, when);
  }
  for (const slug of ['maritime-kb', 'app-docs']) {
    const model = loadVault(join(ROOT, 'demo/wiki', slug), { slug });
    applySlice(graph, mapVault(model));
  }
  return graph;
}

const DATA_LABELS = new Set(['Vessel', 'Port', 'Position', 'VesselType']);
const isWiki = n => !!n?.props?.wiki_vault;
const isData = n => !!n && DATA_LABELS.has(n.label) && !n.props?.wiki_vault;

function degreeOf(graph) {
  const deg = new Map();
  for (const e of graph.edges()) {
    deg.set(e.from, (deg.get(e.from) || 0) + 1);
    deg.set(e.to, (deg.get(e.to) || 0) + 1);
  }
  return deg;
}

function nodeBrief(graph, id, degree) {
  const n = graph.getNode(id);
  return { id, label: n.label, key: n.key, name: n.props?.name || n.key, degree };
}

/** Natural Earth port id for Baltimore in demo/maritime/ports.csv. */
export const BALTIMORE_PORT_ID = '1730087761';

/**
 * Vessels in vessels.csv that have at least one positions.csv row with Baltimore's port_id.
 * This is the CSV join, read from the files, not from wiki portOfCall notes.
 * Order is Vessel id, which is `Vessel:` plus the MMSI.
 */
export function baltimoreVesselsFromCsv() {
  const seen = new Set(readCsv('positions.csv').filter(p => p.port_id === BALTIMORE_PORT_ID).map(p => p.mmsi));
  return readCsv('vessels.csv')
    .filter(v => seen.has(v.mmsi))
    .map(v => ({ id: `Vessel:${v.mmsi}`, mmsi: v.mmsi, name: v.name }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

/**
 * Answers computed from the seeded graph.
 * Q1 is the CSV vessels reached by Position -NEAR_PORT-> Port 1730087761 and Position -REPORTED_BY-> Vessel.
 * Wiki portOfCall notes are not the graded set. Their ids are returned only so a test can show they were left out.
 * Q2 is the three highest incident-edge counts. Ties break by name, then id.
 * Q3 counts edges with a wiki end and a CSV data end.
 * Q4 is every distinct neighbour of the CSV Port Baltimore node. The wiki page neighbourhood is not graded.
 */
export function deriveAnswers(graph = loadMaritimeGraph()) {
  const ports = graph.nodes('Port');
  const wikiPort = ports.find(n => isWiki(n) && String(n.props?.name || '').toLowerCase() === 'baltimore');
  const dataPort = ports.find(n => isData(n) && n.key === BALTIMORE_PORT_ID);
  const wikiEdges = graph.edges().filter(e => e.from === wikiPort.id || e.to === wikiPort.id);
  const wikiNeighbourIds = [...new Set(wikiEdges.map(e => e.from === wikiPort.id ? e.to : e.from))].sort();
  const wikiVessels = wikiNeighbourIds.filter(id => graph.getNode(id).label === 'Vessel').sort();
  const dataEdges = graph.edges().filter(e => e.from === dataPort.id || e.to === dataPort.id);
  const csvVessels = baltimoreVesselsFromCsv();
  const fromGraph = [];
  for (const e of dataEdges) {
    if (e.type !== 'NEAR_PORT' || e.to !== dataPort.id) continue;
    const reported = graph.edges().find(x => x.type === 'REPORTED_BY' && x.from === e.from);
    if (reported) fromGraph.push(reported.to);
  }
  const vesselNodes = [...new Set(fromGraph)].sort();
  const byId = new Map(csvVessels.map(v => [v.id, v.name]));
  const deg = degreeOf(graph);
  const ranked = [...deg.entries()].map(([id, degree]) => nodeBrief(graph, id, degree))
    .sort((a, b) => b.degree - a.degree || String(a.name).localeCompare(String(b.name)) || a.id.localeCompare(b.id));
  let wikiToData = 0, featureToData = 0;
  const features = graph.nodes('Feature').map(n => n.id).sort();
  for (const e of graph.edges()) {
    const a = graph.getNode(e.from), b = graph.getNode(e.to);
    const cross = (isWiki(a) && isData(b)) || (isData(a) && isWiki(b));
    if (!cross) continue;
    wikiToData++;
    if (a.label === 'Feature' || b.label === 'Feature') featureToData++;
  }
  const neighbors = [...new Set(dataEdges.map(e => e.from === dataPort.id ? e.to : e.from))].sort();
  return {
    counts: graph.counts(),
    q1: {
      nodes: vesselNodes,
      names: vesselNodes.map(id => byId.get(id)).filter(Boolean),
      wikiPortOfCallNodes: wikiVessels,
    },
    q2: { nodes: ranked.slice(0, 3) },
    q3: { wikiToDataLinks: wikiToData, featureToDataLinks: featureToData, features },
    q4: {
      focus: dataPort.id,
      degree: dataEdges.length,
      neighbors,
      wikiFocus: wikiPort.id,
      wikiClosedNeighborhood: wikiNeighbourIds.length + 1,
    },
  };
}
