// Labeled cross-source fixture. Organization rows come from the committed FIBO
// demo slices (GLEIF CC0, EDGAR/FDIC/FFIEC public domain). Person and place rows
// are synthetic. Ground truth is the `truth` field.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const FIBO = join(ROOT, 'explore', 'demos', 'fibo', 'fixtures');

function load(rel) {
  return JSON.parse(readFileSync(join(FIBO, rel), 'utf8'));
}

function gleifRecords() {
  const bundle = load('gleif/bundle.json');
  return (bundle.records || []).map(row => {
    const entity = row.attributes?.entity || {};
    const hq = entity.headquartersAddress || {};
    const truth = {
      '6SHGI4ZSSLCXXQSBB395': 'org:citigroup',
      '549300PSHWOM1D1JVL23': 'org:citicorp',
      'E57ODZWZ7FF32TWEFA76': 'org:citibank',
      '549300WRCUOJHM095L81': 'org:citifinancial',
    }[row.attributes?.lei] || `org:gleif:${row.attributes?.lei}`;
    return {
      id: `gleif:${row.attributes.lei}`,
      source: 'gleif',
      entityType: 'organization',
      runId: 'fixture-gleif',
      timestamp: row.attributes?.registration?.lastUpdateDate || '2026-04-20T22:35:37Z',
      truth,
      lei: row.attributes.lei,
      legalName: entity.legalName?.name,
      name: entity.legalName?.name,
      address: (hq.addressLines || []).join(' '),
      city: hq.city,
      region: hq.region,
      postal: hq.postalCode,
      country: hq.country,
      properties: {
        lei: row.attributes.lei,
        name: entity.legalName?.name,
        legalName: entity.legalName?.name,
        address: (hq.addressLines || []).join(' '),
        city: hq.city,
      },
    };
  });
}

function edgarRecords() {
  const sub = load('edgar/submissions-CIK0000831001.json');
  return [{
    id: `edgar:${String(sub.cik).padStart(10, '0')}`,
    source: 'edgar',
    entityType: 'organization',
    runId: 'fixture-edgar',
    timestamp: '2026-12-18T00:00:00Z',
    truth: 'org:citigroup',
    name: sub.name,
    cik: sub.cik,
    lei: sub.lei,
    region: sub.stateOfIncorporation,
    properties: { name: sub.name, cik: sub.cik, lei: sub.lei },
  }];
}

function fdicRecords() {
  const bundle = load('fdic/bundle.json');
  const inst = bundle.institution?.data?.[0] || {};
  return [{
    id: `fdic:${inst.CERT}`,
    source: 'fdic',
    entityType: 'organization',
    runId: 'fixture-fdic',
    timestamp: '2026-12-18T12:55:37Z',
    truth: 'org:citibank',
    NAME: inst.NAME,
    CERT: inst.CERT,
    FED_RSSD: inst.FED_RSSD,
    ADDRESS: inst.ADDRESS,
    CITY: inst.CITY,
    STALP: inst.STALP,
    ZIP: inst.ZIP,
    properties: { name: inst.NAME, fdicCert: inst.CERT, rssd: inst.FED_RSSD },
  }];
}

function ffiecRecords() {
  const bundle = load('ffiec/bundle.json');
  const leiByRssd = { 1951350: bundle.profile?.lei || '6SHGI4ZSSLCXXQSBB395' };
  const truthByRssd = {
    1951350: 'org:citigroup',
    3375370: 'org:citicorp',
    476810: 'org:citibank',
    2816410: 'org:cgmh',
    2750907: 'org:citigroup-investments',
  };
  return (bundle.hierarchy || []).map(row => ({
    id: `ffiec:${row.RssdId}`,
    source: 'ffiec',
    entityType: 'organization',
    runId: 'fixture-ffiec',
    timestamp: '2026-12-19T00:00:00Z',
    truth: truthByRssd[row.RssdId] || `org:ffiec:${row.RssdId}`,
    InstitutionName: row.InstitutionName,
    RssdId: row.RssdId,
    lei: leiByRssd[row.RssdId] || null,
    City: row.City,
    StateOrCountry: row.StateOrCountry,
    properties: { name: row.InstitutionName, rssd: row.RssdId, lei: leiByRssd[row.RssdId] || null },
  }));
}

function personRecords() {
  return [
    {
      id: 'shop:person:ada',
      source: 'shop',
      entityType: 'person',
      runId: 'fixture-shop',
      timestamp: '2026-12-01T00:00:00Z',
      truth: 'person:ada-cole',
      name: 'Ada Cole',
      email: 'ada.cole@example.com',
      phone: '202-555-0148',
      address: '14 King Street',
      properties: { name: 'Ada Cole', email: 'ada.cole@example.com' },
    },
    {
      id: 'document:person:ada',
      source: 'document',
      entityType: 'person',
      runId: 'fixture-document',
      timestamp: '2026-12-02T00:00:00Z',
      truth: 'person:ada-cole',
      name: 'Ada M. Cole',
      email: 'ada.cole@example.com',
      address: '14 King St',
      properties: { name: 'Ada M. Cole', email: 'ada.cole@example.com' },
    },
    {
      id: 'llm:person:ada',
      source: 'llm',
      entityType: 'person',
      runId: 'fixture-llm',
      timestamp: '2026-12-03T00:00:00Z',
      truth: 'person:ada-cole',
      name: 'Ada Cole',
      email: 'ada.cole@example.com',
      properties: { name: 'Ada Cole', email: 'ada.cole@example.com', _llm: { model: 'fixture' } },
    },
    {
      id: 'shop:person:ben',
      source: 'shop',
      entityType: 'person',
      runId: 'fixture-shop',
      timestamp: '2026-12-01T00:00:00Z',
      truth: 'person:ben-ortiz',
      name: 'Ben Ortiz',
      email: 'ben.ortiz@example.com',
      properties: { name: 'Ben Ortiz', email: 'ben.ortiz@example.com' },
    },
  ];
}

function placeRecords() {
  return [
    {
      id: 'geo:place:nyc',
      source: 'geo',
      entityType: 'place',
      runId: 'fixture-geo',
      timestamp: '2026-12-10T00:00:00Z',
      truth: 'place:nyc',
      name: 'New York City',
      city: 'New York',
      country: 'US',
      lat: 40.7128,
      lon: -74.006,
      properties: { name: 'New York City', lat: 40.7128, lon: -74.006 },
    },
    {
      id: 'osint:place:nyc',
      source: 'osint',
      entityType: 'place',
      runId: 'fixture-osint',
      timestamp: '2026-12-11T00:00:00Z',
      truth: 'place:nyc',
      name: 'New York',
      lat: 40.713,
      lon: -74.0062,
      country: 'US',
      properties: { name: 'New York', lat: 40.713, lon: -74.0062 },
    },
    {
      id: 'document:place:nyc',
      source: 'document',
      entityType: 'place',
      runId: 'fixture-document',
      timestamp: '2026-12-12T00:00:00Z',
      truth: 'place:nyc',
      name: 'NYC',
      lat: 40.7127,
      lon: -74.0059,
      properties: { name: 'NYC' },
    },
    {
      id: 'geo:place:sf',
      source: 'geo',
      entityType: 'place',
      runId: 'fixture-geo',
      timestamp: '2026-12-10T00:00:00Z',
      truth: 'place:sioux-falls',
      name: 'Sioux Falls',
      city: 'Sioux Falls',
      region: 'SD',
      country: 'US',
      lat: 43.5446,
      lon: -96.7311,
      properties: { name: 'Sioux Falls', lat: 43.5446, lon: -96.7311 },
    },
  ];
}

function accountRecords() {
  return [
    {
      id: 'shop:account:citi-ops',
      source: 'shop',
      entityType: 'account',
      runId: 'fixture-shop',
      timestamp: '2026-12-04T00:00:00Z',
      truth: 'account:citi-ops',
      name: 'Citibank Operating',
      accountId: 'ACCT-7213',
      institution: 'Citibank',
      rssd: '476810',
      properties: { name: 'Citibank Operating', accountId: 'ACCT-7213' },
    },
    {
      id: 'llm:account:citi-ops',
      source: 'llm',
      entityType: 'account',
      runId: 'fixture-llm',
      timestamp: '2026-12-05T00:00:00Z',
      truth: 'account:citi-ops',
      name: 'Citibank Operating Account',
      accountId: 'ACCT-7213',
      institution: 'Citibank N.A.',
      properties: { name: 'Citibank Operating Account', accountId: 'ACCT-7213' },
    },
  ];
}

function splitOf(truth) {
  let h = 0;
  for (const ch of String(truth)) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  return h % 2 === 0 ? 'dev' : 'holdout';
}

function stampSplit(records) {
  return records.map(record => ({ ...record, split: record.split || splitOf(record.truth) }));
}

/** Synthetic finance, shop, geo, OSINT, and document rows. Names and ids are invented. */
export function scaleFixture() {
  const records = [];
  const banks = [
    ['northharbor', 'North Harbor Bank', 'North Harbor Bank NA', 'NHB'],
    ['lakeshore', 'Lakeshore Trust', 'Lakeshore Trust Corporation', 'LST'],
    ['redcedar', 'Red Cedar Savings', 'Red Cedar Savings Bank', 'RCS'],
    ['pionvalley', 'Pioneer Valley Credit', 'Pioneer Valley Credit Union', 'PVC'],
    ['stonebridge', 'Stonebridge National', 'Stonebridge National Association', 'SBN'],
    ['mapleleaf', 'Maple Leaf Commerce', 'Maple Leaf Commerce Corp', 'MLC'],
    ['ironwood', 'Ironwood Mutual', 'Ironwood Mutual Corporation', 'IWM'],
    ['bluehaven', 'Blue Haven Trust', 'Blue Haven Trust Co', 'BHT'],
    ['silverfork', 'Silver Fork Bank', 'Silver Fork Bank NA', 'SFB'],
    ['oakridge', 'Oak Ridge Financial', 'Oak Ridge Financial Inc', 'ORF'],
    ['westmere', 'Westmere Holdings', 'Westmere Holdings LLC', 'WMH'],
    ['eastmere', 'Eastmere Holdings', 'Eastmere Holdings LLC', 'EMH'],
    ['copperline', 'Copperline Bank', 'Copperline Bank Corporation', 'CLB'],
    ['fairmont', 'Fairmont Trust', 'Fairmont Trust Company', 'FMT'],
    ['grandview', 'Grandview Savings', 'Grandview Savings Association', 'GVS'],
    ['hillcrest', 'Hillcrest National', 'Hillcrest National Bank', 'HCN'],
    ['kingfisher', 'Kingfisher Commerce', 'Kingfisher Commerce Corp', 'KFC'],
    ['longwharf', 'Long Wharf Trust', 'Long Wharf Trust NA', 'LWT'],
    ['millrace', 'Millrace Bank', 'Millrace Bank Inc', 'MRB'],
    ['newhavenx', 'Newhaven Exchange', 'Newhaven Exchange LLC', 'NHX'],
  ];
  banks.forEach((row, i) => {
    const [key, legal, alt, ticker] = row;
    const truth = `org:${key}`;
    const lei = `SYNTH${String(i).padStart(2, '0')}LEI0000000${String(i).padStart(2, '0')}`.slice(0, 20).toUpperCase();
    const cik = String(100000 + i).padStart(10, '0');
    const rssd = String(800000 + i);
    const cert = String(9000 + i);
    const city = i % 2 ? 'Madison' : 'Boise';
    records.push(
      { id: `gleif:synth:${key}`, source: 'gleif', entityType: 'organization', runId: 'scale-gleif', timestamp: '2026-11-01T00:00:00Z', truth, name: legal, lei, city, region: i % 2 ? 'WI' : 'ID' },
      { id: `edgar:synth:${key}`, source: 'edgar', entityType: 'organization', runId: 'scale-edgar', timestamp: '2026-11-02T00:00:00Z', truth, name: alt, cik, region: i % 2 ? 'WI' : 'ID' },
      { id: `ffiec:synth:${key}`, source: 'ffiec', entityType: 'organization', runId: 'scale-ffiec', timestamp: '2026-11-03T00:00:00Z', truth, InstitutionName: legal.toUpperCase(), RssdId: rssd, lei, City: city.toUpperCase(), StateOrCountry: i % 2 ? 'WI' : 'ID' },
    );
    if (i % 3 === 0) {
      records.push({ id: `fdic:synth:${key}`, source: 'fdic', entityType: 'organization', runId: 'scale-fdic', timestamp: '2026-11-04T00:00:00Z', truth, NAME: alt, CERT: cert, FED_RSSD: rssd, CITY: city, STALP: i % 2 ? 'WI' : 'ID' });
    }
    if (i % 5 === 0) {
      records.push({ id: `document:synth:${key}`, source: 'document', entityType: 'organization', runId: 'scale-document', timestamp: '2026-11-05T00:00:00Z', truth, name: `${legal} ${ticker}`, city });
    }
  });

  // Parent vs subsidiary sharing a family name, different identifiers.
  records.push(
    { id: 'gleif:synth:parentco', source: 'gleif', entityType: 'organization', runId: 'scale-gleif', timestamp: '2026-11-01T00:00:00Z', truth: 'org:parentco', name: 'Parentco Group Inc', lei: 'SYNTHPARENTCO0000001', city: 'Albany' },
    { id: 'ffiec:synth:parentco', source: 'ffiec', entityType: 'organization', runId: 'scale-ffiec', timestamp: '2026-11-03T00:00:00Z', truth: 'org:parentco', InstitutionName: 'PARENTCO GROUP INC', RssdId: '700001', lei: 'SYNTHPARENTCO0000001', City: 'ALBANY' },
    { id: 'gleif:synth:parentbank', source: 'gleif', entityType: 'organization', runId: 'scale-gleif', timestamp: '2026-11-01T00:00:00Z', truth: 'org:parentbank', name: 'Parentco Bank NA', lei: 'SYNTHPARENTBK0000001', city: 'Albany' },
    { id: 'fdic:synth:parentbank', source: 'fdic', entityType: 'organization', runId: 'scale-fdic', timestamp: '2026-11-04T00:00:00Z', truth: 'org:parentbank', NAME: 'Parentco Bank, National Association', CERT: '7101', FED_RSSD: '700002', CITY: 'Albany', STALP: 'NY' },
  );

  // Same display name, different places, no shared id.
  records.push(
    { id: 'shop:org:summit-boston', source: 'shop', entityType: 'organization', runId: 'scale-shop', timestamp: '2026-11-06T00:00:00Z', truth: 'org:summit-boston', name: 'Summit Supply', city: 'Boston', postal: '02108' },
    { id: 'document:org:summit-denver', source: 'document', entityType: 'organization', runId: 'scale-document', timestamp: '2026-11-06T00:00:00Z', truth: 'org:summit-denver', name: 'Summit Supply', city: 'Denver', postal: '80202' },
  );

  // Conflicting identifiers: same name, different LEI. Must stay apart.
  records.push(
    { id: 'gleif:synth:conflict-a', source: 'gleif', entityType: 'organization', runId: 'scale-gleif', timestamp: '2026-11-01T00:00:00Z', truth: 'org:conflict-a', name: 'Harbor Lights Inc', lei: 'SYNTHCONFLICTA000001', city: 'Salem' },
    { id: 'edgar:synth:conflict-b', source: 'edgar', entityType: 'organization', runId: 'scale-edgar', timestamp: '2026-11-02T00:00:00Z', truth: 'org:conflict-b', name: 'Harbor Lights Inc', lei: 'SYNTHCONFLICTB000001', cik: '0001999001', region: 'OR' },
  );

  // Typo / abbreviation pair with no identifier.
  records.push(
    { id: 'shop:org:typo', source: 'shop', entityType: 'organization', runId: 'scale-shop', timestamp: '2026-11-06T00:00:00Z', truth: 'org:meadow', name: 'Meadowbrook Trading Corp', city: 'Tulsa' },
    { id: 'llm:org:typo', source: 'llm', entityType: 'organization', runId: 'scale-llm', timestamp: '2026-11-07T00:00:00Z', truth: 'org:meadow', name: 'Meadowbrook Trading Corporation', city: 'Tulsa' },
  );

  const people = [
    ['mira', 'Mira Shah', 'mira.shah@example.com'],
    ['owen', 'Owen Blake', 'owen.blake@example.com'],
    ['lena', 'Lena Ortiz', 'lena.ortiz@example.com'],
    ['hugo', 'Hugo Chen', 'hugo.chen@example.com'],
    ['nina', 'Nina Patel', 'nina.patel@example.com'],
    ['joel', 'Joel Kim', 'joel.kim@example.com'],
    ['ruth', 'Ruth Adler', 'ruth.adler@example.com'],
    ['seth', 'Seth Moran', 'seth.moran@example.com'],
    ['ivy', 'Ivy Navarro', 'ivy.navarro@example.com'],
    ['paul', 'Paul Singh', 'paul.singh@example.com'],
  ];
  people.forEach(([key, name, email], i) => {
    const truth = `person:${key}`;
    records.push(
      { id: `shop:person:${key}`, source: 'shop', entityType: 'person', runId: 'scale-shop', timestamp: '2026-11-06T00:00:00Z', truth, name, email, city: i % 2 ? 'Reno' : 'Ames' },
      { id: `document:person:${key}`, source: 'document', entityType: 'person', runId: 'scale-document', timestamp: '2026-11-07T00:00:00Z', truth, name: name.replace(' ', ' M. '), email },
    );
    if (i % 2 === 0) records.push({ id: `llm:person:${key}`, source: 'llm', entityType: 'person', runId: 'scale-llm', timestamp: '2026-11-08T00:00:00Z', truth, name, email });
  });
  records.push(
    { id: 'shop:person:namesake-a', source: 'shop', entityType: 'person', runId: 'scale-shop', timestamp: '2026-11-06T00:00:00Z', truth: 'person:alex-ames', name: 'Alex Rivera', email: 'alex.ames@example.com', city: 'Ames' },
    { id: 'osint:person:namesake-b', source: 'osint', entityType: 'person', runId: 'scale-osint', timestamp: '2026-11-09T00:00:00Z', truth: 'person:alex-reno', name: 'Alex Rivera', email: 'alex.reno@example.com', city: 'Reno' },
  );

  const places = [
    ['boise', 'Boise', 43.615, -116.202],
    ['madison', 'Madison', 43.073, -89.401],
    ['tulsa', 'Tulsa', 36.154, -95.993],
    ['reno', 'Reno', 39.53, -119.814],
    ['ames', 'Ames', 42.031, -93.632],
    ['salem', 'Salem', 44.943, -123.035],
    ['albany', 'Albany', 42.653, -73.756],
    ['bend', 'Bend', 44.058, -121.315],
  ];
  places.forEach(([key, name, lat, lon]) => {
    const truth = `place:${key}`;
    records.push(
      { id: `geo:place:${key}`, source: 'geo', entityType: 'place', runId: 'scale-geo', timestamp: '2026-11-10T00:00:00Z', truth, name, lat, lon, country: 'US' },
      { id: `osint:place:${key}`, source: 'osint', entityType: 'place', runId: 'scale-osint', timestamp: '2026-11-11T00:00:00Z', truth, name: `${name} City`, lat: lat + 0.002, lon: lon - 0.002, country: 'US' },
    );
  });
  records.push(
    { id: 'geo:place:springfield-il', source: 'geo', entityType: 'place', runId: 'scale-geo', timestamp: '2026-11-10T00:00:00Z', truth: 'place:springfield-il', name: 'Springfield', lat: 39.781, lon: -89.65, region: 'IL', country: 'US' },
    { id: 'osint:place:springfield-mo', source: 'osint', entityType: 'place', runId: 'scale-osint', timestamp: '2026-11-11T00:00:00Z', truth: 'place:springfield-mo', name: 'Springfield', lat: 37.209, lon: -93.292, region: 'MO', country: 'US' },
  );

  for (let i = 0; i < 8; i++) {
    const truth = `account:ops-${i}`;
    records.push(
      { id: `shop:account:ops-${i}`, source: 'shop', entityType: 'account', runId: 'scale-shop', timestamp: '2026-11-12T00:00:00Z', truth, name: `Ops Account ${i}`, accountId: `ACCT-SYN-${i}`, institution: 'North Harbor Bank' },
      { id: `llm:account:ops-${i}`, source: 'llm', entityType: 'account', runId: 'scale-llm', timestamp: '2026-11-13T00:00:00Z', truth, name: `Ops Account ${i} LLC`, accountId: `ACCT-SYN-${i}`, institution: 'North Harbor Bank NA' },
    );
  }

  const singletons = [
    ['org', 'shop', 'Lone Pine LLC'],
    ['org', 'document', 'Quiet Harbor Inc'],
    ['org', 'osint', 'Cedar Mill Co'],
    ['person', 'shop', 'Casey Quinn'],
    ['person', 'document', 'Riley Moss'],
    ['place', 'geo', 'Nowhere Flats'],
    ['account', 'shop', 'Dormant Account'],
    ['org', 'gleif', 'Isolated Filing Corp'],
  ];
  singletons.forEach(([kind, source, name], i) => {
    records.push({
      id: `${source}:solo:${i}`,
      source,
      entityType: kind === 'org' ? 'organization' : kind,
      runId: `scale-${source}`,
      timestamp: '2026-11-14T00:00:00Z',
      truth: `solo:${i}`,
      name,
      email: kind === 'person' ? `solo${i}@example.com` : undefined,
      lat: kind === 'place' ? 10 + i : undefined,
      lon: kind === 'place' ? 20 + i : undefined,
      accountId: kind === 'account' ? `SOLO-${i}` : undefined,
    });
  });

  return stampSplit(records);
}

export function labeledFixture() {
  const records = stampSplit([
    ...gleifRecords(),
    ...edgarRecords(),
    ...fdicRecords(),
    ...ffiecRecords(),
    ...personRecords(),
    ...placeRecords(),
    ...accountRecords(),
    ...scaleFixture(),
  ]);
  return {
    records,
    truth: Object.fromEntries(records.map(r => [r.id, r.truth])),
    splits: {
      dev: records.filter(r => r.split === 'dev').map(r => r.id),
      holdout: records.filter(r => r.split === 'holdout').map(r => r.id),
    },
  };
}

export function pairwiseTruth(truth) {
  const ids = Object.keys(truth);
  const pairs = [];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      pairs.push({ a: ids[i], b: ids[j], same: truth[ids[i]] === truth[ids[j]] });
    }
  }
  return pairs;
}

export function scoreClusters(engine, truth) {
  const pairs = pairwiseTruth(truth);
  let tp = 0, fp = 0, fn = 0, tn = 0;
  for (const pair of pairs) {
    const left = engine.records.get(pair.a);
    const right = engine.records.get(pair.b);
    if (!left || !right || left.entityType !== right.entityType) {
      if (!pair.same) tn++;
      else fn++;
      continue;
    }
    const predicted = engine.recordCluster.get(pair.a) && engine.recordCluster.get(pair.a) === engine.recordCluster.get(pair.b);
    if (predicted && pair.same) tp++;
    else if (predicted && !pair.same) fp++;
    else if (!predicted && pair.same) fn++;
    else tn++;
  }
  const precision = tp + fp ? tp / (tp + fp) : 1;
  const recall = tp + fn ? tp / (tp + fn) : 1;
  const f1 = precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
  return { tp, fp, fn, tn, precision, recall, f1, pairs: pairs.length };
}

export function scoreSplit(engine, fixture, split) {
  const ids = new Set((fixture.records || []).filter(r => r.split === split).map(r => r.id));
  const truth = Object.fromEntries(Object.entries(fixture.truth).filter(([id]) => ids.has(id)));
  return { split, records: ids.size, ...scoreClusters(engine, truth) };
}
