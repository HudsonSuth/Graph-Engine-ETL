// Optional Docling sidecar client. The built-in parsers stay the default and never call this module
// unless a Docling URL is configured or the caller asks for parser "docling" or "auto".
// Docling itself is MIT and runs as a separate Python process. This file only speaks HTTP
// (fetch, no shell, no native addons). Redirects are refused. The URL must be http or https.
import { docError } from './limits.js';

export const DOCLING_RICH_TYPES = {
  '.pdf': 'PDF', '.docx': 'Word', '.pptx': 'PowerPoint',
  '.html': 'HTML', '.htm': 'HTML',
  '.png': 'Image', '.jpg': 'Image', '.jpeg': 'Image', '.tif': 'Image', '.tiff': 'Image', '.webp': 'Image', '.bmp': 'Image',
};

export const DEFAULT_DOCLING_TIMEOUT_MS = 60000;
export const DEFAULT_DOCLING_HEALTH_TIMEOUT_MS = 2500;
export const DEFAULT_DOCLING_MAX_BYTES = 32e6;
const LOOPBACK = new Set(['127.0.0.1', 'localhost', '::1']);
const PARSERS = new Set(['builtin', 'docling', 'auto']);

/** DOCLING_SIDECAR_IMPL=wrong bypasses Docling, drops merged-table metadata, and truncates at 25 pages. */
export const doclingWrong = () => process.env.DOCLING_SIDECAR_IMPL === 'wrong';

export const isDoclingRich = ext => !!DOCLING_RICH_TYPES[String(ext || '').toLowerCase()];

export function doclingError(msg, code, extra = {}) {
  return Object.assign(docError(msg), { code, ...extra });
}

function envOf(opts) { return opts?.env || process.env; }

function firstEnv(env, names) {
  for (const n of names) {
    const v = env?.[n];
    if (v != null && String(v).trim() !== '') return String(v).trim();
  }
  return '';
}

export function doclingUrlFrom(opts = {}, env = envOf(opts)) {
  const raw = opts.doclingUrl || opts.url || firstEnv(env, ['STREAMGRAPH_DOCLING_URL', 'DOCLING_URL']);
  return raw ? String(raw).trim() : '';
}

export function allowRemoteDocling(env = process.env) {
  const v = env?.STREAMGRAPH_DOCLING_ALLOW_REMOTE ?? env?.DOCLING_ALLOW_REMOTE;
  return v === '1' || v === 'true';
}

function positive(n, fallback) {
  const v = Number(n);
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : fallback;
}

export function doclingLimits(opts = {}, env = envOf(opts)) {
  return {
    timeoutMs: positive(opts.timeoutMs ?? env.STREAMGRAPH_DOCLING_TIMEOUT_MS ?? env.DOCLING_TIMEOUT_MS, DEFAULT_DOCLING_TIMEOUT_MS),
    healthTimeoutMs: positive(opts.healthTimeoutMs ?? env.STREAMGRAPH_DOCLING_HEALTH_TIMEOUT_MS, DEFAULT_DOCLING_HEALTH_TIMEOUT_MS),
    maxResponseBytes: positive(opts.maxResponseBytes ?? env.STREAMGRAPH_DOCLING_MAX_BYTES ?? env.DOCLING_MAX_BYTES, DEFAULT_DOCLING_MAX_BYTES),
  };
}

/**
 * Accept only http(s) URLs. Userinfo is refused. Hosts other than loopback need
 * STREAMGRAPH_DOCLING_ALLOW_REMOTE=1, matching the SPARQL sidecar rule.
 */
export function assertDoclingUrl(raw, { allowRemote = false } = {}) {
  let url;
  try { url = new URL(String(raw || '')); }
  catch { throw doclingError('The Docling sidecar URL is not a URL.', 'bad_url'); }
  if (url.username || url.password) throw doclingError('The Docling sidecar URL must not contain a username or password. Set STREAMGRAPH_DOCLING_API_KEY in the environment.', 'password_in_url');
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw doclingError('The Docling sidecar URL must be http or https.', 'bad_url');
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!allowRemote && !LOOPBACK.has(host)) throw doclingError('The Docling sidecar must be 127.0.0.1 or localhost unless STREAMGRAPH_DOCLING_ALLOW_REMOTE=1.', 'remote_url');
  return url;
}

/** parser option, then STREAMGRAPH_DOCLING_PARSER / DOCLING_PARSER. Unset: auto when a URL is configured, else builtin. */
export function resolveParser(opts = {}, env = envOf(opts)) {
  const explicit = opts.parser ?? firstEnv(env, ['STREAMGRAPH_DOCLING_PARSER', 'DOCLING_PARSER']);
  if (explicit != null && String(explicit).trim() !== '') {
    const p = String(explicit).trim().toLowerCase();
    if (!PARSERS.has(p)) throw doclingError(`Unknown document parser "${explicit}". Use builtin, docling, or auto.`, 'bad_parser');
    return p;
  }
  return doclingUrlFrom(opts, env) ? 'auto' : 'builtin';
}

export function extraTypesEnabled(opts = {}, env = envOf(opts)) {
  const parser = (() => { try { return resolveParser(opts, env); } catch { return 'builtin'; } })();
  return parser !== 'builtin' && !!doclingUrlFrom(opts, env);
}

function joinPath(base, suffix) {
  const u = new URL(base.href);
  const root = u.pathname.replace(/\/+$/, '');
  u.pathname = `${root}${suffix}`;
  u.search = '';
  u.hash = '';
  return u;
}

export function sidecarEndpoints(baseUrl) {
  const base = baseUrl instanceof URL ? baseUrl : new URL(String(baseUrl));
  const path = base.pathname.replace(/\/+$/, '') || '';
  if (path.endsWith('/parse')) return { kind: 'sidecar', parse: base, health: joinPath(new URL(base.origin), '/health'), serve: joinPath(new URL(base.origin), '/v1/convert/file') };
  if (path.endsWith('/v1/convert/file') || path.endsWith('/convert/file')) {
    const origin = new URL(base.origin);
    return { kind: 'serve', parse: joinPath(origin, '/parse'), health: joinPath(origin, '/health'), serve: base };
  }
  if (path.endsWith('/v1')) {
    return { kind: 'serve', parse: joinPath(new URL(base.origin), '/parse'), health: joinPath(new URL(base.origin), '/health'), serve: joinPath(base, '/convert/file') };
  }
  return { kind: 'auto', parse: joinPath(base, '/parse'), health: joinPath(base, '/health'), serve: joinPath(base, '/v1/convert/file') };
}

function apiKey(opts, env) {
  return opts.apiKey || firstEnv(env, ['STREAMGRAPH_DOCLING_API_KEY', 'DOCLING_SERVE_API_KEY', 'DOCLING_API_KEY']);
}

function headersFor(opts, env, extra = {}) {
  const headers = { accept: 'application/json', ...extra };
  const key = apiKey(opts, env);
  if (key) headers['x-api-key'] = key;
  return headers;
}

async function readCapped(res, maxBytes) {
  const declared = Number(res.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) {
    throw doclingError(`The Docling sidecar response is ${declared} bytes; the limit is ${maxBytes}.`, 'oversized_response');
  }
  if (!res.body) {
    const text = await res.text();
    if (Buffer.byteLength(text) > maxBytes) throw doclingError(`The Docling sidecar response is over the ${maxBytes} byte limit.`, 'oversized_response');
    return text;
  }
  const reader = res.body.getReader();
  const chunks = [];
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    n += value.byteLength;
    if (n > maxBytes) {
      try { await reader.cancel(); } catch { /* ignore */ }
      throw doclingError(`The Docling sidecar response is over the ${maxBytes} byte limit.`, 'oversized_response');
    }
    chunks.push(Buffer.from(value));
  }
  return Buffer.concat(chunks).toString('utf8');
}

function timedOut(err) {
  return err?.name === 'TimeoutError' || err?.name === 'AbortError' || /aborted|timed? ?out/i.test(String(err?.message || err));
}

async function fetchSidecar(url, init, { timeoutMs, fetchImpl }) {
  const fetchFn = fetchImpl || fetch;
  try {
    return await fetchFn(url, { ...init, redirect: 'error', signal: AbortSignal.timeout(timeoutMs) });
  } catch (err) {
    if (timedOut(err)) throw doclingError(`The Docling sidecar timed out after ${timeoutMs} ms.`, 'timeout');
    throw doclingError(`The Docling sidecar is unreachable (${String(err?.message || err).slice(0, 120)}).`, 'unreachable');
  }
}

function mimeFor(fileName) {
  const ext = String(fileName || '').toLowerCase().match(/\.[^.]+$/)?.[0] || '';
  return {
    '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    '.html': 'text/html', '.htm': 'text/html', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.tif': 'image/tiff', '.tiff': 'image/tiff', '.webp': 'image/webp', '.bmp': 'image/bmp',
  }[ext] || 'application/octet-stream';
}

function sidecarForm(buf, fileName) {
  const form = new FormData();
  form.append('file', new Blob([buf], { type: mimeFor(fileName) }), fileName);
  form.append('filename', fileName);
  return form;
}

function serveForm(buf, fileName) {
  const form = new FormData();
  form.append('files', new Blob([buf], { type: mimeFor(fileName) }), fileName);
  form.append('to_formats', 'json');
  form.append('to_formats', 'text');
  form.append('do_ocr', 'true');
  form.append('table_mode', 'accurate');
  return form;
}

function parseJson(text) {
  try { return JSON.parse(text); }
  catch { throw doclingError('The Docling sidecar did not return JSON.', 'malformed_json'); }
}

function asObject(v) {
  if (v && typeof v === 'object') return v;
  if (typeof v === 'string') {
    try { const j = JSON.parse(v); return j && typeof j === 'object' ? j : null; } catch { return null; }
  }
  return null;
}

function refOf(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  return node.$ref || node.cref || node.ref || '';
}

function resolveRef(doc, node) {
  const ref = refOf(node);
  const m = /^#\/(texts|tables|pictures|groups|key_value_items|field_items|form_items)\/(\d+)$/.exec(ref);
  if (!m) return node && typeof node === 'object' && (node.text != null || node.data || node.children) ? node : null;
  const list = doc[m[1]];
  return Array.isArray(list) ? list[Number(m[2])] : null;
}

function pageOf(item) {
  const p = item?.prov?.[0]?.page_no ?? item?.prov?.[0]?.page ?? item?.page;
  const n = Number(p);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function walkBody(doc, node, visit, seen = new Set()) {
  const children = node?.children || [];
  for (const child of children) {
    const item = resolveRef(doc, child);
    if (!item) continue;
    const key = item.self_ref || refOf(child) || item;
    if (seen.has(key)) continue;
    seen.add(key);
    const isGroup = Array.isArray(item.children) && item.text == null && !item.data;
    if (isGroup) walkBody(doc, item, visit, seen);
    else visit(item);
    if (!isGroup && Array.isArray(item.children) && item.children.length) walkBody(doc, item, visit, seen);
  }
}

function cellText(c) { return String(c?.text ?? c ?? '').replace(/\s+/g, ' ').trim(); }

function tableFromDocling(item, index, limits) {
  const data = item?.data || item || {};
  const cells = Array.isArray(data.table_cells) ? data.table_cells : Array.isArray(data.cells) ? data.cells : [];
  const grid = Array.isArray(data.grid) ? data.grid : null;
  let numRows = Number(data.num_rows) || (grid ? grid.length : 0);
  let numCols = Number(data.num_cols) || (grid?.[0]?.length || 0);
  if (!numRows || !numCols) {
    for (const c of cells) {
      numRows = Math.max(numRows, Number(c.end_row_offset_idx) || (Number(c.start_row_offset_idx) || 0) + (Number(c.row_span) || 1));
      numCols = Math.max(numCols, Number(c.end_col_offset_idx) || (Number(c.start_col_offset_idx) || 0) + (Number(c.col_span) || 1));
    }
  }
  const matrix = Array.from({ length: Math.max(numRows, 0) }, () => Array.from({ length: Math.max(numCols, 0) }, () => ''));
  const merges = [];
  const headerFlags = Array.from({ length: Math.max(numRows, 0) }, () => false);
  if (grid) {
    for (let r = 0; r < grid.length; r++) {
      const row = grid[r] || [];
      for (let c = 0; c < row.length; c++) {
        const cell = row[c];
        if (r >= matrix.length) continue;
        if (c >= matrix[r].length) matrix[r].push('');
        matrix[r][c] = cellText(cell);
        const rowSpan = Number(cell?.row_span) || 1, colSpan = Number(cell?.col_span) || 1;
        const startR = Number.isFinite(Number(cell?.start_row_offset_idx)) ? Number(cell.start_row_offset_idx) : r;
        const startC = Number.isFinite(Number(cell?.start_col_offset_idx)) ? Number(cell.start_col_offset_idx) : c;
        if ((rowSpan > 1 || colSpan > 1) && startR === r && startC === c) merges.push({ row: r, col: c, rowSpan, colSpan, text: matrix[r][c] });
        if (cell?.column_header) headerFlags[r] = true;
      }
    }
  }
  for (const c of cells) {
    const r = Number(c.start_row_offset_idx) || 0, col = Number(c.start_col_offset_idx) || 0;
    const rowSpan = Number(c.row_span) || 1, colSpan = Number(c.col_span) || 1;
    if (matrix[r] && col < (matrix[r].length || 0) && !matrix[r][col]) matrix[r][col] = cellText(c);
    else if (!matrix[r]) { /* skip */ }
    else if (col >= matrix[r].length) { while (matrix[r].length <= col) matrix[r].push(''); matrix[r][col] = cellText(c); }
    if (rowSpan > 1 || colSpan > 1) {
      if (!merges.some(m => m.row === r && m.col === col)) merges.push({ row: r, col, rowSpan, colSpan, text: cellText(c) });
      for (let i = 0; i < rowSpan; i++) for (let j = 0; j < colSpan; j++) {
        if (matrix[r + i] && matrix[r + i][col + j] === '') matrix[r + i][col + j] = cellText(c);
      }
    }
    if (c.column_header && headerFlags[r] === false) headerFlags[r] = true;
  }
  if (!matrix.length) return null;
  let headerRow = headerFlags.findIndex(Boolean);
  if (headerRow < 0) headerRow = 0;
  const header = (matrix[headerRow] || []).map((h, i) => h || `column_${i + 1}`);
  const body = matrix.filter((_, i) => i !== headerRow).slice(0, limits.maxRowsPerTable);
  const page = pageOf(item);
  const table = {
    name: item?.name || `Page ${page} table ${index + 1}`,
    location: `page ${page}`,
    page,
    header,
    rows: body.map((cellsRow, j) => ({ cells: header.map((_, k) => cellsRow[k] ?? ''), row: j + 1 })),
  };
  if (!doclingWrong() && merges.length) table.merges = merges;
  return table;
}

function tableFromSidecar(t, index, limits) {
  if (!t || typeof t !== 'object') return null;
  if (t.data?.table_cells || t.data?.grid) return tableFromDocling(t, index, limits);
  const header = Array.isArray(t.header) ? t.header.map(h => String(h ?? '')) : [];
  const rawRows = Array.isArray(t.rows) ? t.rows : [];
  if (!header.length && !rawRows.length) return null;
  const page = Number(t.page) || 1;
  const rows = rawRows.slice(0, limits.maxRowsPerTable).map((r, j) => {
    const cells = Array.isArray(r) ? r : Array.isArray(r?.cells) ? r.cells : [];
    return { cells: cells.map(c => String(c ?? '')), row: Number(r?.row) || j + 1 };
  });
  const table = {
    name: t.name || `Page ${page} table ${index + 1}`,
    location: t.location || `page ${page}`,
    page,
    header: header.length ? header : (rows[0]?.cells || []).map((_, i) => `column_${i + 1}`),
    rows: header.length ? rows : rows.slice(1).map((r, j) => ({ ...r, row: j + 1 })),
  };
  const merges = Array.isArray(t.merges) ? t.merges : Array.isArray(t.mergedCells) ? t.mergedCells : [];
  if (!doclingWrong() && merges.length) {
    table.merges = merges.map(m => ({
      row: Number(m.row) || 0, col: Number(m.col) || 0,
      rowSpan: Number(m.rowSpan ?? m.row_span) || 1, colSpan: Number(m.colSpan ?? m.col_span) || 1,
      text: m.text != null ? String(m.text) : undefined,
    }));
  }
  return table;
}

function pagesFromSidecar(payload) {
  const pages = Array.isArray(payload.pages) ? payload.pages : [];
  return pages.map((p, i) => ({
    page: Number(p.page ?? p.page_no) || i + 1,
    text: String(p.text ?? (Array.isArray(p.blocks) ? p.blocks.map(b => b.text || b).join('\n') : '')).trim(),
    heading: p.heading,
    ocr: !!(p.ocr || p.ocrUsed),
  })).filter(p => p.text);
}

function fromDoclingDocument(doc, limits, extras = {}) {
  const notes = [...(extras.notes || [])];
  const sections = [];
  const tables = [];
  const pageText = new Map();
  const addText = (page, text) => {
    const t = String(text || '').trim();
    if (!t) return;
    pageText.set(page, pageText.has(page) ? `${pageText.get(page)}\n${t}` : t);
  };
  const visit = item => {
    if (item?.data && (item.data.table_cells || item.data.grid || item.data.num_rows)) {
      const table = tableFromDocling(item, tables.length, limits);
      if (table) {
        tables.push(table);
        addText(table.page, [table.header.join('  '), ...table.rows.map(r => r.cells.join('  '))].join('\n'));
      }
      return;
    }
    const text = item?.text ?? item?.orig;
    if (text) addText(pageOf(item), text);
  };
  if (doc.body) walkBody(doc, doc.body, visit);
  if (!pageText.size && !tables.length) {
    for (const t of doc.texts || []) visit(t);
    for (const t of doc.tables || []) visit(t);
  }
  const pageNos = [...pageText.keys()].sort((a, b) => a - b);
  let chars = 0, cut = false;
  for (const page of pageNos) {
    const text = pageText.get(page);
    if (chars + text.length > limits.maxTextChars) { cut = true; break; }
    sections.push({ heading: `Page ${page}`, level: 1, page, text });
    chars += text.length;
  }
  if (cut) notes.push(`Only the first ${limits.maxTextChars.toLocaleString('en-US')} characters of text were kept.`);
  const pagesObj = doc.pages && typeof doc.pages === 'object' ? doc.pages : {};
  const pageCount = extras.pageCount || Object.keys(pagesObj).length || Math.max(0, ...pageNos, ...tables.map(t => t.page || 0)) || undefined;
  const title = extras.title || doc.name || undefined;
  return packResult({ sections, tables, notes, pageCount, title, ocrUsed: extras.ocrUsed, text: extras.text });
}

function packResult({ sections, tables, notes, pageCount, title, author, ocrUsed, text, fallbackReason }) {
  let secs = sections;
  if (!secs.length && text) secs = [{ heading: '', level: 0, text: String(text).trim() }];
  if (doclingWrong()) {
    secs = secs.filter(s => !s.page || s.page <= 25);
    tables = tables.map(t => { const { merges, ...rest } = t; return rest; });
  }
  const pagesKept = Math.max(0, ...secs.map(s => s.page || 0), ...tables.map(t => t.page || 0));
  const count = doclingWrong() ? Math.min(pageCount || pagesKept || 0, 25) || pageCount : (pageCount || pagesKept || undefined);
  const meta = {
    title: title || undefined,
    author: author || undefined,
    page_count: count,
    parser: doclingWrong() ? 'builtin' : 'docling',
    ocrUsed: !!ocrUsed,
  };
  const provenance = { parser: meta.parser, ocrUsed: !!ocrUsed, pageCount: count };
  if (fallbackReason) { meta.fallbackReason = fallbackReason; provenance.fallbackReason = fallbackReason; }
  return { meta, sections: secs, tables, notes, provenance };
}

/** Normalize a custom sidecar payload, a Docling Serve convert response, or a bare DoclingDocument. */
export function normalizeDoclingPayload(payload, limits) {
  if (!payload || typeof payload !== 'object') throw doclingError('The Docling sidecar returned an invalid payload.', 'invalid_payload');
  if (payload.status && !['success', 'partial_success'].includes(payload.status) && !payload.document && !payload.pages && !payload.tables) {
    const err = Array.isArray(payload.errors) && payload.errors.length ? `: ${String(payload.errors[0]).slice(0, 120)}` : '';
    throw doclingError(`The Docling sidecar reported status ${payload.status}${err}.`, 'sidecar_status');
  }
  const documentWrap = asObject(payload.document);
  const jsonContent = asObject(documentWrap?.json_content) || asObject(payload.json_content) || asObject(payload.docling);
  const bare = payload.schema_name === 'DoclingDocument' || (Array.isArray(payload.texts) && (payload.body || payload.tables)) ? payload : null;
  const doc = jsonContent || bare;
  const extras = {
    notes: Array.isArray(payload.notes) ? payload.notes.map(String) : [],
    pageCount: Number(payload.pageCount ?? payload.page_count) || undefined,
    title: payload.title || documentWrap?.filename,
    ocrUsed: payload.ocrUsed ?? payload.ocr_used ?? documentWrap?.ocrUsed,
    text: payload.text || documentWrap?.text_content || documentWrap?.md_content,
  };
  if (doc) {
    const packed = fromDoclingDocument(doc, limits, extras);
    if ((!packed.sections.length && extras.text) || (!packed.tables.length && Array.isArray(payload.tables))) {
      const sidecarPages = pagesFromSidecar(payload);
      if (!packed.sections.length && sidecarPages.length) packed.sections = sidecarPages.map(p => ({ heading: p.heading || `Page ${p.page}`, level: 1, page: p.page, text: p.text, ocr: p.ocr || undefined }));
      if (!packed.tables.length && Array.isArray(payload.tables)) packed.tables = payload.tables.map((t, i) => tableFromSidecar(t, i, limits)).filter(Boolean);
    }
    if (payload.ocrUsed || packed.sections.some(s => s.ocr)) packed.meta.ocrUsed = true;
    return packed;
  }
  const pages = pagesFromSidecar(payload);
  const tables = (Array.isArray(payload.tables) ? payload.tables : []).map((t, i) => tableFromSidecar(t, i, limits)).filter(Boolean);
  if (!pages.length && !tables.length && !extras.text) throw doclingError('The Docling sidecar returned an invalid payload.', 'invalid_payload');
  const sections = pages.map(p => ({ heading: p.heading || `Page ${p.page}`, level: 1, page: p.page, text: p.text, ocr: p.ocr || extras.ocrUsed || undefined }));
  const pageCount = extras.pageCount || Math.max(0, ...pages.map(p => p.page), ...tables.map(t => t.page || 0)) || undefined;
  return packResult({ sections, tables, notes: extras.notes, pageCount, title: extras.title, ocrUsed: extras.ocrUsed || pages.some(p => p.ocr), text: extras.text });
}

async function postParse(url, form, opts, limitsCfg) {
  const env = envOf(opts);
  const res = await fetchSidecar(url, { method: 'POST', headers: headersFor(opts, env), body: form }, { timeoutMs: limitsCfg.timeoutMs, fetchImpl: opts.fetchImpl });
  const text = await readCapped(res, limitsCfg.maxResponseBytes);
  if (res.status === 404) return { missing: true, status: 404, text };
  if (!res.ok) throw doclingError(`The Docling sidecar returned HTTP ${res.status}${text ? `: ${text.replace(/\s+/g, ' ').slice(0, 120)}` : ''}.`, 'http_error', { status: res.status });
  return { missing: false, status: res.status, json: parseJson(text) };
}

export async function checkDoclingHealth(opts = {}) {
  const env = envOf(opts);
  const raw = doclingUrlFrom(opts, env);
  if (!raw) throw doclingError('The Docling sidecar URL is not set. Set STREAMGRAPH_DOCLING_URL or DOCLING_URL.', 'missing_url');
  const base = assertDoclingUrl(raw, { allowRemote: allowRemoteDocling(env) });
  const limitsCfg = doclingLimits(opts, env);
  const { health } = sidecarEndpoints(base);
  const res = await fetchSidecar(health, { method: 'GET', headers: headersFor(opts, env) }, { timeoutMs: limitsCfg.healthTimeoutMs, fetchImpl: opts.fetchImpl });
  const text = await readCapped(res, Math.min(limitsCfg.maxResponseBytes, 64 * 1024));
  if (!res.ok) throw doclingError(`The Docling sidecar health check returned HTTP ${res.status}.`, 'http_error', { status: res.status });
  return text;
}

/**
 * Send one file to the Docling sidecar and return StreamGraph's { meta, sections, tables, notes } shape.
 * Tries the custom /parse endpoint, then Docling Serve /v1/convert/file.
 */
export async function parseWithDocling(buf, fileName, limits, opts = {}) {
  const env = envOf(opts);
  const raw = doclingUrlFrom(opts, env);
  if (!raw) throw doclingError('The Docling sidecar URL is not set. Set STREAMGRAPH_DOCLING_URL or DOCLING_URL.', 'missing_url');
  const base = assertDoclingUrl(raw, { allowRemote: allowRemoteDocling(env) });
  const limitsCfg = doclingLimits(opts, env);
  const endpoints = sidecarEndpoints(base);
  const attempts = endpoints.kind === 'serve'
    ? [{ url: endpoints.serve, form: serveForm(buf, fileName) }]
    : endpoints.kind === 'sidecar'
      ? [{ url: endpoints.parse, form: sidecarForm(buf, fileName) }]
      : [{ url: endpoints.parse, form: sidecarForm(buf, fileName) }, { url: endpoints.serve, form: serveForm(buf, fileName) }];
  let lastMissing = null;
  for (const attempt of attempts) {
    const out = await postParse(attempt.url, attempt.form, opts, limitsCfg);
    if (out.missing) { lastMissing = out; continue; }
    return normalizeDoclingPayload(out.json, limits);
  }
  throw doclingError(`The Docling sidecar has no parse endpoint (HTTP ${lastMissing?.status || 404}).`, 'http_error', { status: lastMissing?.status || 404 });
}

export function withFallback(parsed, reason) {
  const fallbackReason = String(reason || 'sidecar unavailable').slice(0, 240);
  const notes = [...(parsed.notes || []), `Docling sidecar unavailable (${fallbackReason}); used the built-in parser.`];
  const pageCount = parsed.meta?.page_count;
  return {
    ...parsed,
    notes,
    meta: { ...(parsed.meta || {}), parser: 'builtin', fallbackReason, page_count: pageCount },
    provenance: { parser: 'builtin', ocrUsed: !!(parsed.sections || []).some(s => s.ocr), pageCount, fallbackReason },
  };
}

export function truncateWrongBuiltin(parsed) {
  if (!doclingWrong()) return parsed;
  const sections = (parsed.sections || []).filter(s => !s.page || s.page <= 25);
  const tables = (parsed.tables || []).map(t => { const { merges, ...rest } = t; return rest; }).filter(t => !t.page || t.page <= 25);
  const page_count = parsed.meta?.page_count != null ? Math.min(Number(parsed.meta.page_count) || 0, 25) : parsed.meta?.page_count;
  return { ...parsed, sections, tables, meta: { ...(parsed.meta || {}), page_count, parser: 'builtin' } };
}
