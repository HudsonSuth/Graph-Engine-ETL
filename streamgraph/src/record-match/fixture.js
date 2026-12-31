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

export function labeledFixture() {
  const records = [
    ...gleifRecords(),
    ...edgarRecords(),
    ...fdicRecords(),
    ...ffiecRecords(),
    ...personRecords(),
    ...placeRecords(),
    ...accountRecords(),
  ];
  return { records, truth: Object.fromEntries(records.map(r => [r.id, r.truth])) };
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
  return { tp, fp, fn, tn, precision, recall, pairs: pairs.length };
}
