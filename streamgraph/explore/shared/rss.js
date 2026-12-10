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

function prepareXml(xml) {
  if (typeof xml !== 'string') throw fail('bad_xml');
  if (xml.length > RSS_MAX_CHARS) throw fail('too_large');
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw fail('bad_xml');
  return xml.replace(/<!--[\s\S]*?-->/g, '');
}

function namePattern(names) {
  if (!Array.isArray(names) || names.length === 0 || names.some(name => !/^[A-Za-z_][\w.-]*$/.test(name))) throw fail('bad_xml');
  return names.join('|');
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

/** Every text value of the named elements, in name order. Nested markup is dropped. */
export function childTexts(block, names) {
  const list = Array.isArray(names) ? names : [names];
  const out = [];
  for (const name of list) {
    if (!/^[A-Za-z_][\w.-]*$/.test(name)) continue;
    const re = new RegExp(`<(?:[\\w.-]+:)?${name}\\b[^>]*>([\\s\\S]*?)</(?:[\\w.-]+:)?${name}>`, 'gi');
    let found = re.exec(String(block ?? ''));
    while (found) {
      const text = decodeXml(unwrapCdata(found[1])).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (text) out.push(text);
      found = re.exec(String(block ?? ''));
    }
  }
  return out;
}

/**
 * Inner XML of each repeating element. Used for feeds that are not RSS items
 * (OFAC `sdnEntry`). A doctype, an entity declaration, or an unclosed element fails closed.
 */
export function xmlRecords(xml, names) {
  const body = prepareXml(xml);
  const nameAlt = namePattern(names);
  const opens = (body.match(new RegExp(`<(?:[\\w.-]+:)?(?:${nameAlt})\\b`, 'gi')) || []).length;
  const closes = (body.match(new RegExp(`</(?:[\\w.-]+:)?(?:${nameAlt})>`, 'gi')) || []).length;
  if (opens !== closes) throw fail('bad_xml');
  const re = new RegExp(`<(?:[\\w.-]+:)?(${nameAlt})\\b[^>]*>([\\s\\S]*?)</(?:[\\w.-]+:)?\\1>`, 'gi');
  const blocks = [];
  let match = re.exec(body);
  while (match) {
    if (blocks.length >= RSS_MAX_ITEMS) break;
    blocks.push(match[2]);
    match = re.exec(body);
  }
  return { blocks };
}

function childLink(block) {
  const text = childText(block, ['link']);
  if (text && !text.startsWith('<')) return text.trim();
  const href = /<(?:[\w.-]+:)?link\b[^>]*\bhref\s*=\s*("([^"]*)"|'([^']*)')/i.exec(block);
  return decodeXml(href?.[2] || href?.[3] || '').trim();
}

function numberChild(block, names) {
  for (const name of names) {
    const text = childText(block, [name]);
    if (!text) continue;
    const n = Number(text);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function pointOf(block) {
  const pair = /<(?:[\w.-]+:)?point\b[^>]*>([^<]+)<\//i.exec(block);
  if (pair) {
    const [lat, lon] = pair[1].trim().split(/\s+/).map(Number);
    if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
  }
  const lat = numberChild(block, ['lat']);
  const lon = numberChild(block, ['long', 'lon']);
  if (lat == null || lon == null) return null;
  return { lat, lon };
}

/**
 * Parse an RSS or Atom document into plain entries.
 * Throws `bad_xml` for a doctype, an entity declaration, or a body that is not a feed.
 * Throws `too_large` when the text is over the character cap.
 */
export function parseFeed(xml) {
  const body = prepareXml(xml);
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
