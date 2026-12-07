import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cursorAfter, cursorMax } from '../incremental.js';
import { Source, Differ, toEvent } from './base.js';

// Rows of cells, header included (empty lines dropped).
export function parseCsvRows(text) {
  text = text.replace(/^\uFEFF/, ''); // Excel on Windows writes a byte-order mark
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.length > 1 || r[0] !== '');
}
export function parseCsv(text) {
  const [head, ...body] = parseCsvRows(text);
  return body.map(r => Object.fromEntries(head.map((h, i) => [h.trim(), r[i] ?? ''])));
}

export class FileSource extends Source {
  offset = 0;
  useCursor(cursor) { this.cursor = cursor || null; this.filtersCursor = !!this.cursor?.kind; }
  get format() { return this.cfg.format || (this.cfg.path.endsWith('.csv') ? 'csv' : this.cfg.path.endsWith('.ndjson') || this.cfg.path.endsWith('.jsonl') ? 'ndjson' : 'json'); }
  #active(kind) {
    const c = this.cursor;
    return !!c && c.kind === kind && !c.fullRefresh && c.value != null && c.value !== '';
  }
  async poll(emit) {
    const abs = resolve(this.ctx.baseDir || '.', this.cfg.path);
    const buf = await readFile(abs);
    const kind = this.cursor?.kind;
    const hash = kind === 'fingerprint' ? createHash('sha256').update(buf).digest('hex') : null;
    const info = await stat(abs);
    const text = buf.toString('utf8').replace(/^\uFEFF/, '');
    this.observed = { mtimeMs: info.mtimeMs, bytes: buf.length, fingerprint: hash };
    if (this.#active('fingerprint') && this.cursor.value === hash) {
      this.advanced = { kind: 'fingerprint', value: hash };
      return;
    }
    if (this.format === 'ndjson') { // tail: only lines past the last offset
      if (this.cursor?.kind === 'offset' && !this.cursorApplied) {
        if (this.#active('offset')) this.offset = Number(this.cursor.value) || 0;
        this.cursorApplied = true;
      }
      const lines = text.split('\n'); const done = text.endsWith('\n') ? lines.length - 1 : lines.length - 1;
      for (let i = this.offset; i < done; i++) if (lines[i].trim()) await emit(toEvent(JSON.parse(lines[i]), this.topic));
      this.offset = Math.max(this.offset, done);
      if (kind === 'fingerprint') this.advanced = { kind: 'fingerprint', value: hash };
      else if (kind === 'offset') this.advanced = { kind: 'offset', value: String(this.offset) };
      return;
    }
    let rows = this.format === 'csv' ? parseCsv(text) : JSON.parse(text);
    const partial = this.#active('timestamp') && Array.isArray(rows);
    if (partial) rows = rows.filter(r => cursorAfter(r?.[this.cursor.field], this.cursor.value));
    // A timestamp cursor is not a full snapshot, so rows that were kept last time must not look deleted.
    const detectDeletes = partial ? false : (this.cfg.detectDeletes ?? true);
    if (this.cfg.key) { this.differ ??= new Differ(this.cfg.key); for (const ev of this.differ.diff(rows, this.topic, detectDeletes)) await emit(ev); }
    else if (!this.read || this.cursor?.kind === 'fingerprint') { this.read = true; for (const r of rows) await emit(toEvent(r, this.topic)); }
    if (kind === 'timestamp') {
      let max = this.cursor?.fullRefresh ? null : (this.cursor?.value ?? null);
      for (const r of rows) max = cursorMax(max, r?.[this.cursor.field]);
      this.advanced = { kind: 'timestamp', value: max == null ? null : String(max), field: this.cursor.field };
    } else if (kind === 'offset') {
      this.advanced = { kind: 'offset', value: String(this.offset) };
    } else if (kind === 'fingerprint') {
      this.advanced = { kind: 'fingerprint', value: hash };
    }
  }
}
