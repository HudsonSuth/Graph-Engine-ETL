// RFC 5322 / MIME reader for .eml. Pure JavaScript: header unfolding, encoded-words, multipart
// boundaries, quoted-printable and base64. HTML becomes plain text by deleting tags, scripts and
// styles. No URL is fetched, no script is run, and attachment bytes are counted then dropped.
import { docError } from './limits.js';

const MAX_HEADER_CHARS = 1_000_000;
const MAX_PARTS = 200;
const MAX_DEPTH = 8;

function cap(text, limits, notes) {
  if (text.length <= limits.maxTextChars) return text;
  notes.push(`Only the first ${limits.maxTextChars} characters of text were kept.`);
  return text.slice(0, limits.maxTextChars);
}

function decodeQuotedPrintable(s) {
  const src = String(s).replace(/=\n/g, '');
  const bytes = [];
  for (let i = 0; i < src.length; i++) {
    if (src[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(src.slice(i + 1, i + 3))) {
      bytes.push(parseInt(src.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      const c = src.charCodeAt(i);
      if (c <= 255) bytes.push(c);
    }
  }
  return Buffer.from(bytes);
}

function decodeCharset(buf, charset) {
  const cs = String(charset || 'utf-8').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (cs === 'iso88591' || cs === 'latin1' || cs === 'usascii' || cs === 'ascii') return buf.toString('latin1');
  return buf.toString('utf8');
}

function decodeEncodedWord(charset, enc, data) {
  let buf;
  if (String(enc).toLowerCase() === 'b') buf = Buffer.from(data, 'base64');
  else buf = decodeQuotedPrintable(String(data).replace(/_/g, ' '));
  return decodeCharset(buf, charset);
}

/** RFC 2047 encoded-words. Whitespace between adjacent encoded-words is removed. */
export function decodeEncodedWords(s) {
  return String(s).replace(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=(\s*=\?[^?]+\?[BbQq]\?[^?]*\?=)*/g, run => {
    const words = [...run.matchAll(/=\?([^?]+)\?([BbQq])\?([^?]*)\?=/g)];
    return words.map(m => decodeEncodedWord(m[1], m[2], m[3])).join('');
  });
}

function parseHeaders(block) {
  if (block.length > MAX_HEADER_CHARS) throw docError("This email's headers are too large to read.");
  const h = {};
  for (const line of block.replace(/\n[ \t]+/g, ' ').split('\n')) {
    const m = /^([\w-]+):\s*(.*)$/.exec(line);
    if (m) h[m[1].toLowerCase()] ??= decodeEncodedWords(m[2].trim());
  }
  return h;
}

function charsetOf(ct) {
  const m = /charset\s*=\s*"?([^";]+)"?/i.exec(ct || '');
  return m ? m[1].trim() : 'utf-8';
}

function mimeType(ct) {
  return String(ct || 'application/octet-stream').split(';')[0].trim().toLowerCase() || 'application/octet-stream';
}

function boundaryOf(ct) {
  const m = /boundary\s*=\s*(?:"([^"]+)"|([^";\s]+))/i.exec(ct || '');
  const b = (m?.[1] ?? m?.[2] ?? '').trim();
  if (!b || b.length > 200 || /[\s\r\n]/.test(b)) return '';
  return b;
}

function param(header, name) {
  const star = new RegExp(`${name}\\*\\s*=\\s*([^']*)''([^;]+)`, 'i').exec(header || '');
  if (star) { try { return decodeURIComponent(star[2].trim()); } catch { return star[2].trim(); } }
  const quoted = new RegExp(`${name}\\s*=\\s*"([^"]*)"`, 'i').exec(header || '');
  if (quoted) return quoted[1];
  const bare = new RegExp(`${name}\\s*=\\s*([^;\\s]+)`, 'i').exec(header || '');
  return bare ? bare[1].trim() : '';
}

function filenameOf(headers) {
  const disp = headers['content-disposition'] || '', ct = headers['content-type'] || '';
  return param(disp, 'filename') || param(ct, 'name') || 'attachment';
}

function splitCommas(s) {
  const out = [];
  let cur = '', quote = false;
  for (const c of s) {
    if (c === '"') quote = !quote;
    if (c === ',' && !quote) { out.push(cur); cur = ''; }
    else cur += c;
  }
  if (cur.trim()) out.push(cur);
  return out;
}

/** Display name and address. Quoted commas stay inside one address. */
export function parseAddressList(value) {
  if (!value) return [];
  const out = [];
  for (const part of splitCommas(decodeEncodedWords(String(value)))) {
    const p = part.trim();
    if (!p) continue;
    const angle = /^(.*)<([^<>]+)>\s*$/.exec(p);
    if (angle) {
      const name = angle[1].trim().replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"').trim();
      const address = angle[2].trim();
      if (address) out.push({ name: name || undefined, address });
    } else out.push({ address: p.replace(/^mailto:/i, '').trim() });
  }
  return out.filter(a => a.address);
}

/** Message-ids without the surrounding angle brackets. */
export function messageIds(value) {
  if (!value) return [];
  const angled = [...String(value).matchAll(/<([^<>]+)>/g)].map(m => m[1].trim()).filter(Boolean);
  if (angled.length) return angled;
  return String(value).split(/\s+/).map(s => s.replace(/^<|>$/g, '').trim()).filter(Boolean);
}

function decodeTransfer(body, enc, charset) {
  const e = String(enc || '').toLowerCase().trim();
  if (e === 'base64') return decodeCharset(Buffer.from(String(body).replace(/\s+/g, ''), 'base64'), charset);
  if (e === 'quoted-printable') return decodeCharset(decodeQuotedPrintable(body), charset);
  return decodeCharset(Buffer.from(String(body), 'utf8'), charset);
}

function decodedSize(body, enc) {
  const e = String(enc || '').toLowerCase().trim();
  if (e === 'base64') {
    const compact = String(body).replace(/\s+/g, '').replace(/=+$/, '');
    return Math.floor(compact.length * 3 / 4);
  }
  if (e === 'quoted-printable') return decodeQuotedPrintable(body).length;
  return Buffer.byteLength(String(body));
}

/** HTML to text. Tags, scripts and styles are deleted. Nothing is requested. */
export function htmlToText(html) {
  let s = String(html);
  s = s.replace(/<!--[\s\S]*?-->/g, ' ');
  let prev;
  do { prev = s; s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, ' '); } while (s !== prev);
  do { prev = s; s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, ' '); } while (s !== prev);
  s = s.replace(/<script\b[^>]*>/gi, ' ').replace(/<style\b[^>]*>/gi, ' ');
  s = s.replace(/<[^>]+>/g, ' ');
  s = s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, ent) => {
    const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
    if (ent[0] === '#') {
      const cp = ent[1] === 'x' || ent[1] === 'X' ? parseInt(ent.slice(2), 16) : parseInt(ent.slice(1), 10);
      if (!Number.isInteger(cp) || cp < 0 || cp > 0x10ffff) return all;
      try { return String.fromCodePoint(cp); } catch { return all; }
    }
    return named[ent.toLowerCase()] ?? all;
  });
  return s.replace(/[ \t]+\n/g, '\n').replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

function splitParts(body, boundary) {
  const start = `--${boundary}`, end = `--${boundary}--`;
  const parts = [];
  let cur = null;
  for (const raw of String(body).split('\n')) {
    const line = raw.trimEnd();
    if (line === end) { if (cur) parts.push(cur.join('\n')); cur = null; break; }
    if (line === start) { if (cur) parts.push(cur.join('\n')); cur = []; continue; }
    if (cur) cur.push(raw);
  }
  if (cur) parts.push(cur.join('\n'));
  return parts;
}

function walk(headers, body, acc, depth) {
  if (depth > MAX_DEPTH) throw docError('This email is nested too deeply to read safely.');
  const ct = headers['content-type'] || 'text/plain';
  if (/^multipart\//i.test(ct)) {
    const boundary = boundaryOf(ct);
    if (!boundary) throw docError('This email is multipart but its boundary is not usable.');
    for (const part of splitParts(body, boundary)) {
      acc.parts += 1;
      if (acc.parts > MAX_PARTS) throw docError('This email has too many parts to read safely.');
      const sep = part.indexOf('\n\n');
      const head = parseHeaders(sep < 0 ? part.trim() : part.slice(0, sep));
      const rest = sep < 0 ? '' : part.slice(sep + 2);
      walk(head, rest, acc, depth + 1);
    }
    return;
  }
  const type = mimeType(ct);
  const disp = headers['content-disposition'] || '';
  const enc = headers['content-transfer-encoding'] || '';
  if (/attachment/i.test(disp) || (!type.startsWith('text/') && type !== 'message/rfc822')) {
    acc.attachments.push({ filename: filenameOf(headers), contentType: type, size: decodedSize(body, enc) });
    return;
  }
  if (type === 'text/plain' && acc.plain == null) acc.plain = decodeTransfer(body, enc, charsetOf(ct));
  else if (type === 'text/html' && acc.html == null) acc.html = decodeTransfer(body, enc, charsetOf(ct));
  else acc.skipped += 1;
}

function asText(buf) {
  if (buf.includes(0)) throw docError('This file looks binary, not text.');
  let s = buf.toString('utf8');
  if (s.charCodeAt(0) === 0xfeff) s = s.slice(1);
  return s.replace(/\r\n?/g, '\n');
}

/** One .eml buffer -> the common reader shape, plus `email` (people, ids, attachment metadata). */
export function readEmail(buf, limits) {
  const notes = [];
  const raw = asText(buf);
  const sep = raw.indexOf('\n\n');
  const headers = parseHeaders(sep < 0 ? raw : raw.slice(0, sep));
  if (!headers.from && !headers.subject && !headers.date) throw docError('This file is named .eml but has no email headers (From, Subject or Date).');
  const body = sep < 0 ? '' : raw.slice(sep + 2);
  const acc = { plain: null, html: null, attachments: [], skipped: 0, parts: 0 };
  const top = headers['content-type'] || 'text/plain';
  if (/^multipart\//i.test(top)) walk(headers, body, acc, 0);
  else walk(headers, body, acc, 1);
  let text = '';
  if (acc.plain != null) {
    text = acc.plain.trim();
    if (acc.html != null) acc.skipped += 1;
  } else if (acc.html != null) {
    text = htmlToText(acc.html);
    notes.push('HTML in this email was turned into plain text. Links, images and scripts were not opened or run.');
  }
  if (acc.skipped) notes.push(`${acc.skipped} other part${acc.skipped === 1 ? '' : 's'} of this email (HTML or attachments) ${acc.skipped === 1 ? 'was' : 'were'} not read.`);
  if (acc.attachments.length) {
    const n = acc.attachments.length;
    notes.push(`${n} attachment${n === 1 ? '' : 's'} ${n === 1 ? 'was' : 'were'} recorded by name and size and not opened.`);
  }
  text = cap(text, limits, notes);
  const ids = messageIds(headers['message-id']);
  const reply = messageIds(headers['in-reply-to']);
  const references = messageIds(headers.references);
  const meta = Object.fromEntries(Object.entries({
    title: headers.subject, subject: headers.subject, from: headers.from, to: headers.to, cc: headers.cc, date: headers.date,
  }).filter(([, v]) => v));
  const email = {
    messageId: ids[0] || undefined,
    inReplyTo: reply[0] || undefined,
    references,
    from: parseAddressList(headers.from),
    to: parseAddressList(headers.to),
    cc: parseAddressList(headers.cc),
    bcc: parseAddressList(headers.bcc),
    attachments: acc.attachments,
  };
  return { meta, sections: [{ heading: headers.subject || '', level: 0, text }], tables: [], notes, email };
}
