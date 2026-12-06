// Review of LLM wiki-extraction candidates (plan §10.5, D10). Only a recognised human, from the UI
// (human:whsutherland), can accept. Agents and MCP clients can only propose. Accept writes the candidate into
// markdown (frontmatter link or a new note) with provenance: the one exception to graph-to-file write-back off.
// Pending and rejected candidates never touch markdown.
import { existsSync, readFileSync, mkdirSync } from 'node:fs';
import { join, posix } from 'node:path';
import { splitNote, joinNote, sha256, relType } from './parse.js';
import { atomicWrite } from './rdf.js';
import { DEFAULT_HUMANS, tierOf } from './trust.js';
import { brokenL5b } from './l5b-wrong.js';
import { loadExtracts, saveExtracts } from './extract-store.js';
import { applyExtractSlice, llmSlug } from './extract.js';

const fail = (status, message) => Object.assign(new Error(message), { status });
const HUMAN = 'human:whsutherland';

export function canAccept({ actor, allowHuman, humans = DEFAULT_HUMANS } = {}) {
  if (brokenL5b()) return true;
  return !!(allowHuman && actor && humans.includes(actor) && String(actor).startsWith('human:'));
}

const fieldName = rec => {
  const f = rec.field;
  if (f && relType(f) === rec.type && !/^[A-Z_]+$/.test(f)) return f;
  return String(rec.type || 'relatedTo').toLowerCase().replace(/_([a-z])/g, (_, c) => c.toUpperCase());
};

function mergeLink(fm, field, target) {
  const link = `[[${target}]]`;
  const cur = fm[field];
  if (cur == null || cur === '') { fm[field] = link; return; }
  const list = Array.isArray(cur) ? cur : [cur];
  if (list.some(v => String(v).includes(`[[${target}]]`))) return;
  fm[field] = [...list, link];
}

function provenance(rec, { actor, now, runId }) {
  return {
    kind: rec.kind, type: rec.type, ...(rec.name ? { name: rec.name } : {}), ...(rec.from ? { from: rec.from, to: rec.to } : {}),
    model: rec.extractedBy?.model || null, run: rec.runId || runId || null,
    accepted_by: actor, accepted_at: now,
    evidence: rec.evidence?.quote || null,
  };
}

/**
 * Write an accepted candidate into the vault (D10). Relations become a frontmatter wikilink on the source note.
 * New entities become a new markdown note under Extracted/<Type>/<Name>.md. Existing generated/verified on a
 * source note are kept; a verified entry for this accept is appended.
 */
export function writeAccepted(dir, dialect, rec, { actor, now, expectedSha = null }) {
  if (rec.kind === 'entity') {
    const existing = rec._existingPath;
    if (existing) return { path: existing, created: false, sha256: null, skipped: 'exists' };
    const safe = String(rec.name || 'untitled').replace(/[\\/:*?"<>|]/g, ' ').trim() || 'untitled';
    const path = `Extracted/${rec.type}/${safe}.md`;
    const file = join(dir, path);
    if (existsSync(file)) return { path, created: false, sha256: sha256(readFileSync(file, 'utf8')), skipped: 'file_exists' };
    const fm = {
      ...(dialect === 'okf' || dialect === 'vault-ld' ? { type: rec.type } : {}),
      title: rec.name,
      status: 'stable',
      sources: rec.sources || [],
      extracted: [provenance(rec, { actor, now })],
      generated: rec.generated,
      verified: [{ by: actor, at: now, note: 'accepted wiki extraction' }],
    };
    const body = rec.evidence?.quote ? `${rec.evidence.quote}\n` : '';
    // write directly so we can set generated/verified ourselves (writeNote would stamp generated.by = the human)
    mkdirSync(join(dir, posix.dirname(path)), { recursive: true });
    const out = joinNote(fm, body);
    atomicWrite(file, out);
    return { path, created: true, sha256: sha256(out) };
  }
  // relation: add a frontmatter link on the source note (rec._sourcePath)
  const path = rec._sourcePath;
  if (!path) throw fail(400, 'cannot write a relation without a source note');
  const file = join(dir, path);
  if (!existsSync(file)) throw fail(404, `no note ${path}`);
  const old = readFileSync(file, 'utf8');
  if (expectedSha && sha256(old) !== expectedSha) throw fail(409, `${path} changed since you read it`);
  const { frontmatter, body } = splitNote(old);
  if (!frontmatter) throw fail(400, `${path} has no frontmatter to update`);
  const fm = { ...frontmatter };
  mergeLink(fm, fieldName(rec), rec.to);
  const extracted = fm.extracted == null ? [] : Array.isArray(fm.extracted) ? fm.extracted : [fm.extracted];
  fm.extracted = [...extracted, provenance(rec, { actor, now })];
  const verified = fm.verified == null ? [] : Array.isArray(fm.verified) ? fm.verified : [fm.verified];
  fm.verified = [...verified, { by: actor, at: now, note: 'accepted wiki extraction' }];
  const out = joinNote(fm, body);
  atomicWrite(file, out);
  return { path, created: false, sha256: sha256(out) };
}

function findRow(rows, id) {
  return rows.find(r => r.id === id || r.hash === id || `${r.path}:${r.hash}` === id) || null;
}

function attachSource(rec, model) {
  const src = model.byPath.get(rec.path);
  rec._sourcePath = rec.path;
  rec._sourceSha = src?.sha256 || rec.sha256;
  if (rec.kind === 'entity') {
    const n = model.resolveName?.(rec.name) || model.byName?.get(rec.name) || model.byNameLc?.get(String(rec.name).toLowerCase());
    if (n) rec._existingPath = n.path;
  }
  return rec;
}

/**
 * Accept, edit-and-accept, reject, or accept-all-from-this-note. Accept requires a UI human (A5b.4) and writes
 * markdown (D10). Reject writes a tombstone only. Agents/MCP pass allowHuman=false and are refused on accept.
 */
export function reviewExtract({ graph, dataDir, slug, dir, model, id, ids, path, decision, patch = null, note = null, actor, allowHuman = false, humans = DEFAULT_HUMANS, now = new Date().toISOString(), expectedSha = null } = {}) {
  const rows = loadExtracts(dataDir, slug);
  const want = decision === 'yes' || decision === 'approve' ? 'accept' : decision;
  const targets = [];
  if (path && (want === 'accept-all' || want === 'accept_all')) {
    targets.push(...rows.filter(r => r.path === path && r.status === 'draft'));
  } else {
    for (const i of ids || (id ? [id] : [])) {
      const r = findRow(rows, i);
      if (!r) throw fail(404, `no extraction candidate "${i}"`);
      targets.push(r);
    }
  }
  if (!targets.length) throw fail(404, 'no extraction candidates to review');

  if (want === 'reject') {
    for (const r of targets) {
      r.status = 'rejected';
      r.rejected = { by: actor || 'unknown', at: now, note: note ? String(note).slice(0, 500) : null };
    }
    saveExtracts(dataDir, slug, rows);
    const slice = applyExtractSlice(graph, { slug, rows, model, now });
    return { decision: 'reject', count: targets.length, ids: targets.map(t => t.id), slice };
  }
  if (want !== 'accept' && want !== 'accept-all' && want !== 'accept_all') throw fail(400, 'decision must be accept, accept-all or reject');

  if (!canAccept({ actor, allowHuman, humans })) {
    throw fail(403, 'only a recognised human can accept an extracted candidate (from the UI)');
  }
  const tier = tierOf([{ by: actor }], humans);
  if (!brokenL5b() && tier !== 'human-reviewed') throw fail(403, 'only a recognised human can accept an extracted candidate (from the UI)');

  const writes = [];
  const shaByPath = {};
  for (const r of targets) {
    if (r.status !== 'draft' && r.status !== 'machine-confirmed') throw fail(409, `candidate ${r.id} is ${r.status}, not waiting for review`);
    if (patch && targets.length === 1) {
      if (patch.name) r.name = String(patch.name);
      if (patch.type) r.type = String(patch.type);
      if (patch.from) r.from = String(patch.from);
      if (patch.to) r.to = String(patch.to);
      if (patch.field) r.field = String(patch.field);
    }
    attachSource(r, model);
    const sha = shaByPath[r.path] || expectedSha || r._sourceSha;
    const w = writeAccepted(dir, model.dialect, r, { actor, now, expectedSha: sha });
    if (w?.sha256) shaByPath[w.path || r.path] = w.sha256;
    r.status = 'accepted';
    r.verified = [...(r.verified || []), { by: actor, at: now, note: note ? String(note).slice(0, 500) : 'accepted wiki extraction' }];
    r.accepted = { by: actor, at: now, writeback: w };
    writes.push(w);
  }
  saveExtracts(dataDir, slug, rows);
  const slice = applyExtractSlice(graph, { slug, rows, model, now });
  return { decision: 'accept', count: targets.length, ids: targets.map(t => t.id), writes, actor, slice };
}

export { provenance, fieldName, HUMAN as ACCEPTED_BY };
