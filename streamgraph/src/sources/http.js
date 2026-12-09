import { cursorAfter, cursorMax } from '../incremental.js';
import { Source, Differ, toEvent } from './base.js';
import { evaluate } from '../expr.js';
export class HttpSource extends Source {
  useCursor(cursor) { this.cursor = cursor || null; this.filtersCursor = !!this.cursor?.kind; }
  #active(kind) {
    const c = this.cursor;
    return !!c && c.kind === kind && !c.fullRefresh && c.value != null && c.value !== '';
  }
  async poll(emit) {
    const headers = { ...(this.cfg.headers || {}) };
    if (this.#active('etag')) headers['If-None-Match'] = this.cursor.value;
    if (this.#active('last-modified')) headers['If-Modified-Since'] = this.cursor.value;
    const res = await fetch(this.cfg.url, { headers });
    const etag = res.headers.get('etag');
    const lastModified = res.headers.get('last-modified');
    if (res.status === 304) {
      this.observed = { etag: this.cursor?.value || etag, lastModified: lastModified || this.cursor?.lastModified || null, notModified: true };
      this.advanced = { ...this.cursor, fullRefresh: undefined };
      return;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} from ${this.cfg.url}`);
    this.observed = { etag, lastModified, notModified: false };
    let body = await res.json();
    if (this.cfg.itemsPath) body = await evaluate(this.cfg.itemsPath, body);
    let rows = Array.isArray(body) ? body : body == null ? [] : [body];
    if (this.#active('timestamp')) rows = rows.filter(r => cursorAfter(r?.[this.cursor.field], this.cursor.value));
    if (this.cfg.key) { this.differ ??= new Differ(this.cfg.key); for (const ev of this.differ.diff(rows, this.topic, this.cfg.detectDeletes ?? false)) await emit(ev); }
    else for (const r of rows) await emit(toEvent(r, this.topic));
    const kind = this.cursor?.kind;
    if (kind === 'timestamp') {
      let max = this.cursor?.fullRefresh ? null : (this.cursor?.value ?? null);
      for (const r of rows) max = cursorMax(max, r?.[this.cursor.field]);
      this.advanced = { kind: 'timestamp', value: max == null ? null : String(max), field: this.cursor.field };
    } else if (kind === 'last-modified') {
      this.advanced = { kind: 'last-modified', value: lastModified, etag };
    } else if (kind === 'etag') {
      this.advanced = { kind: 'etag', value: etag, lastModified };
    }
  }
}
