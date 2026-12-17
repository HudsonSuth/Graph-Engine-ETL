// Plain-text reader for .txt and .md (phase L2, opt-in with the documents source's `textFiles: true`).
// .eml is a first-class document type and is parsed in email.js (headers, MIME, no network).
// Same untrusted-file rules: size and text limits, nothing is run or fetched, and binary content named .txt is refused.
import { docError } from './limits.js';
import { readEmail } from './email.js';

export const TEXT_TYPES = { '.txt': 'Text', '.md': 'Markdown', '.eml': 'Email' };

function decodeText(buf) {
  if (buf.subarray(0, 8192).includes(0)) throw docError('This file looks binary, not text.');
  let s = buf.toString('utf8');
  if (s.charCodeAt(0) === 0xfeff) s = s.slice(1);
  return s.replace(/\r\n?/g, '\n');
}
function cap(text, limits, notes) {
  if (text.length <= limits.maxTextChars) return text;
  notes.push(`Only the first ${limits.maxTextChars} characters of text were kept.`);
  return text.slice(0, limits.maxTextChars);
}
function parseHeaders(block) {
  const h = {};
  for (const line of block.replace(/\n[ \t]+/g, ' ').split('\n')) { const m = /^([\w-]+):\s*(.*)$/.exec(line); if (m) h[m[1].toLowerCase()] ??= m[2].trim(); }
  return h;
}

/** One text file -> { meta, sections, tables, notes } (the common reader shape). */
export function readText(buf, ext, limits) {
  if (ext === '.eml') return readEmail(buf, limits);
  const notes = [], raw = decodeText(buf);
  let text = cap(raw, limits, notes), meta = {};
  if (ext === '.md') {
    const fm = /^---\n([\s\S]*?)\n---\n/.exec(text); // simple key: value frontmatter only; anything else stays text
    if (fm) { for (const [k, v] of Object.entries(parseHeaders(fm[1]))) if (['title', 'date', 'author'].includes(k)) meta[k] = v.replace(/^["']|["']$/g, ''); text = text.slice(fm[0].length); }
    const sections = []; let cur = { heading: '', level: 0, lines: [] };
    const push = () => { const t = cur.lines.join('\n').trim(); if (t || cur.heading) sections.push({ heading: cur.heading, level: cur.level, text: t }); };
    for (const line of text.split('\n')) { const h = /^(#{1,6})\s+(.*)$/.exec(line); if (h) { push(); cur = { heading: h[2].trim(), level: h[1].length, lines: [] }; } else cur.lines.push(line); }
    push();
    if (!meta.title) meta.title = sections.find(s => s.level === 1)?.heading;
    if (!meta.title) delete meta.title;
    return { meta, sections, tables: [], notes };
  }
  return { meta, sections: [{ heading: '', level: 0, text: text.trim() }], tables: [], notes };
}
/** The whole text of a parsed document (sections joined, headings kept), for LLM steps. */
export const fullText = parsed => (parsed?.sections || []).map(s => [s.heading && `${'#'.repeat(Math.max(1, s.level || 1))} ${s.heading}`, s.text].filter(Boolean).join('\n')).join('\n\n').trim();
