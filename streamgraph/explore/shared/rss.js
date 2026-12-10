// Bounded RSS 2.0 / Atom reader for public OSINT feeds.
// No DTDs, no external entities, and no entity expansion beyond the five built-in
// XML entities and numeric character references. Feeds are capped before they are read.
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
export const RSS_MAX_CHARS = 5 * 1024 * 1024;
export const RSS_MAX_ITEMS = 5000;

export function decodeXml(value) {
  return String(value ?? '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, token) => {
    if (token[0] !== '#') return ENT[token.toLowerCase()] ?? match;
    const cp = token[1] === 'x' || token[1] === 'X' ? parseInt(token.slice(2), 16) : parseInt(token.slice(1), 10);
    return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
  });
}

function fail(code) {
  const err = new Error(code);
  err.code = code;
  return err;
}

function unwrapCdata(value) {
  return String(value ?? '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
}

/** First child element's text. `names` are local names; a namespace prefix is ignored. */
export function childText(block, names) {
  for (const name of names) {
    const re = new RegExp(`<(?:[\\w.-]+:)?${name}\\b[^>]*>([\\s\\S]*?)</(?:[\\w.-]+:)?${name}>`, 'i');
    const found = re.exec(block);
    if (found) return decodeXml(unwrapCdata(found[1])).trim();
  }
  return '';
}

function childLink(block) {
  const text = childText(block, ['link']);
  if (text && !text.startsWith('<')) return text.trim();
  const href = /<(?:[\w.-]+:)?link\b[^>]*\bhref\s*=\s*("([^"]*)"|'([^']*)')/i.exec(block);
  return decodeXml(href?.[2] || href?.[3] || '').trim();
}

function pointOf(block) {
  const pair = /<(?:[\w.-]+:)?point\b[^>]*>([^<]+)<\//i.exec(block);
  if (pair) {
    const [lat, lon] = pair[1].trim().split(/\s+/).map(Number);
    if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
  }
  const latText = childText(block, ['lat']);
  const lonText = childText(block, ['long', 'lon']);
  if (!latText || !lonText) return null;
  const lat = Number(latText);
  const lon = Number(lonText);
  if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
  return null;
}

/**
 * Parse an RSS or Atom document into plain entries.
 * Throws `bad_xml` for a doctype, an entity declaration, or a body that is not a feed.
 * Throws `too_large` when the text is over the character cap.
 */
export function parseFeed(xml) {
  if (typeof xml !== 'string') throw fail('bad_xml');
  if (xml.length > RSS_MAX_CHARS) throw fail('too_large');
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw fail('bad_xml');
  const body = xml.replace(/<!--[\s\S]*?-->/g, '');
  if (!/<(?:[\w.-]+:)?(?:rss|feed|channel|rdf)\b/i.test(body)) throw fail('bad_xml');
  const opens = (body.match(/<(?:[\w.-]+:)?(?:item|entry)\b/gi) || []).length;
  const closes = (body.match(/<\/(?:[\w.-]+:)?(?:item|entry)>/gi) || []).length;
  if (opens !== closes) throw fail('bad_xml');
  const re = /<(?:[\w.-]+:)?(item|entry)\b[^>]*>([\s\S]*?)<\/(?:[\w.-]+:)?\1>/gi;
  const entries = [];
  let match = re.exec(body);
  while (match) {
    if (entries.length >= RSS_MAX_ITEMS) break;
    const block = match[2];
    const where = pointOf(block);
    entries.push({
      id: childText(block, ['guid', 'id']),
      title: childText(block, ['title']),
      link: childLink(block),
      time: childText(block, ['pubDate', 'published', 'updated', 'date']),
      summary: childText(block, ['description', 'summary']),
      lat: where?.lat ?? null,
      lon: where?.lon ?? null,
    });
    match = re.exec(body);
  }
  const channelTime = childText(body, ['lastBuildDate', 'updated', 'pubDate']);
  return { entries, upstreamTime: channelTime || null };
}
