// Fixed v1 vocabulary for OSINT article extraction. Off-list types are dropped.
// Article and MENTIONS are provenance, written only after a human accepts.
export const ENTITY_TYPES = Object.freeze(['Person', 'Organization', 'Country', 'Location', 'Event', 'Vulnerability', 'Product']);
export const ARTICLE_TYPE = 'Article';
export const RELATION_TYPES = Object.freeze(['LOCATED_IN', 'AFFILIATED_WITH', 'INVOLVED_IN', 'ATTACKED', 'SANCTIONED', 'AFFECTS', 'MET_WITH', 'RELATED_TO']);
export const MENTIONS = 'MENTIONS';
export const GRAPH_TYPES = Object.freeze([...ENTITY_TYPES, ARTICLE_TYPE]);
export const GRAPH_RELS = Object.freeze([...RELATION_TYPES, MENTIONS]);

export const MAX_ITEMS = 10;
export const MIN_ITEMS = 1;
export const TEXT_CAP = 2000;
export const EXTRACTOR = 'grokbot/article-extract';

export const NODE_PROPS = Object.freeze(['name', 'url', 'publisher', 'publishedAt', 'itemId', 'layerId', 'model', 'runId', 'acceptedBy', 'acceptedAt', 'generated', 'verified', 'evidence', 'sourceTrust']);
export const EDGE_PROPS = Object.freeze(['url', 'publisher', 'publishedAt', 'itemId', 'layerId', 'model', 'runId', 'acceptedBy', 'acceptedAt', 'generated', 'verified', 'evidence', 'sourceTrust']);

export const EXTRACTION_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['entities', 'relations'],
  properties: {
    entities: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['type', 'name', 'evidence'],
        properties: {
          type: { type: 'string' },
          name: { type: 'string' },
          itemId: { type: 'string' },
          evidence: {
            type: 'object',
            additionalProperties: false,
            required: ['quote'],
            properties: { quote: { type: 'string' }, offset: { type: 'integer' } },
          },
        },
      },
    },
    relations: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['type', 'from', 'to', 'evidence'],
        properties: {
          type: { type: 'string' },
          from: { type: 'string' },
          to: { type: 'string' },
          itemId: { type: 'string' },
          evidence: {
            type: 'object',
            additionalProperties: false,
            required: ['quote'],
            properties: { quote: { type: 'string' }, offset: { type: 'integer' } },
          },
        },
      },
    },
    crossRelations: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['type', 'from', 'to', 'evidence'],
        properties: {
          type: { type: 'string' },
          from: { type: 'string' },
          to: { type: 'string' },
          fromItemId: { type: 'string' },
          toItemId: { type: 'string' },
          evidence: {
            type: 'object',
            additionalProperties: false,
            required: ['quote'],
            properties: { quote: { type: 'string' }, offset: { type: 'integer' } },
          },
        },
      },
    },
  },
};

const BODY_KEYS = new Set(['items', 'model', 'exportOptIn']);
const ITEM_KEYS = new Set(['layerId', 'itemId']);
export const CLIENT_TEXT_KEYS = Object.freeze(['text', 'url', 'summary', 'headline', 'body', 'content', 'article', 'html', 'raw', 'upstream']);

export function canonEntity(type) {
  const raw = String(type || '').trim();
  return ENTITY_TYPES.find(name => name.toLowerCase() === raw.toLowerCase()) || null;
}

export function canonRelation(type) {
  const raw = String(type || '').trim().replace(/[\s-]+/g, '_').toUpperCase();
  return RELATION_TYPES.includes(raw) ? raw : null;
}

/** Business key for an entity name. Same name of the same type is one node. */
export function nameKey(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

export function safeKey(value) {
  const text = String(value || '').replace(/[^A-Za-z0-9._:-]+/g, '_').replace(/^_+|_+$/g, '');
  return text.slice(0, 180) || 'item';
}

export function clientTextKeys(value, path = '') {
  if (!value || typeof value !== 'object') return [];
  const hits = [];
  const own = Array.isArray(value) ? [] : Object.keys(value);
  for (const key of own) {
    const here = path ? `${path}.${key}` : key;
    if (CLIENT_TEXT_KEYS.includes(key)) hits.push(here);
    else if (!path && key === 'items') continue;
    else if (value[key] && typeof value[key] === 'object') hits.push(...clientTextKeys(value[key], here));
  }
  if (!path && Array.isArray(value.items)) {
    value.items.forEach((item, index) => {
      if (!item || typeof item !== 'object') return;
      for (const key of Object.keys(item)) if (!ITEM_KEYS.has(key)) hits.push(`items[${index}].${key}`);
    });
  }
  if (!path) for (const key of own) if (!BODY_KEYS.has(key) && !CLIENT_TEXT_KEYS.includes(key)) hits.push(key);
  return hits;
}
