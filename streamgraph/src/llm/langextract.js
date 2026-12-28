// Optional LangExtract sidecar client. The built-in llm_extract path stays the default and never
// calls this module unless a LangExtract URL is configured or the caller asks for extractor
// "langextract" or "auto". LangExtract itself is Apache-2.0 and runs as a separate Python process.
// This file only speaks HTTP (fetch, no shell, no native addons). Redirects are refused.
// The URL must be http or https.
const LOOPBACK = new Set(['127.0.0.1', 'localhost', '::1']);
const EXTRACTORS = new Set(['builtin', 'langextract', 'auto']);
const ALIGNMENTS = new Set(['exact', 'fuzzy', 'unaligned']);

export const DEFAULT_LANGEXTRACT_TIMEOUT_MS = 60000;
export const DEFAULT_LANGEXTRACT_HEALTH_TIMEOUT_MS = 2500;
export const DEFAULT_LANGEXTRACT_MAX_BYTES = 8e6;
export const SNIPPET_RADIUS = 80;

/** LANGEXTRACT_IMPL=wrong drops spans and skips Node-side span validation. */
export const langextractWrong = () => process.env.LANGEXTRACT_IMPL === 'wrong';

export function langextractError(msg, code, extra = {}) {
  return Object.assign(new Error(msg), { code, friendly: true, ...extra });
}

function envOf(opts) { return opts?.env || process.env; }

function firstEnv(env, names) {
  for (const n of names) {
    const v = env?.[n];
    if (v != null && String(v).trim() !== '') return String(v).trim();
  }
  return '';
}

export function langextractUrlFrom(opts = {}, env = envOf(opts)) {
  const raw = opts.langextractUrl || opts.url || firstEnv(env, ['STREAMGRAPH_LANGEXTRACT_URL', 'LANGEXTRACT_URL']);
  return raw ? String(raw).trim() : '';
}

export function allowRemoteLangextract(env = process.env) {
  const v = env?.STREAMGRAPH_LANGEXTRACT_ALLOW_REMOTE ?? env?.LANGEXTRACT_ALLOW_REMOTE;
  return v === '1' || v === 'true';
}

function positive(n, fallback) {
  const v = Number(n);
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : fallback;
}

export function langextractLimits(opts = {}, env = envOf(opts)) {
  return {
    timeoutMs: positive(opts.timeoutMs ?? env.STREAMGRAPH_LANGEXTRACT_TIMEOUT_MS ?? env.LANGEXTRACT_TIMEOUT_MS, DEFAULT_LANGEXTRACT_TIMEOUT_MS),
    healthTimeoutMs: positive(opts.healthTimeoutMs ?? env.STREAMGRAPH_LANGEXTRACT_HEALTH_TIMEOUT_MS, DEFAULT_LANGEXTRACT_HEALTH_TIMEOUT_MS),
    maxResponseBytes: positive(opts.maxResponseBytes ?? env.STREAMGRAPH_LANGEXTRACT_MAX_BYTES ?? env.LANGEXTRACT_MAX_BYTES, DEFAULT_LANGEXTRACT_MAX_BYTES),
  };
}

/**
 * Accept only http(s) URLs. Userinfo is refused. Hosts other than loopback need
 * STREAMGRAPH_LANGEXTRACT_ALLOW_REMOTE=1, matching the Docling sidecar rule.
 */
export function assertLangextractUrl(raw, { allowRemote = false } = {}) {
  let url;
  try { url = new URL(String(raw || '')); }
  catch { throw langextractError('The LangExtract sidecar URL is not a URL.', 'bad_url'); }
  if (url.username || url.password) throw langextractError('The LangExtract sidecar URL must not contain a username or password. Set STREAMGRAPH_LANGEXTRACT_API_KEY in the environment.', 'password_in_url');
  if (url.protocol !== 'http:' && url.protocol !== 'https:') throw langextractError('The LangExtract sidecar URL must be http or https.', 'bad_url');
  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!allowRemote && !LOOPBACK.has(host)) throw langextractError('The LangExtract sidecar must be 127.0.0.1 or localhost unless STREAMGRAPH_LANGEXTRACT_ALLOW_REMOTE=1.', 'remote_url');
  return url;
}

/** extractor option, then STREAMGRAPH_LANGEXTRACT_EXTRACTOR / LANGEXTRACT_EXTRACTOR. Unset: auto when a URL is configured, else builtin. */
export function resolveExtractor(opts = {}, env = envOf(opts)) {
  const explicit = opts.extractor ?? firstEnv(env, ['STREAMGRAPH_LANGEXTRACT_EXTRACTOR', 'LANGEXTRACT_EXTRACTOR']);
  if (explicit != null && String(explicit).trim() !== '') {
    const p = String(explicit).trim().toLowerCase();
    if (!EXTRACTORS.has(p)) throw langextractError(`Unknown llm_extract extractor "${explicit}". Use builtin, langextract, or auto.`, 'bad_extractor');
    return p;
  }
  return langextractUrlFrom(opts, env) ? 'auto' : 'builtin';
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
  if (path.endsWith('/extract')) return { extract: base, health: joinPath(new URL(base.origin), '/health') };
  return { extract: joinPath(base, '/extract'), health: joinPath(base, '/health') };
}

function apiKey(opts, env) {
  return opts.apiKey || firstEnv(env, ['STREAMGRAPH_LANGEXTRACT_API_KEY', 'LANGEXTRACT_SIDECAR_API_KEY']);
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
    throw langextractError(`The LangExtract sidecar response is ${declared} bytes; the limit is ${maxBytes}.`, 'oversized_response');
  }
  if (!res.body) {
    const text = await res.text();
    if (Buffer.byteLength(text) > maxBytes) throw langextractError(`The LangExtract sidecar response is over the ${maxBytes} byte limit.`, 'oversized_response');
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
      throw langextractError(`The LangExtract sidecar response is over the ${maxBytes} byte limit.`, 'oversized_response');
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
    if (timedOut(err)) throw langextractError(`The LangExtract sidecar timed out after ${timeoutMs} ms.`, 'timeout');
    throw langextractError(`The LangExtract sidecar is unreachable (${String(err?.message || err).slice(0, 120)}).`, 'unreachable');
  }
}

function parseJson(text) {
  try { return JSON.parse(text); }
  catch { throw langextractError('The LangExtract sidecar did not return JSON.', 'malformed_json'); }
}

export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function asInt(v) {
  if (v == null || v === '') return null;
  const n = Number(v);
  return Number.isInteger(n) ? n : null;
}

function reportedAlignment(raw) {
  const s = String(raw || '').toLowerCase();
  if (s === 'match_exact' || s === 'exact') return 'exact';
  if (s === 'match_fuzzy' || s === 'fuzzy' || s === 'match_greater' || s === 'match_lesser') return 'fuzzy';
  if (s === 'unaligned' || s === 'none') return 'unaligned';
  return ALIGNMENTS.has(s) ? s : '';
}

/**
 * Check one sidecar span against the source text. Offsets must be in range and, for an exact
 * match, source.slice(start, end) must equal the quoted text. Mismatches become unaligned.
 * Offsets are never invented.
 */
export function validateSpan(source, span = {}) {
  const text = String(source ?? '');
  const quote = span.quote != null ? String(span.quote) : (span.text != null ? String(span.text) : '');
  const start = asInt(span.start ?? span.start_pos ?? span.char_interval?.start_pos);
  const end = asInt(span.end ?? span.end_pos ?? span.char_interval?.end_pos);
  const field = span.field || span.class || span.extraction_class || null;
  const claimed = reportedAlignment(span.alignment || span.alignment_status) || (start != null && end != null ? 'exact' : 'unaligned');
  const base = {
    field,
    class: span.class || span.extraction_class || field,
    text: span.text != null ? String(span.text) : quote,
    quote,
    start,
    end,
    alignment: 'unaligned',
    attributes: span.attributes && typeof span.attributes === 'object' ? span.attributes : undefined,
  };
  if (langextractWrong()) {
    return { ...base, start: null, end: null, quote: '', alignment: 'unaligned' };
  }
  if (start == null || end == null || start < 0 || end < start || end > text.length) {
    return { ...base, start: start == null ? null : start, end: end == null ? null : end, alignment: 'unaligned' };
  }
  const slice = text.slice(start, end);
  if (slice === quote || (quote === '' && slice === String(span.text || ''))) {
    const alignment = claimed === 'fuzzy' ? 'fuzzy' : 'exact';
    return { ...base, quote: slice, text: base.text || slice, alignment };
  }
  return { ...base, alignment: 'unaligned' };
}

export function snippetFor(source, span, radius = SNIPPET_RADIUS) {
  const text = String(source ?? '');
  if (span?.alignment === 'unaligned' || span?.start == null || span?.end == null) {
    const quote = span?.quote || span?.text || '';
    return { before: '', quote, after: '', html: escapeHtml(quote) };
  }
  const start = span.start, end = span.end;
  const before = text.slice(Math.max(0, start - radius), start);
  const quote = text.slice(start, end);
  const after = text.slice(end, Math.min(text.length, end + radius));
  return { before, quote, after, html: `${escapeHtml(before)}<mark>${escapeHtml(quote)}</mark>${escapeHtml(after)}` };
}

export function attachSnippets(source, spans) {
  return (spans || []).map(span => {
    const snippet = snippetFor(source, span);
    return { ...span, snippet: { before: snippet.before, quote: snippet.quote, after: snippet.after }, highlightHtml: snippet.html };
  });
}

function candidateList(payload) {
  if (Array.isArray(payload?.candidates)) return payload.candidates;
  if (Array.isArray(payload?.spans)) return payload.spans;
  if (Array.isArray(payload?.extractions)) return payload.extractions;
  return null;
}

function coerceValue(text, type) {
  if (type === 'number' || type === 'integer') {
    const n = Number(text);
    return Number.isFinite(n) ? n : text;
  }
  if (type === 'boolean') return /^(true|yes|1)$/i.test(String(text));
  return text;
}

/** Build schema-shaped fields from grounded candidates when the sidecar did not send fields. */
export function fieldsFromCandidates(schema, candidates) {
  const props = schema?.properties && typeof schema.properties === 'object' ? schema.properties : {};
  const out = {};
  for (const [name, spec] of Object.entries(props)) {
    const hits = (candidates || []).filter(c => (c.field || c.class) === name);
    if (!hits.length) continue;
    if (spec?.type === 'array') {
      if (spec.items?.type === 'object') {
        out[name] = hits.map(h => {
          const row = { ...(h.attributes && typeof h.attributes === 'object' ? h.attributes : {}) };
          const itemProps = spec.items.properties || {};
          if (itemProps.what && row.what == null) row.what = h.text;
          if (itemProps.text && row.text == null) row.text = h.text;
          if (itemProps.name && row.name == null) row.name = h.text;
          if (itemProps.value && row.value == null) row.value = h.text;
          if (!Object.keys(row).length) row.value = h.text;
          return row;
        });
      } else {
        out[name] = hits.map(h => coerceValue(h.text, spec.items?.type));
      }
    } else if (spec?.type === 'object') {
      out[name] = { ...(hits[0].attributes || {}), text: hits[0].text };
    } else {
      out[name] = coerceValue(hits[0].text, spec?.type);
    }
  }
  return out;
}

export function normalizeLangextractPayload(payload, source, schema) {
  if (!payload || typeof payload !== 'object') throw langextractError('The LangExtract sidecar returned an invalid payload.', 'invalid_payload');
  if (payload.status && !['success', 'ok'].includes(payload.status) && !payload.fields && !candidateList(payload)) {
    const err = Array.isArray(payload.errors) && payload.errors.length ? `: ${String(payload.errors[0]).slice(0, 120)}` : '';
    throw langextractError(`The LangExtract sidecar reported status ${payload.status}${err}.`, 'sidecar_status');
  }
  const raw = candidateList(payload);
  const fieldsIn = payload.fields && typeof payload.fields === 'object' && !Array.isArray(payload.fields) ? payload.fields : null;
  if (!raw && !fieldsIn) throw langextractError('The LangExtract sidecar returned an invalid payload.', 'invalid_payload');
  const spans = langextractWrong()
    ? []
    : (raw || []).map(c => validateSpan(source, c));
  const fields = fieldsIn || fieldsFromCandidates(schema, spans.length ? spans : (raw || []));
  if (!fields || typeof fields !== 'object') throw langextractError('The LangExtract sidecar returned an invalid payload.', 'invalid_payload');
  return {
    fields,
    spans: attachSnippets(source, spans),
    model: payload.model || payload.model_id || null,
    provider: payload.provider || null,
    extractor: 'langextract',
  };
}

async function getHealth(opts, limitsCfg) {
  const env = envOf(opts);
  const raw = langextractUrlFrom(opts, env);
  if (!raw) throw langextractError('The LangExtract sidecar URL is not set. Set STREAMGRAPH_LANGEXTRACT_URL or LANGEXTRACT_URL.', 'missing_url');
  const base = assertLangextractUrl(raw, { allowRemote: allowRemoteLangextract(env) });
  const { health } = sidecarEndpoints(base);
  const res = await fetchSidecar(health, { method: 'GET', headers: headersFor(opts, env) }, { timeoutMs: limitsCfg.healthTimeoutMs, fetchImpl: opts.fetchImpl });
  const text = await readCapped(res, Math.min(limitsCfg.maxResponseBytes, 64 * 1024));
  if (!res.ok) throw langextractError(`The LangExtract sidecar health check returned HTTP ${res.status}.`, 'http_error', { status: res.status });
  let json = {};
  try { json = text ? JSON.parse(text) : {}; } catch { json = {}; }
  if (json && json.ok === false) throw langextractError('The LangExtract sidecar health check reported not ok.', 'http_error', { status: res.status });
  return json;
}

export async function checkLangextractHealth(opts = {}) {
  return getHealth(opts, langextractLimits(opts, envOf(opts)));
}

/**
 * Send source text to the LangExtract sidecar and return validated fields plus spans.
 * Requires a healthy sidecar. Does not fabricate spans.
 */
export async function extractWithLangextract(text, schema, opts = {}) {
  const env = envOf(opts);
  const raw = langextractUrlFrom(opts, env);
  if (!raw) throw langextractError('The LangExtract sidecar URL is not set. Set STREAMGRAPH_LANGEXTRACT_URL or LANGEXTRACT_URL.', 'missing_url');
  const base = assertLangextractUrl(raw, { allowRemote: allowRemoteLangextract(env) });
  const limitsCfg = langextractLimits(opts, env);
  const health = await getHealth(opts, limitsCfg);
  const { extract } = sidecarEndpoints(base);
  const body = JSON.stringify({
    text: String(text ?? ''),
    schema: schema || null,
    instructions: opts.instructions || null,
    prompt: opts.prompt || null,
  });
  const res = await fetchSidecar(extract, {
    method: 'POST',
    headers: headersFor(opts, env, { 'content-type': 'application/json' }),
    body,
  }, { timeoutMs: limitsCfg.timeoutMs, fetchImpl: opts.fetchImpl });
  const rawText = await readCapped(res, limitsCfg.maxResponseBytes);
  if (!res.ok) throw langextractError(`The LangExtract sidecar returned HTTP ${res.status}${rawText ? `: ${rawText.replace(/\s+/g, ' ').slice(0, 120)}` : ''}.`, 'http_error', { status: res.status });
  const json = parseJson(rawText);
  const packed = normalizeLangextractPayload(json, String(text ?? ''), schema);
  packed.model = packed.model || health.model || null;
  packed.provider = packed.provider || health.provider || null;
  packed.health = health;
  return packed;
}

export function localityOfSidecar(health, url) {
  const provider = String(health?.provider || '').toLowerCase();
  if (provider === 'gemini' || provider === 'google' || health?.locality === 'remote') return 'remote';
  try {
    const host = new URL(String(url)).hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (!LOOPBACK.has(host)) return 'remote';
  } catch { return 'remote'; }
  return 'local';
}
