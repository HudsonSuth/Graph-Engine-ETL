// Reads one document into a common shape: { meta, sections, tables, notes }.
// Files are treated as untrusted: the type is checked against the content, sizes and pages are limited,
// nothing inside a file is run or fetched.
// Optional Docling sidecar: parser 'builtin' (default), 'docling', or 'auto'. See src/documents/docling.js.
import { readFile, stat, readdir } from 'node:fs/promises';
import { join, extname, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { readPdf } from './pdf.js';
import { readDocx } from './docx.js';
import { readWorkbook, readCsvFile } from './sheet.js';
import { docError, mb, limitsFrom } from './limits.js';
import { readText, TEXT_TYPES, fullText } from './text.js';
import { readEmail } from './email.js';
import {
  DOCLING_RICH_TYPES, isDoclingRich, resolveParser, extraTypesEnabled, parseWithDocling,
  withFallback, doclingWrong, truncateWrongBuiltin, doclingUrlFrom,
} from './docling.js';

export const DOC_TYPES = { '.pdf': 'PDF', '.docx': 'Word', '.xlsx': 'Excel', '.xls': 'Excel 97-2003', '.csv': 'CSV', '.eml': 'Email' };
export { DOCLING_RICH_TYPES, resolveParser };
const MACRO = new Set(['.docm', '.dotm', '.xlsm', '.xltm', '.xlam', '.xlsb']);
const magic = (b, ...bytes) => bytes.every((x, i) => b[i] === x);
export { limitsFrom, TEXT_TYPES, fullText };
const known = (ext, text, extra) => !!DOC_TYPES[ext] || (!!text && !!TEXT_TYPES[ext]) || (!!extra && isDoclingRich(ext));

function looksLikeHtml(buf) {
  if (buf.subarray(0, 8192).includes(0)) return false;
  const head = buf.subarray(0, 512).toString('utf8').trim().toLowerCase();
  return head.startsWith('<!doctype html') || head.startsWith('<html') || head.includes('<html');
}
function looksLikeImage(buf, ext) {
  if (ext === '.png') return magic(buf, 0x89, 0x50, 0x4e, 0x47);
  if (ext === '.jpg' || ext === '.jpeg') return magic(buf, 0xff, 0xd8, 0xff);
  if (ext === '.gif') return magic(buf, 0x47, 0x49, 0x46);
  if (ext === '.bmp') return magic(buf, 0x42, 0x4d);
  if (ext === '.tif' || ext === '.tiff') return magic(buf, 0x49, 0x49, 0x2a, 0x00) || magic(buf, 0x4d, 0x4d, 0x00, 0x2a);
  if (ext === '.webp') return buf.length >= 12 && buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP';
  return false;
}

async function readBuiltin(buf, fileName, ext, limits, { text, ocr, ocrOptions }) {
  const zipped = magic(buf, 0x50, 0x4b, 0x03, 0x04), ole = magic(buf, 0xd0, 0xcf, 0x11, 0xe0);
  switch (ext) {
    case '.pdf': if (!buf.subarray(0, 1024).toString('latin1').includes('%PDF-')) throw docError('This file is named .pdf but is not a PDF.'); return readPdf(buf, limits, { ocr, ocrOptions });
    case '.docx': if (!zipped) throw docError(ole ? 'This is an old-style Word file (.doc) or is encrypted. Save it as .docx.' : 'This file is named .docx but is not a Word document.'); return readDocx(buf, limits);
    case '.xlsx': if (!zipped) throw docError(ole ? 'This workbook is encrypted or in the old .xls format. Save it as .xlsx.' : 'This file is named .xlsx but is not an Excel workbook.'); return readWorkbook(buf, 'xlsx', limits);
    case '.xls': if (!ole) throw docError('This file is named .xls but is not an Excel 97-2003 workbook.'); return readWorkbook(buf, 'xls', limits);
    case '.csv': return readCsvFile(buf, fileName, limits);
    case '.eml': return readEmail(buf, limits);
    default: return readText(buf, ext, limits);
  }
}

function assertRichMagic(buf, ext) {
  const zipped = magic(buf, 0x50, 0x4b, 0x03, 0x04);
  if (ext === '.pdf' && !buf.subarray(0, 1024).toString('latin1').includes('%PDF-')) throw docError('This file is named .pdf but is not a PDF.');
  if (ext === '.docx' && !zipped) throw docError('This file is named .docx but is not a Word document.');
  if (ext === '.pptx' && !zipped) throw docError('This file is named .pptx but is not a PowerPoint document.');
  if ((ext === '.html' || ext === '.htm') && !looksLikeHtml(buf)) throw docError('This file is named HTML but does not look like HTML.');
  if (DOCLING_RICH_TYPES[ext] === 'Image' && !looksLikeImage(buf, ext)) throw docError(`This file is named ${ext} but is not a ${ext.slice(1).toUpperCase()} image.`);
}

/**
 * opts.text: also read .txt and .md (opt-in, phase L2). .eml is always read. opts.ocr: local OCR for scanned PDFs.
 * opts.parser: 'builtin' | 'docling' | 'auto'. Unset uses STREAMGRAPH_DOCLING_PARSER, or auto when a Docling URL is set.
 */
export async function readDocument(buf, fileName, limitsIn, opts = {}) {
  const { text = false, ocr, ocrOptions } = opts;
  const limits = limitsFrom(limitsIn), ext = extname(fileName).toLowerCase();
  const parser = resolveParser(opts);
  const extra = extraTypesEnabled(opts) || parser === 'docling';
  if (MACRO.has(ext)) throw docError('Macro-enabled and binary Office files (.docm, .xlsm, .xlsb) are not read. Save it as .docx or .xlsx.');
  if (!known(ext, text, extra)) throw docError(`${ext || 'Files without an extension'} files are not supported. Use PDF, Word (.docx), Excel (.xlsx, .xls), CSV or email (.eml).`);
  if (buf.length > limits.maxFileBytes) throw docError(`This file is ${mb(buf.length)}; the limit is ${mb(limits.maxFileBytes)}.`);
  if (!buf.length) throw docError('This file is empty.');

  const builtinKnown = known(ext, text, false);
  const rich = isDoclingRich(ext);
  const readBuilt = async () => {
    if (!builtinKnown) throw docError(`${ext} files need the Docling sidecar.`);
    return readBuiltin(buf, fileName, ext, limits, { text, ocr, ocrOptions });
  };

  // Wrong build: skip the sidecar, drop merge metadata, and keep the 25-page OCR-style cap.
  if (doclingWrong() && parser !== 'builtin') return truncateWrongBuiltin(await readBuilt());

  if (parser === 'builtin' || !rich) return readBuilt();

  assertRichMagic(buf, ext);

  if (parser === 'docling') return parseWithDocling(buf, fileName, limits, opts);

  // auto: try Docling when a URL is configured; otherwise stay on the built-in parser.
  if (!doclingUrlFrom(opts)) return readBuilt();
  try {
    return await parseWithDocling(buf, fileName, limits, opts);
  } catch (err) {
    if (!builtinKnown) throw err;
    return withFallback(await readBuilt(), err.message);
  }
}

// Supported files in a folder (and sub-folders, up to 3 levels). Hidden files and Office lock files (~$x.docx) are skipped.
export async function listDocuments(folder, limitsIn, { text = false, parser, doclingUrl } = {}) {
  const limits = limitsFrom(limitsIn), out = [], skipped = [];
  const extra = extraTypesEnabled({ parser, doclingUrl });
  let st;
  try { st = await stat(folder); } catch { throw docError(`We couldn't find the folder "${folder}".`); }
  if (!st.isDirectory()) throw docError(`"${folder}" is a file, not a folder. Pick the folder that holds your documents.`);
  const walk = async (dir, depth) => {
    for (const d of (await readdir(dir, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
      if (d.name.startsWith('.') || d.name.startsWith('~$')) continue;
      const p = join(dir, d.name);
      if (d.isDirectory()) { if (depth < 3) await walk(p, depth + 1); continue; }
      if (!d.isFile()) continue; // symlinks and devices are not followed
      const ext = extname(d.name).toLowerCase();
      if (!known(ext, text, extra) && !MACRO.has(ext)) { skipped.push(d.name); continue; }
      if (out.length >= limits.maxFiles) throw docError(`This folder has more than ${limits.maxFiles} documents. Pick a smaller folder.`);
      out.push({ path: p, rel: relative(folder, p).split(sep).join('/'), name: d.name, ext });
    }
  };
  await walk(folder, 0);
  return { files: out, skipped };
}

export async function fingerprint(path) { const s = await stat(path); return { size: s.size, mtimeMs: s.mtimeMs, modified_at: s.mtime.toISOString() }; }
export const sha256 = buf => createHash('sha256').update(buf).digest('hex');
export async function readFileLimited(path, limitsIn) {
  const limits = limitsFrom(limitsIn), s = await stat(path);
  if (s.size > limits.maxFileBytes) throw docError(`This file is ${mb(s.size)}; the limit is ${mb(limits.maxFileBytes)}.`);
  return readFile(path);
}
