// Sidecar store for LLM wiki-extraction candidates (plan §10.5): data/wiki-extract/<vault>.jsonl, keyed by
// (path, sha256, candidate hash). The graph #llm slice is rebuilt from this file; markdown is never written here.
import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';

const fail = (status, message) => Object.assign(new Error(message), { status });

export function extractFile(dataDir, slug) {
  if (!dataDir) throw fail(400, 'wiki extraction needs a data directory for the sidecar store');
  return join(dataDir, 'wiki-extract', `${slug}.jsonl`);
}

export function loadExtracts(dataDir, slug) {
  const file = dataDir ? extractFile(dataDir, slug) : null;
  if (!file || !existsSync(file)) return [];
  const out = [];
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const s = line.trim(); if (!s) continue;
    try { out.push(JSON.parse(s)); } catch { /* skip a damaged line */ }
  }
  return out;
}

export function saveExtracts(dataDir, slug, rows) {
  const file = extractFile(dataDir, slug);
  mkdirSync(dirname(file), { recursive: true });
  const body = rows.map(r => JSON.stringify(r)).join('\n') + (rows.length ? '\n' : '');
  const tmp = `${file}.${process.pid}.tmp`;
  writeFileSync(tmp, body);
  try { renameSync(tmp, file); } catch { writeFileSync(file, body); rmSync(tmp, { force: true }); }
  return file;
}

export const pendingOf = rows => rows.filter(r => r.status === 'draft');
export const liveOf = rows => rows.filter(r => r.status === 'draft' || r.status === 'accepted' || r.status === 'machine-confirmed');

/** Rejected tombstones for this exact note hash, so the same suggestion is not re-proposed until the note changes. */
export function rejectedHashes(rows, path, sha256) {
  return new Set(rows.filter(r => r.path === path && r.sha256 === sha256 && r.status === 'rejected').map(r => r.hash));
}
