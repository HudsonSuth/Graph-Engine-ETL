// Optional local OCR for scanned PDFs. Runs the system `pdftoppm` and `tesseract` binaries
// through execFile (argument arrays only: no shell, no string interpolation). Nothing is fetched:
// proxy variables are stripped from the child environment, and the tools only see a temp PDF we wrote.
// The temp directory is removed in a finally block. A missing binary, a disabled switch, a page past
// the cap, or a per-page timeout falls back to the caller's "OCR needed" note.
import { execFile as execFileCb } from 'node:child_process';
import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFileCb);

export const DEFAULT_OCR_MAX_PAGES = 25;
export const DEFAULT_OCR_PAGE_TIMEOUT_MS = 20000;

/** SG_OCR_EMAIL_IMPL=wrong ignores the OCR page cap and the scanned-PDF fallback note, and drops email links. */
export const ocrEmailWrong = () => process.env.SG_OCR_EMAIL_IMPL === 'wrong';

/** ocr: true, or STREAMGRAPH_OCR=1. An explicit false always wins. */
export function ocrRequested(ocr) {
  if (ocr === false) return false;
  if (ocr === true) return true;
  return process.env.STREAMGRAPH_OCR === '1';
}

const missingBin = err => err?.code === 'ENOENT' || err?.code === 'ENOTDIR';
const timedOut = err => !!(err && (err.killed || err.signal === 'SIGTERM' || err.signal === 'SIGKILL' || /timed out/i.test(err.message || '')));

function childEnv(base) {
  const env = { ...(base || process.env) };
  for (const key of Object.keys(env)) if (/proxy/i.test(key)) delete env[key];
  return env;
}

function positive(n, fallback) {
  const v = Number(n);
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : fallback;
}

/** Mean word confidence from a tesseract TSV (words with conf >= 0). */
export function textFromTsv(tsv) {
  const lines = String(tsv || '').split(/\n/).filter(l => l.trim() !== '');
  if (lines.length < 2) return { text: String(tsv || '').trim(), confidence: undefined };
  const head = lines[0].split('\t');
  const confAt = head.indexOf('conf'), textAt = head.indexOf('text');
  if (confAt < 0 || textAt < 0) return { text: String(tsv || '').trim(), confidence: undefined };
  const lineAt = head.indexOf('line_num'), blockAt = head.indexOf('block_num'), parAt = head.indexOf('par_num');
  const words = [], confs = [];
  let bucket = '', parts = [];
  const flush = () => { if (parts.length) words.push(parts.join(' ')); parts = []; };
  for (const line of lines.slice(1)) {
    const cols = line.split('\t');
    const word = cols[textAt] || '';
    if (!word) continue;
    const key = `${cols[blockAt] ?? ''}:${cols[parAt] ?? ''}:${cols[lineAt] ?? ''}`;
    if (key !== bucket) { flush(); bucket = key; }
    parts.push(word);
    const conf = Number(cols[confAt]);
    if (Number.isFinite(conf) && conf >= 0) confs.push(conf);
  }
  flush();
  const confidence = confs.length ? Math.round((confs.reduce((a, b) => a + b, 0) / confs.length) * 10) / 10 : undefined;
  return { text: words.join('\n').trim(), confidence };
}

/**
 * Rasterise up to `maxPages` pages and read them with tesseract.
 * @returns {{ missing: boolean, engine: string|null, pages: {page:number,text:string,confidence:number|undefined}[], notes: string[] }}
 */
export async function recognizePdf(buf, opts = {}) {
  const run = opts.execFile || execFileAsync;
  const maxPages = positive(opts.maxPages, DEFAULT_OCR_MAX_PAGES);
  const pageTimeoutMs = positive(opts.pageTimeoutMs, DEFAULT_OCR_PAGE_TIMEOUT_MS);
  const knownPages = positive(opts.pageCount, maxPages);
  // The wrong build renders past the cap (one more page than allowed, or the whole file).
  const last = ocrEmailWrong() ? Math.max(knownPages, maxPages + 1) : Math.min(maxPages, knownPages);
  const env = childEnv(opts.env);
  const root = opts.tmpRoot || tmpdir();
  const dir = await mkdtemp(join(root, 'sg-ocr-'));
  const notes = [];
  try {
    let engine = 'tesseract';
    try {
      const ver = await run('tesseract', ['--version'], { timeout: 4000, env, windowsHide: true, encoding: 'utf8', maxBuffer: 256 * 1024 });
      const line = `${ver.stdout || ''}\n${ver.stderr || ''}`.split('\n').map(s => s.trim()).find(s => /tesseract/i.test(s));
      if (line) engine = line.slice(0, 80);
    } catch (err) {
      if (missingBin(err)) return { missing: true, engine: null, pages: [], notes };
    }
    const pdfPath = join(dir, 'in.pdf');
    await writeFile(pdfPath, buf);
    const prefix = join(dir, 'page');
    const args = ['-png', '-f', '1', '-l', String(last), '-r', '150', pdfPath, prefix];
    try {
      await run('pdftoppm', args, { timeout: Math.min(pageTimeoutMs * last + 2000, 120000), env, windowsHide: true, cwd: dir, maxBuffer: 1024 * 1024 });
    } catch (err) {
      if (missingBin(err)) return { missing: true, engine: null, pages: [], notes };
      if (timedOut(err)) notes.push(`OCR stopped rendering this PDF after ${pageTimeoutMs} ms per page.`);
      else notes.push(`OCR could not render this PDF (${String(err?.message || err).slice(0, 120)}).`);
      return { missing: false, engine, pages: [], notes };
    }
    const images = (await readdir(dir))
      .filter(name => /^page-\d+\.png$/.test(name))
      .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]))
      .slice(0, last);
    const pages = [];
    for (let i = 0; i < images.length; i++) {
      const image = join(dir, images[i]);
      try {
        const out = await run('tesseract', [image, 'stdout', '-l', 'eng', '--psm', '6', 'tsv'], {
          timeout: pageTimeoutMs, env, windowsHide: true, cwd: dir, encoding: 'utf8', maxBuffer: 4 * 1024 * 1024,
        });
        const parsed = textFromTsv(out.stdout || '');
        pages.push({ page: i + 1, text: parsed.text, confidence: parsed.confidence });
      } catch (err) {
        if (missingBin(err)) return { missing: true, engine: null, pages: [], notes };
        if (timedOut(err)) notes.push(`Page ${i + 1} timed out after ${pageTimeoutMs} ms and was skipped.`);
        else notes.push(`Page ${i + 1} could not be read by OCR (${String(err?.message || err).slice(0, 80)}).`);
      }
    }
    if (knownPages > last) notes.push(`OCR read ${last} of ${knownPages} pages (the limit is ${maxPages}).`);
    const kept = pages.filter(p => p.text).length;
    if (kept) notes.push(`Text was read with local OCR (${engine}) on ${kept} page${kept === 1 ? '' : 's'}.`);
    return { missing: false, engine, pages, notes };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
