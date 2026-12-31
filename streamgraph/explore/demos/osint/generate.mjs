// Deterministic synthetic OSINT investigation. No real people. Organizations,
// vessels, aircraft, and events are invented. Coordinates use public-domain
// geography (Norfolk, Baltimore, Rotterdam, and nearby water).
//   node explore/demos/osint/generate.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const START = Date.parse('2026-10-06T12:00:00Z');
const DAY = 86400000;

const FIRST = ['Asha', 'Ben', 'Cora', 'Drew', 'Elena', 'Farid', 'Gita', 'Hugo', 'Ivy', 'Jonah', 'Kira', 'Luis', 'Mina', 'Nico', 'Owen', 'Pia', 'Quinn', 'Rosa', 'Seth', 'Tess', 'Uma', 'Vince', 'Willa', 'Yuri', 'Zane'];
const LAST = ['Adler', 'Boone', 'Cho', 'Diaz', 'Ellis', 'Frost', 'Grant', 'Hale', 'Ibarra', 'Jules', 'Kemp', 'Lang', 'Moss', 'Nash', 'Ortiz', 'Perez', 'Quill', 'Reed', 'Shaw', 'Trent', 'Underwood', 'Voss', 'Wade', 'Xu', 'York'];
const ORG_A = ['Amber', 'Birch', 'Cedar', 'Dune', 'Elm', 'Flint', 'Grove', 'Harbor', 'Ivory', 'Juniper', 'Keel', 'Lumen', 'Maple', 'Nimbus', 'Oak', 'Pine', 'Quartz', 'Reed', 'Slate', 'Tide'];
const ORG_B = ['Logistics', 'Holdings', 'Trading', 'Partners', 'Services', 'Maritime', 'Air', 'Supply', 'Transit', 'Works'];

function iso(day, hour = 12) {
  return new Date(START + day * DAY + hour * 3600000).toISOString();
}

function nid(label, key) { return `${label}:${key}`; }

function pick(list, i) { return list[i % list.length]; }

export function buildOsintFixture() {
  const nodes = [];
  const links = [];
  const matchRecords = [];
  const seen = new Set();

  const addNode = (label, key, props) => {
    const id = nid(label, key);
    if (seen.has(id)) throw new Error(`duplicate node ${id}`);
    seen.add(id);
    const ts = props.ts || iso(0);
    nodes.push({
      id, label, key,
      props: {
        name: props.name || key,
        ts,
        source: props.source || 'osint-demo',
        license: 'MIT',
        synthetic: true,
        ...props,
        ts,
      },
    });
    return id;
  };
  const addLink = (type, from, to, props = {}) => {
    if (!seen.has(from) || !seen.has(to)) throw new Error(`dangling ${type} ${from} -> ${to}`);
    links.push({ type, from, to, props: { ts: props.ts || iso(0), source: 'osint-demo', license: 'MIT', ...props } });
  };

  // --- core cast ---
  const ridge = addNode('Organization', 'highlander-ridge', {
    name: 'Highlander Ridge LLC', kind: 'consultancy', veteranOwned: true,
    summary: 'Veteran-owned IT consultancy. Fictional sales-demo subject.',
    lat: 36.8508, lon: -76.2859, city: 'Norfolk', region: 'VA', country: 'US',
    ts: iso(0), marking: 'INTERNAL',
    property_markings: { summary: 'INTERNAL' },
  });
  const northglass = addNode('Organization', 'northglass-maritime', {
    name: 'Northglass Maritime Holdings', kind: 'sanctioned-style',
    summary: 'Fictional sanctioned-style shipping holding company.',
    lat: 51.9244, lon: 4.4777, city: 'Rotterdam', country: 'NL',
    ts: iso(2), marking: 'INTERNAL',
  });
  const broker = addNode('Person', 'mara-ellison', {
    name: 'Mara Ellison', role: 'broker',
    email: 'mara.ellison@northglass-demo.example',
    phone: '+1-555-0148',
    dob: '1984-03-12',
    lat: 39.2904, lon: -76.6122, city: 'Baltimore', country: 'US',
    ts: iso(4), marking: 'INTERNAL',
    property_markings: { email: 'PII', phone: 'PII', dob: 'PII' },
  });
  const ridgeLead = addNode('Person', 'cole-harlan', {
    name: 'Cole Harlan', role: 'managing-partner',
    email: 'cole.harlan@highlander-ridge.example',
    phone: '+1-555-0101',
    dob: '1979-11-02',
    lat: 36.8529, lon: -76.2911, city: 'Norfolk', country: 'US',
    ts: iso(0), marking: 'INTERNAL',
    property_markings: { email: 'PII', phone: 'PII', dob: 'PII' },
  });
  const northglassLead = addNode('Person', 'iren-voss', {
    name: 'Iren Voss', role: 'director',
    email: 'iren.voss@northglass-demo.example',
    phone: '+31-555-0199',
    lat: 51.9225, lon: 4.4792, city: 'Rotterdam', country: 'NL',
    ts: iso(3), marking: 'INTERNAL',
    property_markings: { email: 'PII', phone: 'PII' },
  });

  addLink('WORKS_AT', ridgeLead, ridge, { ts: iso(0) });
  addLink('DIRECTS', northglassLead, northglass, { ts: iso(3) });
  addLink('BROKERS_FOR', broker, ridge, { ts: iso(8), note: 'Introduced as a freight consultant' });
  addLink('BROKERS_FOR', broker, northglass, { ts: iso(11), note: 'Moves cargo paperwork for Northglass' });

  // duplicate identity records (cross-source)
  const maraPayroll = addNode('Person', 'mara-ellison-payroll', {
    name: 'M. Ellison', role: 'contractor', source: 'payroll',
    email: 'mara.ellison@northglass-demo.example',
    phone: '5550148', city: 'Baltimore',
    ts: iso(9), marking: 'INTERNAL',
    property_markings: { email: 'PII', phone: 'PII' },
  });
  const maraManifest = addNode('Person', 'mara-elison-manifest', {
    name: 'Mara Elison', role: 'consignee-agent', source: 'shipping',
    email: 'm.ellison@ridge-freight.example',
    phone: '+1-555-0148', city: 'Baltimore',
    ts: iso(14), marking: 'INTERNAL',
    property_markings: { email: 'PII', phone: 'PII' },
  });
  const ridgeAlias = addNode('Organization', 'highlander-ridge-consulting', {
    name: 'Highlander Ridge Consulting', source: 'registry',
    city: 'Norfolk', region: 'VA', country: 'US',
    lat: 36.8512, lon: -76.2864, ts: iso(1),
  });
  addLink('ALIAS_OF', maraPayroll, broker, { ts: iso(9) });
  addLink('ALIAS_OF', maraManifest, broker, { ts: iso(14) });
  addLink('ALIAS_OF', ridgeAlias, ridge, { ts: iso(1) });

  matchRecords.push(
    { id: broker, source: 'osint', entityType: 'person', runId: 'osint-demo', timestamp: iso(4), name: 'Mara Ellison', email: 'mara.ellison@northglass-demo.example', phone: '+1-555-0148', city: 'Baltimore' },
    { id: maraPayroll, source: 'payroll', entityType: 'person', runId: 'osint-demo', timestamp: iso(9), name: 'M. Ellison', email: 'mara.ellison@northglass-demo.example', phone: '5550148', city: 'Baltimore' },
    { id: maraManifest, source: 'shipping', entityType: 'person', runId: 'osint-demo', timestamp: iso(14), name: 'Mara Elison', email: 'm.ellison@ridge-freight.example', phone: '+1-555-0148', city: 'Baltimore' },
    { id: ridge, source: 'osint', entityType: 'organization', runId: 'osint-demo', timestamp: iso(0), name: 'Highlander Ridge LLC', address: '100 Harbor View', city: 'Norfolk', region: 'VA', country: 'US' },
    { id: ridgeAlias, source: 'registry', entityType: 'organization', runId: 'osint-demo', timestamp: iso(1), name: 'Highlander Ridge Consulting', address: '100 Harbor View', city: 'Norfolk', region: 'VA', country: 'US' },
    { id: northglass, source: 'osint', entityType: 'organization', runId: 'osint-demo', timestamp: iso(2), name: 'Northglass Maritime Holdings', city: 'Rotterdam', country: 'NL' },
    { id: 'Organization:northglass-maritime-ltd', source: 'registry', entityType: 'organization', runId: 'osint-demo', timestamp: iso(5), name: 'Northglass Maritime Ltd', city: 'Rotterdam', country: 'NL' },
  );

  const northglassLtd = addNode('Organization', 'northglass-maritime-ltd', {
    name: 'Northglass Maritime Ltd', source: 'registry',
    city: 'Rotterdam', country: 'NL', lat: 51.925, lon: 4.48, ts: iso(5),
  });
  addLink('ALIAS_OF', northglassLtd, northglass, { ts: iso(5) });

  // shell companies
  const shells = [];
  for (let i = 0; i < 18; i++) {
    const key = `shell-${String(i + 1).padStart(2, '0')}`;
    const name = `${pick(ORG_A, i)} ${pick(ORG_B, i + 3)} ${i + 1}`;
    const lat = 36.84 + (i % 6) * 0.03;
    const lon = -76.30 + Math.floor(i / 6) * 0.04;
    const id = addNode('Organization', key, {
      name, kind: 'shell', city: i < 12 ? 'Norfolk' : 'Baltimore', country: 'US',
      lat, lon, ts: iso(2 + (i % 10)), marking: 'INTERNAL',
    });
    shells.push(id);
    addLink('OWNED_VIA', broker, id, { ts: iso(6 + (i % 8)) });
  }

  // staff, captains, clerks
  const people = [ridgeLead, broker, northglassLead];
  for (let i = 0; i < 42; i++) {
    const name = `${pick(FIRST, i)} ${pick(LAST, i + 4)}`;
    const key = `person-${String(i + 1).padStart(2, '0')}`;
    const atRidge = i < 14;
    const id = addNode('Person', key, {
      name, role: atRidge ? 'staff' : i < 28 ? 'crew' : 'clerk',
      email: `${pick(FIRST, i).toLowerCase()}.${pick(LAST, i + 4).toLowerCase()}@demo.example`,
      phone: `+1-555-${String(200 + i).padStart(4, '0')}`,
      lat: atRidge ? 36.85 + (i % 5) * 0.01 : 39.28 + (i % 5) * 0.01,
      lon: atRidge ? -76.29 - (i % 4) * 0.01 : -76.61 - (i % 4) * 0.01,
      city: atRidge ? 'Norfolk' : 'Baltimore', country: 'US',
      ts: iso(i % 20), marking: 'INTERNAL',
      property_markings: { email: 'PII', phone: 'PII' },
    });
    people.push(id);
    addLink('WORKS_AT', id, atRidge ? ridge : shells[i % shells.length], { ts: iso(i % 20) });
  }

  // extra orgs: vendors and cut-outs
  const vendors = [];
  for (let i = 0; i < 16; i++) {
    const id = addNode('Organization', `vendor-${String(i + 1).padStart(2, '0')}`, {
      name: `${pick(ORG_A, i + 7)} ${pick(ORG_B, i)}`,
      kind: 'vendor', city: i % 2 ? 'Norfolk' : 'Baltimore', country: 'US',
      lat: 36.86 + (i % 4) * 0.02, lon: -76.27 - (i % 4) * 0.02,
      ts: iso(1 + i),
    });
    vendors.push(id);
    addLink('CONTRACTS', ridge, id, { ts: iso(2 + i) });
  }

  // addresses, phones, emails, domains
  const places = [
    ['norfolk-office', 'Highlander Ridge office', 36.8508, -76.2859, 'Norfolk'],
    ['baltimore-drop', 'Baltimore freight desk', 39.2904, -76.6122, 'Baltimore'],
    ['rotterdam-pier', 'Rotterdam pier 14', 51.9244, 4.4777, 'Rotterdam'],
    ['kestrel-yard', 'Kestrel Yard', 36.91, -76.18, 'Norfolk'],
    ['chesapeake-anchorage', 'Chesapeake anchorage', 37.05, -76.08, 'Chesapeake Bay'],
  ];
  const placeIds = [];
  for (const [key, name, lat, lon, city] of places) {
    placeIds.push(addNode('Place', key, { name, lat, lon, city, country: city === 'Rotterdam' ? 'NL' : 'US', ts: iso(0) }));
  }
  addLink('LOCATED_AT', ridge, placeIds[0], { ts: iso(0) });
  addLink('LOCATED_AT', broker, placeIds[1], { ts: iso(4) });
  addLink('LOCATED_AT', northglass, placeIds[2], { ts: iso(2) });
  addLink('LOCATED_AT', shells[0], placeIds[3], { ts: iso(6) });

  for (let i = 0; i < 24; i++) {
    const id = addNode('Address', `addr-${String(i + 1).padStart(2, '0')}`, {
      name: `${100 + i} Demo Street, ${i % 2 ? 'Norfolk' : 'Baltimore'}`,
      lat: (i % 2 ? 36.85 : 39.29) + (i % 5) * 0.005,
      lon: (i % 2 ? -76.28 : -76.61) - (i % 5) * 0.005,
      ts: iso(i % 18), marking: 'INTERNAL',
      property_markings: { name: 'INTERNAL' },
    });
    addLink('HAS_ADDRESS', i < 12 ? shells[i % shells.length] : people[i % people.length], id, { ts: iso(i % 18) });
  }

  const indicators = [];
  for (let i = 0; i < 28; i++) {
    const phone = addNode('Phone', `phone-${String(i + 1).padStart(2, '0')}`, {
      name: `+1-555-${String(300 + i).padStart(4, '0')}`,
      ts: iso(i % 21), marking: 'PII',
    });
    const email = addNode('Email', `email-${String(i + 1).padStart(2, '0')}`, {
      name: `desk${i + 1}@${i % 3 === 0 ? 'northglass-demo' : 'ridge-freight'}.example`,
      ts: iso(i % 21), marking: 'PII',
    });
    indicators.push(phone, email);
    addLink('USES_PHONE', people[i % people.length], phone, { ts: iso(i % 21) });
    addLink('USES_EMAIL', people[(i + 3) % people.length], email, { ts: iso(i % 21) });
  }
  const domains = [];
  for (let i = 0; i < 12; i++) {
    const id = addNode('Domain', `domain-${String(i + 1).padStart(2, '0')}`, {
      name: i < 4 ? `ops${i + 1}.highlander-ridge.example` : i < 8 ? `freight${i}.ridge-freight.example` : `hold${i}.northglass-demo.example`,
      ts: iso(3 + i),
    });
    domains.push(id);
    addLink('REGISTERS', i < 4 ? ridge : i < 8 ? shells[i] : northglass, id, { ts: iso(3 + i) });
  }

  // accounts and money path through the broker
  const ridgeAcct = addNode('Account', 'ridge-operating', { name: 'Highlander Ridge operating', institution: 'Harbor Demo Bank', ts: iso(0), marking: 'INTERNAL' });
  const shellAcct = addNode('Account', 'shell-clearing', { name: 'Amber Logistics clearing', institution: 'Tide Demo Bank', ts: iso(7), marking: 'INTERNAL' });
  const brokerAcct = addNode('Account', 'ellison-clearing', { name: 'Ellison clearing', institution: 'Chesapeake Demo Bank', ts: iso(8), marking: 'INTERNAL', property_markings: { name: 'PII' } });
  const glassAcct = addNode('Account', 'northglass-treasury', { name: 'Northglass treasury', institution: 'Maas Demo Bank', ts: iso(2), marking: 'INTERNAL' });
  addLink('HOLDS', ridge, ridgeAcct, { ts: iso(0) });
  addLink('HOLDS', shells[0], shellAcct, { ts: iso(7) });
  addLink('HOLDS', broker, brokerAcct, { ts: iso(8) });
  addLink('HOLDS', northglass, glassAcct, { ts: iso(2) });

  const money = [
    ['pay-01', ridgeAcct, shellAcct, 48000, 10, 'IT subcontract invoice HR-441'],
    ['pay-02', shellAcct, brokerAcct, 46500, 12, 'Freight consulting retainer'],
    ['pay-03', brokerAcct, glassAcct, 45200, 15, 'Northglass cargo settlement'],
    ['pay-04', ridgeAcct, shellAcct, 22000, 18, 'Follow-on support invoice HR-458'],
    ['pay-05', shellAcct, brokerAcct, 21000, 20, 'Second freight retainer'],
    ['pay-06', brokerAcct, glassAcct, 19800, 23, 'Second Northglass settlement'],
  ];
  const transfers = [];
  for (const [key, from, to, amount, day, memo] of money) {
    const id = addNode('Transfer', key, {
      name: memo, amount, currency: 'USD', ts: iso(day), marking: 'INTERNAL',
      property_markings: { amount: 'INTERNAL', memo: 'INTERNAL' }, memo,
    });
    transfers.push(id);
    addLink('SENT', from, id, { ts: iso(day), amount });
    addLink('RECEIVED', id, to, { ts: iso(day), amount });
  }
  // extra transfers among shells so the graph is dense but the broker path stays unique
  for (let i = 0; i < 36; i++) {
    const id = addNode('Transfer', `xfer-${String(i + 1).padStart(2, '0')}`, {
      name: `Internal transfer ${i + 1}`, amount: 1200 + i * 75, currency: 'USD',
      ts: iso(5 + (i % 25)), marking: 'INTERNAL',
    });
    transfers.push(id);
    addLink('SENT', ridgeAcct, id, { ts: iso(5 + (i % 25)) });
    addLink('RECEIVED', id, ridgeAcct, { ts: iso(5 + (i % 25)) });
  }

  // vessels and aircraft
  const vessels = [];
  const vesselNames = ['Kestrel Wind', 'Ridge Runner', 'Northglass Tide', 'Amber Wake', 'Pier Fourteen', 'Bay Lantern', 'Maas Runner', 'Cinder Keel'];
  for (let i = 0; i < vesselNames.length; i++) {
    const id = addNode('Vessel', `vessel-${i + 1}`, {
      name: vesselNames[i], imo: `IMO-DEMO-${1000 + i}`,
      lat: 36.95 + i * 0.08, lon: -76.1 + i * 0.15,
      ts: iso(7 + i),
    });
    vessels.push(id);
    addLink('OPERATES', i < 3 ? northglass : shells[i % shells.length], id, { ts: iso(7 + i) });
    addLink('LAST_SEEN', id, i < 3 ? placeIds[2] : placeIds[i % 2 === 0 ? 3 : 1], { ts: iso(10 + i) });
  }
  const aircraft = [];
  for (let i = 0; i < 4; i++) {
    const id = addNode('Aircraft', `aircraft-${i + 1}`, {
      name: `Demo lift ${i + 1}`, tail: `N-HR${10 + i}`,
      lat: 36.9 + i * 0.05, lon: -76.2 - i * 0.04, ts: iso(11 + i),
    });
    aircraft.push(id);
    addLink('OPERATES', i < 2 ? northglass : shells[i], id, { ts: iso(11 + i) });
  }

  // shipments over several weeks
  for (let i = 0; i < 20; i++) {
    const id = addNode('Shipment', `ship-${String(i + 1).padStart(2, '0')}`, {
      name: `Cargo lot ${i + 1}`,
      lat: 36.9 + (i % 8) * 0.12, lon: -76.2 + (i % 6) * 0.2,
      ts: iso(8 + i),
    });
    const northglassLot = i % 2 === 1;
    addLink('CARRIED_BY', id, northglassLot ? vessels[i % 3] : vessels[3 + (i % 5)], { ts: iso(8 + i) });
    addLink('CONSIGNED_TO', id, northglassLot ? northglass : shells[i % shells.length], { ts: iso(8 + i) });
    addLink('ARRANGED_BY', broker, id, { ts: iso(8 + i) });
  }

  // news / RSS-style reports and extracted documents
  const headlines = [
    'Norfolk consultancy wins coastal IT support work',
    'Baltimore freight desk adds after-hours filings',
    'Unnamed holding firm books Rotterdam pier slot',
    'Kestrel Yard lease changes hands twice in a week',
    'Chesapeake anchorage logs an unscheduled tanker stop',
    'Invoice trail links Ridge subcontractors to a new clearing account',
    'Manifest lists Elison as consignee agent in Baltimore',
    'Northglass Ltd appears on a second registry extract',
  ];
  for (let i = 0; i < 24; i++) {
    const id = addNode('NewsReport', `news-${String(i + 1).padStart(2, '0')}`, {
      name: headlines[i % headlines.length] + (i >= headlines.length ? ` (${i + 1})` : ''),
      outlet: i % 2 ? 'Harbor Demo Wire' : 'Ridgehaven Daily',
      lat: 36.85 + (i % 5) * 0.04, lon: -76.28 - (i % 4) * 0.05,
      ts: iso(1 + i), marking: 'PUBLIC',
    });
    addLink('MENTIONS', id, i % 3 === 0 ? ridge : i % 3 === 1 ? broker : northglass, { ts: iso(1 + i) });
  }
  for (let i = 0; i < 16; i++) {
    const doc = addNode('Document', `doc-${String(i + 1).padStart(2, '0')}`, {
      name: i % 2 ? `Invoice extract HR-${440 + i}` : `Bill of lading BL-${200 + i}`,
      file_type: i % 2 ? 'pdf' : 'eml',
      ts: iso(6 + i), marking: 'INTERNAL',
    });
    const section = addNode('Section', `sec-${String(i + 1).padStart(2, '0')}`, {
      name: `Extracted paragraph ${i + 1}`,
      text: i % 2
        ? 'Payment instructed through Ellison clearing after a Highlander Ridge subcontract.'
        : 'Consignee agent listed as Mara Elison, Baltimore freight desk.',
      ts: iso(6 + i), marking: 'INTERNAL',
    });
    addLink('HAS_SECTION', doc, section, { ts: iso(6 + i) });
    addLink('EXTRACTED', section, i % 2 ? broker : transfers[i % transfers.length], { ts: iso(6 + i) });
  }

  // filler events so the timeline has a readable pulse
  for (let i = 0; i < 30; i++) {
    const id = addNode('Event', `event-${String(i + 1).padStart(2, '0')}`, {
      name: `Watch note ${i + 1}`,
      lat: 36.88 + (i % 7) * 0.03, lon: -76.25 + (i % 5) * 0.04,
      ts: iso(i % 28),
    });
    addLink('OBSERVED', people[i % people.length], id, { ts: iso(i % 28) });
  }

  const storyline = {
    title: 'Highlander Ridge OSINT demo',
    openingView: 'osint-opening',
    style: '/explore/osint-style.json',
    path: {
      from: ridge,
      to: northglass,
      via: broker,
      exploreFrom: `sg:node:${ridge}`,
      exploreTo: `sg:node:${northglass}`,
      exploreVia: `sg:node:${broker}`,
    },
    brokerId: broker,
    reviewHint: 'Resolve Mara Ellison across payroll, shipping, and the investigation file.',
    steps: [
      { id: 'open', title: 'Open the investigation', body: 'Highlander Ridge is a veteran-owned IT consultancy. Start from the opening view and confirm the firm, its staff, and the first vendors.', view: 'osint-opening', action: 'view' },
      { id: 'broker', title: 'Find the broker', body: 'Run Analyze → betweenness, or load this step. Mara Ellison sits between the consultancy cluster and Northglass Maritime Holdings.', view: 'osint-broker', action: 'analyze', node: broker },
      { id: 'money', title: 'Follow the money path', body: 'Open Paths and find the route from Highlander Ridge to Northglass. The transfers pass through the Ellison clearing account.', view: 'osint-money', action: 'path', from: ridge, to: northglass },
      { id: 'duplicates', title: 'Resolve duplicate identities', body: 'Payroll, shipping, and the investigation file spell the same people differently. Open the review queue and compare the pending pairs.', view: 'osint-duplicates', action: 'review' },
      { id: 'timeline', title: 'Play the timeline', body: 'Use the time slider or Play. Invoices, vessel calls, and news notes land over several weeks in October and November 2026.', view: 'osint-timeline', action: 'time' },
      { id: 'map', title: 'See it on the map', body: 'Switch to Map. Offices, the Baltimore freight desk, Kestrel Yard, Chesapeake positions, and Rotterdam sit on public geography.', view: 'osint-map', action: 'map' },
    ],
  };

  const bridgeLinks = links.filter(l =>
    (l.from === broker || l.to === broker || l.from === brokerAcct || l.to === brokerAcct)
    && ['BROKERS_FOR', 'HOLDS', 'SENT', 'RECEIVED', 'ARRANGED_BY'].includes(l.type),
  );

  return {
    meta: {
      name: 'Highlander Ridge OSINT demo',
      license: 'MIT',
      synthetic: true,
      generated: '2026-12-31',
      note: 'Fully synthetic. No real people. Place coordinates use public geography.',
      nodes: nodes.length,
      links: links.length,
    },
    nodes,
    links,
    matchRecords,
    storyline,
    bridgeLinkKeys: bridgeLinks.map(l => `${l.type}|${l.from}|${l.to}`),
    ids: {
      ridge, northglass, broker, ridgeLead, ridgeAcct, brokerAcct, glassAcct, shellAcct,
    },
  };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const fixture = buildOsintFixture();
  if (fixture.nodes.length < 300 || fixture.nodes.length > 800) {
    throw new Error(`node count ${fixture.nodes.length} is outside 300-800`);
  }
  writeFileSync(join(DIR, 'fixture.json'), JSON.stringify(fixture));
  writeFileSync(join(DIR, 'storyline.json'), JSON.stringify(fixture.storyline, null, 2));
  console.log(`wrote ${fixture.nodes.length} nodes, ${fixture.links.length} links`);
}
