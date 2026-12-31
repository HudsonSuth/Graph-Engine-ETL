// Cross-source record matching (plan item 27). Off unless enabled.
// Builds on the existing Splink review path: candidates stay pending until a
// reviewer accepts them. Source records are never destroyed.

export const MATCH_MAX_RECORDS = 50000;
export const MATCH_LINGER_MS = 500;
export const MATCH_NOW_UNDER = 2;

export const ENTITY_TYPES = ['organization', 'person', 'place', 'account'];

const ORG_FIELDS = ['name', 'lei', 'cik', 'rssd', 'fdicCert', 'address', 'city', 'region', 'postal', 'country', 'lat', 'lon'];
const PERSON_FIELDS = ['name', 'email', 'phone', 'address', 'dob', 'city', 'region', 'postal'];
const PLACE_FIELDS = ['name', 'address', 'city', 'region', 'postal', 'country', 'lat', 'lon'];
const ACCOUNT_FIELDS = ['name', 'accountId', 'institution', 'lei', 'rssd'];

export const DEFAULT_MAPPINGS = {
  gleif: {
    organization: {
      name: ['entity.legalName.name', 'legalName', 'name'],
      lei: ['lei', 'id'],
      address: ['entity.headquartersAddress.addressLines', 'entity.legalAddress.addressLines', 'address'],
      city: ['entity.headquartersAddress.city', 'entity.legalAddress.city', 'city'],
      region: ['entity.headquartersAddress.region', 'region'],
      postal: ['entity.headquartersAddress.postalCode', 'postal'],
      country: ['entity.headquartersAddress.country', 'country'],
    },
  },
  edgar: {
    organization: {
      name: ['name'],
      cik: ['cik'],
      lei: ['lei'],
      region: ['stateOfIncorporation', 'region'],
    },
  },
  fdic: {
    organization: {
      name: ['NAME', 'name'],
      fdicCert: ['CERT', 'fdicCert', 'cert'],
      rssd: ['FED_RSSD', 'rssd'],
      address: ['ADDRESS', 'address'],
      city: ['CITY', 'city'],
      region: ['STALP', 'region'],
      postal: ['ZIP', 'postal'],
    },
  },
  ffiec: {
    organization: {
      name: ['InstitutionName', 'legalName', 'name'],
      rssd: ['RssdId', 'rssdId', 'rssd'],
      lei: ['lei'],
      city: ['City', 'city'],
      region: ['StateOrCountry', 'state', 'region'],
    },
  },
  fibo: {
    organization: {
      name: ['legalName', 'name'],
      lei: ['lei'],
      cik: ['cik'],
      rssd: ['rssd'],
      fdicCert: ['fdicCert'],
    },
  },
  shop: {
    person: {
      name: ['name'],
      email: ['email'],
      phone: ['phone'],
      address: ['address'],
    },
    organization: {
      name: ['name'],
      address: ['address'],
    },
    account: {
      name: ['name'],
      accountId: ['accountId', 'id'],
      institution: ['institution'],
    },
  },
  geo: {
    place: {
      name: ['name', 'title', 'place'],
      city: ['city'],
      region: ['region', 'state'],
      country: ['country'],
      lat: ['lat', 'latitude'],
      lon: ['lon', 'lng', 'longitude'],
    },
  },
  osint: {
    place: {
      name: ['name', 'title', 'place'],
      lat: ['lat', 'latitude'],
      lon: ['lon', 'longitude'],
      country: ['country'],
    },
    organization: {
      name: ['name', 'org'],
    },
    person: {
      name: ['name', 'person'],
    },
  },
  document: {
    person: { name: ['name', 'person'], email: ['email'], address: ['address'] },
    organization: { name: ['name', 'org', 'organization'], address: ['address'] },
    place: { name: ['name', 'place'], lat: ['lat'], lon: ['lon'] },
  },
  llm: {
    person: { name: ['name', 'person'], email: ['email'] },
    organization: { name: ['name', 'organization', 'org'], lei: ['lei'] },
    place: { name: ['name', 'place'], lat: ['lat'], lon: ['lon'] },
    account: { name: ['name'], accountId: ['accountId'] },
  },
};

export const DEFAULT_TYPES = {
  organization: {
    fields: ORG_FIELDS,
    blocking: ['lei', 'cik', 'rssd', 'fdicCert', 'nameKey', 'namePrefix', 'postal'],
    identifiers: ['lei', 'cik', 'rssd', 'fdicCert'],
    strongIdentifiers: ['lei', 'cik', 'rssd', 'fdicCert'],
    // Probability bands on the Fellegi-Sunter scale. Auto-accept stays off.
    prior: -6.5,
    threshold: 0.92,
    maybeThreshold: 0.7,
    autoAcceptThreshold: null,
    fs: {
      lei: { m: 0.99, u: 0.00001 },
      cik: { m: 0.99, u: 0.00001 },
      rssd: { m: 0.99, u: 0.00002 },
      fdicCert: { m: 0.99, u: 0.00002 },
      // Exact legal-name agreement can support a match when identifiers are missing
      // and nothing else disagrees. A city or identifier disagreement still vetoes it.
      name: { m: 0.94, u: 0.0008, closeM: 0.75, closeU: 0.06, close: 0.88 },
      address: { m: 0.8, u: 0.02 },
      city: { m: 0.85, u: 0.04 },
      postal: { m: 0.85, u: 0.03 },
      country: { m: 0.9, u: 0.2 },
    },
  },
  person: {
    fields: PERSON_FIELDS,
    blocking: ['email', 'phone', 'family'],
    identifiers: ['email'],
    strongIdentifiers: [],
    prior: -6.5,
    threshold: 0.92,
    maybeThreshold: 0.7,
    autoAcceptThreshold: null,
    fs: {
      email: { m: 0.95, u: 0.0002 },
      name: { m: 0.88, u: 0.015, closeM: 0.7, closeU: 0.08, close: 0.9 },
      phone: { m: 0.9, u: 0.001 },
      address: { m: 0.75, u: 0.02 },
      dob: { m: 0.9, u: 0.01 },
      city: { m: 0.8, u: 0.05 },
      postal: { m: 0.8, u: 0.03 },
    },
  },
  place: {
    fields: PLACE_FIELDS,
    blocking: ['nameKey', 'namePrefix', 'geoCell', 'postal'],
    identifiers: [],
    strongIdentifiers: [],
    prior: -6.2,
    threshold: 0.9,
    maybeThreshold: 0.68,
    autoAcceptThreshold: null,
    fs: {
      name: { m: 0.9, u: 0.02, closeM: 0.7, closeU: 0.08, close: 0.86 },
      city: { m: 0.85, u: 0.05 },
      postal: { m: 0.85, u: 0.03 },
      country: { m: 0.9, u: 0.25 },
      geo: { m: 0.92, u: 0.01 },
      address: { m: 0.75, u: 0.03 },
    },
  },
  account: {
    fields: ACCOUNT_FIELDS,
    blocking: ['accountId', 'lei', 'rssd', 'nameKey', 'namePrefix'],
    identifiers: ['accountId', 'lei', 'rssd'],
    strongIdentifiers: ['accountId', 'lei', 'rssd'],
    prior: -6.5,
    threshold: 0.93,
    maybeThreshold: 0.7,
    autoAcceptThreshold: null,
    fs: {
      accountId: { m: 0.98, u: 0.00005 },
      lei: { m: 0.97, u: 0.00005 },
      rssd: { m: 0.97, u: 0.00008 },
      name: { m: 0.85, u: 0.02, closeM: 0.7, closeU: 0.08, close: 0.88 },
      institution: { m: 0.8, u: 0.05 },
    },
  },
};

export const DEFAULT_SURVIVORSHIP = {
  default: { strategy: 'priority', sources: ['gleif', 'ffiec', 'fdic', 'edgar', 'fibo', 'shop', 'geo', 'osint', 'document', 'llm'] },
  name: { strategy: 'priority', sources: ['gleif', 'ffiec', 'fdic', 'edgar', 'fibo', 'shop', 'document', 'llm', 'geo', 'osint'] },
  lei: { strategy: 'priority', sources: ['gleif', 'ffiec', 'fibo', 'edgar'] },
  cik: { strategy: 'priority', sources: ['edgar', 'fibo'] },
  rssd: { strategy: 'priority', sources: ['ffiec', 'fdic', 'fibo'] },
  fdicCert: { strategy: 'priority', sources: ['fdic', 'fibo'] },
  address: { strategy: 'completeness', sources: ['gleif', 'fdic', 'shop', 'document'] },
  lat: { strategy: 'priority', sources: ['geo', 'osint', 'gleif'] },
  lon: { strategy: 'priority', sources: ['geo', 'osint', 'gleif'] },
  email: { strategy: 'recency' },
};

export const RECORD_MATCH_DEFAULTS = {
  enabled: false,
  sourceId: 'record-match',
  engine: 'splink',
  linkType: 'SAME_AS',
  autoAcceptExactIds: false,
  matchMaxRecords: MATCH_MAX_RECORDS,
  matchLingerMs: MATCH_LINGER_MS,
  mappings: DEFAULT_MAPPINGS,
  types: DEFAULT_TYPES,
  survivorship: DEFAULT_SURVIVORSHIP,
};

export function recordMatchConfig(cfg = {}) {
  const c = {
    ...RECORD_MATCH_DEFAULTS,
    ...cfg,
    mappings: { ...DEFAULT_MAPPINGS, ...(cfg.mappings || {}) },
    types: { ...DEFAULT_TYPES, ...(cfg.types || {}) },
    survivorship: { ...DEFAULT_SURVIVORSHIP, ...(cfg.survivorship || {}) },
  };
  if (process.env.RECORD_MATCH === '1') c.enabled = true;
  if (process.env.RECORD_MATCH_ENGINE) c.engine = process.env.RECORD_MATCH_ENGINE;
  return c;
}

/** Same linger rule as Kafka ER batching (#22): hold a bulk page, match a lone interactive record now. */
export function shouldMatchNow({ buffered, maxRecords = MATCH_MAX_RECORDS } = {}) {
  if (buffered >= maxRecords) return true;
  if (buffered > 0 && buffered < MATCH_NOW_UNDER) return true;
  return false;
}
