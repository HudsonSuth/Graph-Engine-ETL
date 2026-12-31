// Map a source record into the shared matching schema.
import {
  familyName, geoCell, normalizeAddress, normalizeCik, normalizeCoord, normalizeEmail,
  normalizeFdicCert, normalizeLei, normalizeOrgName, normalizePersonName, normalizePlaceName, normalizePhone,
  normalizePostal, normalizeRssd,
} from './normalize.js';
import { DEFAULT_MAPPINGS, DEFAULT_TYPES } from './config.js';

function readPath(obj, path) {
  if (obj == null) return undefined;
  if (!path.includes('.')) return obj[path];
  let cur = obj;
  for (const part of path.split('.')) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

function firstValue(record, paths) {
  const props = record?.properties || record?.props || record?.values || record || {};
  for (const path of paths || []) {
    const direct = readPath(record, path);
    const nested = direct === undefined ? readPath(props, path) : direct;
    if (nested == null || nested === '') continue;
    if (Array.isArray(nested)) {
      const joined = nested.filter(v => v != null && v !== '').join(' ');
      if (joined) return joined;
      continue;
    }
    return nested;
  }
  return null;
}

function mappingFor(cfg, source, entityType) {
  const maps = cfg?.mappings || DEFAULT_MAPPINGS;
  return maps[source]?.[entityType] || maps[source]?.organization || {};
}

function normalizeField(entityType, field, value) {
  if (value == null || value === '') return null;
  switch (field) {
    case 'name':
      return entityType === 'organization' || entityType === 'account' ? String(value).trim() : String(value).trim();
    case 'lei': return normalizeLei(value) || null;
    case 'cik': return normalizeCik(value) || null;
    case 'rssd': return normalizeRssd(value) || null;
    case 'fdicCert': return normalizeFdicCert(value) || null;
    case 'address': return String(value).trim();
    case 'postal': return normalizePostal(value) || null;
    case 'email': return normalizeEmail(value) || null;
    case 'phone': return normalizePhone(value) || null;
    case 'lat':
    case 'lon': return normalizeCoord(value);
    default: return typeof value === 'string' ? value.trim() : value;
  }
}

export function mapRecord(raw, cfg = {}) {
  const source = String(raw.source || raw.dataSource || 'unknown');
  const entityType = String(raw.entityType || raw.type || 'organization').toLowerCase();
  const typeCfg = (cfg.types || DEFAULT_TYPES)[entityType] || DEFAULT_TYPES.organization;
  const mapping = { ...(mappingFor(cfg, source, entityType)), ...(raw.mapping || {}) };
  const fields = {};
  for (const field of typeCfg.fields) {
    const paths = mapping[field] || [field];
    const value = firstValue(raw, Array.isArray(paths) ? paths : [paths]);
    const normalized = normalizeField(entityType, field, value);
    if (normalized != null && normalized !== '') fields[field] = normalized;
  }
  const nameNorm = entityType === 'person'
    ? normalizePersonName(fields.name)
    : entityType === 'place'
      ? normalizePlaceName(fields.name)
      : normalizeOrgName(fields.name);
  const keys = {
    nameKey: nameNorm,
    namePrefix: nameNorm.slice(0, 4),
    family: entityType === 'person' ? familyName(fields.name) : '',
    addressKey: normalizeAddress(fields.address),
    geoCell: geoCell(fields.lat, fields.lon),
    email: fields.email || '',
    phone: fields.phone || '',
    lei: fields.lei || '',
    cik: fields.cik || '',
    rssd: fields.rssd || '',
    fdicCert: fields.fdicCert || '',
    accountId: fields.accountId ? String(fields.accountId) : '',
    postal: fields.postal || '',
  };
  return {
    id: String(raw.id),
    source,
    entityType,
    runId: raw.runId || raw.run_id || null,
    timestamp: raw.timestamp || raw.at || raw.updatedAt || null,
    marking: raw.marking || raw.properties?.marking || raw.props?.marking || null,
    propertyMarkings: raw.propertyMarkings || raw.properties?.property_markings || raw.props?.property_markings || null,
    label: raw.label || fields.name || raw.id,
    fields,
    keys,
    original: raw.properties || raw.props || raw.values || {},
  };
}

export function blockKeys(record, cfg = {}) {
  const typeCfg = (cfg.types || DEFAULT_TYPES)[record.entityType] || DEFAULT_TYPES.organization;
  const keys = [];
  for (const rule of typeCfg.blocking || []) {
    const value = record.keys?.[rule] || record.fields?.[rule];
    if (value) keys.push(`${record.entityType}|${rule}|${value}`);
  }
  return keys;
}
