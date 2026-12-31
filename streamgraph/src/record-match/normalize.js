// Field normalizers for cross-source record matching. Pure functions, no I/O.

const LEGAL_SUFFIXES = [
  'national association',
  'incorporated',
  'corporation',
  'company',
  'limited',
  'l l c',
  'llc',
  'llp',
  'plc',
  'inc',
  'corp',
  'ltd',
  'co',
  'na',
  'n a',
  'sa',
  'ag',
  'gmbh',
  'bv',
  'nv',
];

const ADDRESS_WORDS = {
  street: 'st',
  st: 'st',
  avenue: 'ave',
  ave: 'ave',
  road: 'rd',
  rd: 'rd',
  boulevard: 'blvd',
  blvd: 'blvd',
  drive: 'dr',
  dr: 'dr',
  lane: 'ln',
  ln: 'ln',
  place: 'pl',
  pl: 'pl',
  court: 'ct',
  ct: 'ct',
  suite: 'ste',
  ste: 'ste',
  north: 'n',
  south: 's',
  east: 'e',
  west: 'w',
};

export function fold(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export function normalizeName(value) {
  return fold(value);
}

export function stripLegalSuffix(value) {
  let name = fold(value);
  if (!name) return '';
  let changed = true;
  while (changed && name) {
    changed = false;
    for (const suffix of LEGAL_SUFFIXES) {
      if (name === suffix) return '';
      if (name.endsWith(` ${suffix}`)) {
        name = name.slice(0, -(suffix.length + 1)).trim();
        changed = true;
        break;
      }
    }
  }
  return name;
}

export function normalizeOrgName(value) {
  return stripLegalSuffix(value);
}

export function normalizePersonName(value) {
  return fold(value);
}

const PLACE_ALIASES = {
  nyc: 'new york city',
  'new york': 'new york city',
  'new york city': 'new york city',
  'sioux falls': 'sioux falls',
};

export function normalizePlaceName(value) {
  const folded = fold(value);
  return PLACE_ALIASES[folded] || folded;
}

export function nameTokens(value) {
  return fold(value).split(' ').filter(Boolean);
}

export function familyName(value) {
  const tokens = nameTokens(value);
  return tokens.length ? tokens[tokens.length - 1] : '';
}

export function givenName(value) {
  const tokens = nameTokens(value);
  return tokens.length ? tokens[0] : '';
}

export function normalizeLei(value) {
  const raw = String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return raw.length === 20 ? raw : (raw || '');
}

export function normalizeCik(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (!digits) return '';
  return digits.replace(/^0+/, '') ? digits.padStart(10, '0') : '';
}

export function normalizeRssd(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  return digits.replace(/^0+/, '') || '';
}

export function normalizeFdicCert(value) {
  return normalizeRssd(value);
}

export function normalizeIdentifier(kind, value) {
  switch (kind) {
    case 'lei': return normalizeLei(value);
    case 'cik': return normalizeCik(value);
    case 'rssd': return normalizeRssd(value);
    case 'fdicCert':
    case 'fdic': return normalizeFdicCert(value);
    default: return fold(value);
  }
}

export function normalizeAddress(value) {
  const folded = fold(value);
  if (!folded) return '';
  return folded.split(' ').map(word => ADDRESS_WORDS[word] || word).join(' ');
}

export function normalizePostal(value) {
  const raw = String(value ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (/^\d{5}/.test(raw)) return raw.slice(0, 5);
  return raw;
}

export function normalizeEmail(value) {
  return String(value ?? '').trim().toLowerCase();
}

export function normalizePhone(value) {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) return digits.slice(1);
  return digits;
}

export function normalizeCoord(value) {
  if (value == null || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export function geoCell(lat, lon, precision = 2) {
  const a = normalizeCoord(lat);
  const b = normalizeCoord(lon);
  if (a == null || b == null) return '';
  const f = 10 ** precision;
  return `${Math.round(a * f) / f},${Math.round(b * f) / f}`;
}

export function haversineKm(lat1, lon1, lat2, lon2) {
  const a1 = normalizeCoord(lat1);
  const b1 = normalizeCoord(lon1);
  const a2 = normalizeCoord(lat2);
  const b2 = normalizeCoord(lon2);
  if ([a1, b1, a2, b2].some(v => v == null)) return null;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(a2 - a1);
  const dLon = toRad(b2 - b1);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a1)) * Math.cos(toRad(a2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

/** Jaro-Winkler similarity in [0, 1]. */
export function jaroWinkler(a, b) {
  const s = String(a ?? '');
  const t = String(b ?? '');
  if (!s && !t) return 1;
  if (!s || !t) return 0;
  if (s === t) return 1;
  const matchWindow = Math.max(0, Math.floor(Math.max(s.length, t.length) / 2) - 1);
  const sMatch = new Array(s.length).fill(false);
  const tMatch = new Array(t.length).fill(false);
  let matches = 0;
  for (let i = 0; i < s.length; i++) {
    const start = Math.max(0, i - matchWindow);
    const end = Math.min(i + matchWindow + 1, t.length);
    for (let j = start; j < end; j++) {
      if (tMatch[j] || s[i] !== t[j]) continue;
      sMatch[i] = true;
      tMatch[j] = true;
      matches++;
      break;
    }
  }
  if (!matches) return 0;
  let transpositions = 0;
  let k = 0;
  for (let i = 0; i < s.length; i++) {
    if (!sMatch[i]) continue;
    while (!tMatch[k]) k++;
    if (s[i] !== t[k]) transpositions++;
    k++;
  }
  const jaro = (matches / s.length + matches / t.length + (matches - transpositions / 2) / matches) / 3;
  let prefix = 0;
  for (let i = 0; i < Math.min(4, s.length, t.length); i++) {
    if (s[i] !== t[i]) break;
    prefix++;
  }
  return jaro + prefix * 0.1 * (1 - jaro);
}

export function completeness(value) {
  if (value == null) return 0;
  if (typeof value === 'string') return value.trim().length;
  if (typeof value === 'number') return Number.isFinite(value) ? String(value).length : 0;
  if (Array.isArray(value)) return value.length;
  return 1;
}
