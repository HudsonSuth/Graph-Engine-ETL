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
    blocking: ['lei', 'cik', 'rssd', 'fdicCert', 'nameKey', 'postal'],
    identifiers: ['lei', 'cik', 'rssd', 'fdicCert'],
    strongIdentifiers: ['lei', 'cik', 'rssd'],
    threshold: 0.86,
    maybeThreshold: 0.62,
    weights: { name: 0.46, lei: 0.9, cik: 0.9, rssd: 0.9, fdicCert: 0.7, address: 0.12, city: 0.08, postal: 0.08 },
  },
  person: {
    fields: PERSON_FIELDS,
    blocking: ['email', 'phone', 'family'],
    identifiers: ['email'],
    strongIdentifiers: [],
    threshold: 0.88,
    maybeThreshold: 0.64,
    weights: { name: 0.5, email: 0.4, phone: 0.28, address: 0.12, dob: 0.2 },
  },
  place: {
    fields: PLACE_FIELDS,
    blocking: ['nameKey', 'geoCell', 'postal'],
    identifiers: [],
    strongIdentifiers: [],
    threshold: 0.84,
    maybeThreshold: 0.6,
    weights: { name: 0.5, city: 0.12, postal: 0.12, geo: 0.3, country: 0.08 },
  },
  account: {
    fields: ACCOUNT_FIELDS,
    blocking: ['accountId', 'lei', 'rssd', 'nameKey'],
    identifiers: ['accountId', 'lei', 'rssd'],
    strongIdentifiers: ['accountId', 'lei', 'rssd'],
    threshold: 0.9,
    maybeThreshold: 0.65,
    weights: { name: 0.3, accountId: 0.9, lei: 0.8, rssd: 0.8, institution: 0.15 },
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
