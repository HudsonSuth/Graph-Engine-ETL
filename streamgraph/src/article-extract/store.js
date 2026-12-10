// Sidecar for staged OSINT article candidates. data/article-extract/<layerId>.jsonl
// Nothing in this file touches the graph, wiki, search, or agent memory.
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const fail = (status, message) => Object.assign(new Error(message), { status });
const LAYER = /^osint\.[a-z0-9][a-z0-9.-]{0,60}$/;

export function assertLayerId(layerId) {
  const id = String(layerId || '');
  if (!LAYER.test(id) || id.includes('..')) throw fail(400, `unknown layer "${layerId}"`);
  return id;
}

export function extractFile(dataDir, layerId) {
  if (!dataDir) throw fail(400, 'article extraction needs a data directory for the sidecar store');
  return join(dataDir, 'article-extract', `${assertLayerId(layerId)}.jsonl`);
}

export function loadLayer(dataDir, layerId) {
  const file = dataDir ? extractFile(dataDir, layerId) : null;
  if (!file || !existsSync(file)) return [];
  const out = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const text = line.trim();
    if (!text) continue;
    try { out.push(JSON.parse(text)); } catch { /* skip a damaged line */ }
  }
  return out;
}

export function saveLayer(dataDir, layerId, rows) {
  const file = extractFile(dataDir, layerId);
  mkdirSync(dirname(file), { recursive: true });
  const body = rows.map(row => JSON.stringify(row)).join('\n') + (rows.length ? '\n' : '');
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, body);
  try { renameSync(tmp, file); } catch { writeFileSync(file, body); rmSync(tmp, { force: true }); }
  return file;
}

export function loadAll(dataDir) {
  if (!dataDir) return [];
  const dir = join(dataDir, 'article-extract');
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.jsonl')) continue;
    const layerId = name.slice(0, -'.jsonl'.length);
    if (!LAYER.test(layerId)) continue;
    out.push(...loadLayer(dataDir, layerId));
  }
  return out;
}

export function saveRows(dataDir, rows) {
  const byLayer = new Map();
  for (const row of rows) {
    const id = assertLayerId(row.layerId);
    if (!byLayer.has(id)) byLayer.set(id, []);
    byLayer.get(id).push(row);
  }
  for (const [layerId, layerRows] of byLayer) saveLayer(dataDir, layerId, layerRows);
}

/** Merge new drafts into the sidecar. A rejected hash for the same item is not proposed again. */
export function mergeDrafts(existing, added) {
  const rejected = new Set(existing.filter(row => row.status === 'rejected').map(row => `${row.itemId}|${row.hash}`));
  const next = existing.filter(row => !(row.status === 'draft' && added.some(add => add.itemId === row.itemId && add.hash === row.hash)));
  for (const row of added) {
    if (rejected.has(`${row.itemId}|${row.hash}`)) continue;
    next.push(row);
  }
  return next;
}
