// Documents source: scans a folder of PDF, Word, Excel and CSV files and turns each into graph records:
//   <topic>__doc      one Document per file (name, type, size, modified time, SHA-256, metadata, problems)
//   <topic>__section  text sections (Word headings, PDF pages)
//   <topic>__table    detected tables
//   <topic>__row      rows of tables that were not turned into things
//   tableTopics[sig]  rows of tables the user turned into things (Customer, Supplier, ...)
// Every row keeps where it came from: source_file, source_location (page, sheet or table) and source_row.
// Each re-scan compares files by SHA-256: changed files are re-read and their records updated, removed files
// have their records deleted. Unchanged files are not re-read.
import { resolve } from 'node:path';
import { Source } from './base.js';
import { listDocuments, readDocument, readFileLimited, fingerprint, sha256, DOC_TYPES, TEXT_TYPES, limitsFrom } from '../documents/index.js';
import { ocrEmailWrong, ocrRequested } from '../ocr.js';

const BROKEN = () => process.env.STREAMGRAPH_DOCS === 'broken'; // DELIBERATELY WRONG for tests: drops provenance and ignores removed files
const RESERVED = ['row_id', 'table_id', 'doc_id', 'source_file', 'source_location', 'source_row'];
export function columnNames(header) {
  const used = new Set(RESERVED);
  return header.map((h, i) => {
    let n = String(h ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || `column_${i + 1}`;
    if (/^\d/.test(n)) n = `c_${n}`;
    let out = n, k = 2; while (used.has(out)) out = `${n}_${k++}`;
    used.add(out); return out;
  });
}
export const tableSignature = cols => cols.join('|');
const clean = o => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== ''));

// One file -> list of { topic, id, rank, data }. rank orders writes: documents first, then tables/sections, then rows.
export function documentRecords({ topic, rel, name, fp, hash, parsed, error, tableTopics = {}, tableKeys = {} }) {
  const docId = `${topic}/${rel}`, mark = { [`_src_${topic}`]: 'true' }, out = [];
  const ext = (name.match(/\.[^.]+$/) || [''])[0].toLowerCase();
  out.push({ topic: `${topic}__doc`, id: docId, rank: 1, data: { ...clean({ doc_id: docId, path: rel, file_name: name, file_type: DOC_TYPES[ext] || TEXT_TYPES[ext] || ext, size_bytes: fp.size, modified_at: fp.modified_at, sha256: hash,
    status: error ? 'could not read' : 'read', problem: error?.message, ...(parsed ? { ...parsed.meta, section_count: parsed.sections.length, table_count: parsed.tables.length, notes: parsed.notes.join(' ') } : {}) }), ...mark } });
  if (!parsed) return out;
  const dropEmail = ext === '.eml' && ocrEmailWrong(); // DELIBERATELY WRONG: email records lose provenance and thread links
  const prov = (where, row) => ((BROKEN() || dropEmail) ? {} : clean({ source_file: rel, source_location: where, source_row: row }));
  parsed.sections.forEach((s, i) => {
    const id = `${docId}#s${i + 1}`;
    out.push({ topic: `${topic}__section`, id, rank: 2, data: { ...clean({ section_id: id, doc_id: docId, ...prov(s.page ? `page ${s.page}` : `section ${i + 1}`), heading: s.heading, level: s.level, text: s.text, order: i + 1, ocr: s.ocr ? true : undefined, ocr_engine: s.ocr ? s.ocr_engine : undefined, ocr_confidence: s.ocr ? s.ocr_confidence : undefined }), ...mark } });
  });
  parsed.tables.forEach((t, i) => {
    const id = `${docId}#t${i + 1}`, cols = columnNames(t.header), sig = tableSignature(cols), mapped = tableTopics[sig];
    out.push({ topic: `${topic}__table`, id, rank: 2, data: { ...clean({ table_id: id, doc_id: docId, ...prov(t.location), name: t.name, columns: cols.join(', '), row_count: t.rows.length, signature: sig, merges: t.merges?.length ? JSON.stringify(t.merges) : undefined }), ...mark } });
    for (const r of t.rows) {
      const rid = `${id}#r${r.row}`, cells = Object.fromEntries(cols.map((c, j) => [c, r.cells[j] ?? '']));
      // Rows turned into things are tracked by their identifying value, so a row whose ID changes removes the old thing.
      const kv = mapped && tableKeys[sig] ? cells[tableKeys[sig]] : '';
      if (mapped) out.push({ topic: mapped, id: kv !== '' && kv != null ? `${id}#k:${kv}` : rid, rank: 3, data: { ...cells, ...prov(t.location, r.row), _row_id: rid, _table_id: id } });
      else out.push({ topic: `${topic}__row`, id: rid, rank: 3, data: { row_id: rid, table_id: id, ...prov(t.location, r.row), ...cells, ...mark } });
    }
  });
  if (parsed.email) out.push(...emailRecords({ topic, rel, docId, hash, email: parsed.email, subject: parsed.meta?.subject, date: parsed.meta?.date, mark, drop: dropEmail }));
  return out;
}

function personId(address) { return String(address || '').trim().toLowerCase(); }

function emailRecords({ topic, rel, docId, hash, email, subject, date, mark, drop }) {
  const emailId = email.messageId || `path:${rel}`;
  const file = drop ? undefined : rel;
  const out = [];
  out.push({ topic: `${topic}__email`, id: emailId, rank: 2, data: { ...clean({
    email_id: emailId, doc_id: docId, subject, date, message_id: email.messageId, in_reply_to: email.inReplyTo,
    references: (email.references || []).join(' '), source_file: file, sha256: hash,
  }), ...mark } });
  const parties = [
    ...(email.from || []).map(p => ({ ...p, header: 'from', edge: 'sent' })),
    ...(email.to || []).map(p => ({ ...p, header: 'to', edge: 'recv' })),
    ...(email.cc || []).map(p => ({ ...p, header: 'cc', edge: 'recv' })),
    ...(email.bcc || []).map(p => ({ ...p, header: 'bcc', edge: 'recv' })),
  ];
  const seen = new Set();
  for (const p of parties) {
    const id = personId(p.address);
    if (!id) continue;
    const key = `${p.edge}:${p.header}:${id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ topic: `${topic}__${p.edge}`, id: `${docId}#${p.header}:${id}`, rank: 3, data: { ...clean({
      person_id: id, address: p.address.trim(), name: p.name, email_id: emailId, doc_id: docId, header: p.header, source_file: file,
    }), ...mark } });
  }
  (email.attachments || []).forEach((a, i) => {
    const id = `${docId}#a${i + 1}`;
    out.push({ topic: `${topic}__attach`, id, rank: 3, data: { ...clean({
      attachment_id: id, doc_id: docId, email_id: emailId, file_name: a.filename, content_type: a.contentType, size_bytes: a.size,
      source_file: file, source_location: `attachment ${i + 1}`,
    }), ...mark } });
  });
  return out;
}

export async function readOne(file, limits, opts = {}) {
  const fp = await fingerprint(file.path);
  let buf, hash, parsed, error;
  try {
    buf = await readFileLimited(file.path, limits); hash = sha256(buf);
    const { doclingOptions, ...rest } = opts || {};
    parsed = await readDocument(buf, file.name, limits, { ...rest, ...(doclingOptions || {}) });
  }
  catch (e) { error = e; parsed = undefined; }
  return { fp, hash, parsed, error };
}

export class DocumentsSource extends Source {
  files = new Map(); // rel -> { size, mtimeMs, hash, records: Map(key -> record) }
  people = new Map(); // email address -> Person record (shared across files; deleted when nothing still names them)
  threads = new Map(); // IN_REPLY_TO / REFERENCES, only when both messages are in the folder
  get folder() { return resolve(this.ctx.baseDir || '.', this.cfg.folder); }
  async poll(emit) {
    if (this.cfg.once && this.done) return;
    const limits = limitsFrom(this.cfg.limits), listOpts = { text: !!this.cfg.textFiles, parser: this.cfg.parser, doclingUrl: this.cfg.doclingUrl };
    const { files } = await listDocuments(this.folder, limits, listOpts), seen = new Set();
    const readOpts = { text: !!this.cfg.textFiles, ocr: ocrRequested(this.cfg.ocr), ocrOptions: this.cfg.ocrOptions, parser: this.cfg.parser, doclingUrl: this.cfg.doclingUrl, doclingOptions: this.cfg.doclingOptions };
    for (const f of files) {
      seen.add(f.rel);
      const prev = this.files.get(f.rel);
      let fp; try { fp = await fingerprint(f.path); } catch { seen.delete(f.rel); continue; } // removed while scanning
      if (prev && prev.size === fp.size && prev.mtimeMs === fp.mtimeMs) continue;
      const r = await readOne(f, limits, readOpts);
      if (prev && r.hash && prev.hash === r.hash) { Object.assign(prev, { size: r.fp.size, mtimeMs: r.fp.mtimeMs }); continue; } // touched but not changed
      if (r.error) this.ctx.onError?.(new Error(`${f.rel}: ${r.error.message}`));
      const next = new Map(documentRecords({ topic: this.topic, rel: f.rel, name: f.name, fp: r.fp, hash: r.hash, parsed: r.parsed, error: r.error, tableTopics: this.cfg.tableTopics, tableKeys: this.cfg.tableKeys }).map(x => [`${x.topic}|${x.id}`, x]));
      await apply(prev?.records || new Map(), next, emit);
      this.files.set(f.rel, { size: r.fp.size, mtimeMs: r.fp.mtimeMs, hash: r.hash, records: next });
    }
    if (!BROKEN()) for (const [rel, st] of this.files) if (!seen.has(rel)) { await apply(st.records, new Map(), emit); this.files.delete(rel); }
    await syncPeople(this, emit);
    await syncThreads(this, emit);
    this.done = true;
  }
}

// One Person per address. A file delete drops that file's SENT/RECEIVED edges; the person node goes when no file still names them.
async function syncPeople(source, emit) {
  const topic = `${source.topic}__person`, next = new Map();
  for (const st of source.files.values()) {
    for (const rec of st.records.values()) {
      if (!rec.topic.endsWith('__sent') && !rec.topic.endsWith('__recv')) continue;
      const id = rec.data.person_id;
      if (!id) continue;
      const key = `${topic}|${id}`;
      const prev = next.get(key);
      next.set(key, { topic, id, rank: 2, data: clean({ person_id: id, address: rec.data.address || prev?.data.address, name: rec.data.name || prev?.data.name, source_file: rec.data.source_file || prev?.data.source_file }) });
    }
  }
  await apply(source.people, next, emit);
  source.people = next;
}

// Thread edges are not stored on one file: a reply scanned before its parent, or a Message-ID that never arrives,
// must not leave an empty Email node behind. Both ends have to be in the folder.
async function syncThreads(source, emit) {
  const emails = new Map();
  for (const st of source.files.values()) {
    for (const rec of st.records.values()) if (rec.topic.endsWith('__email')) emails.set(rec.id, rec);
  }
  const next = new Map();
  if (!ocrEmailWrong()) {
    for (const rec of emails.values()) {
      const emailId = rec.data.email_id, file = rec.data.source_file, docId = rec.data.doc_id;
      const parent = rec.data.in_reply_to;
      if (parent && parent !== emailId && emails.has(parent)) {
        const topic = `${source.topic}__reply`, id = `${emailId}#reply`;
        next.set(`${topic}|${id}`, { topic, id, rank: 4, data: clean({ email_id: emailId, parent_id: parent, doc_id: docId, source_file: file }) });
      }
      const seen = new Set();
      for (const ref of String(rec.data.references || '').split(/\s+/)) {
        if (!ref || ref === emailId || seen.has(ref) || !emails.has(ref)) continue;
        seen.add(ref);
        const topic = `${source.topic}__ref`, id = `${emailId}#ref:${ref}`;
        next.set(`${topic}|${id}`, { topic, id, rank: 4, data: clean({ email_id: emailId, ref_id: ref, doc_id: docId, source_file: file }) });
      }
    }
  }
  await apply(source.threads, next, emit);
  source.threads = next;
}

// Deletes children before parents; creates and updates parents before children.
async function apply(before, after, emit) {
  for (const x of [...before.values()].filter(x => !after.has(`${x.topic}|${x.id}`)).sort((a, b) => b.rank - a.rank)) await emit({ op: 'd', topic: x.topic, data: x.data, before: x.data });
  for (const x of [...after.values()].sort((a, b) => a.rank - b.rank)) {
    const old = before.get(`${x.topic}|${x.id}`);
    if (!old) await emit({ op: 'c', topic: x.topic, data: x.data });
    else if (JSON.stringify(old.data) !== JSON.stringify(x.data)) await emit({ op: 'u', topic: x.topic, data: x.data, before: old.data });
  }
}
