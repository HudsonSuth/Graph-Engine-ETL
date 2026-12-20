// FIBO financial demo graph: FIBO EXMP individuals (MIT), a small GLEIF LEI slice (CC0),
// and public-domain SEC EDGAR, FDIC BankFind, and FFIEC NIC slices.
// STREAMGRAPH_FIBO=wrong drops ownership links, FIBO types, license/provenance, and the
// EDGAR/FDIC/FFIEC sources so the suite can prove those checks.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore, nodeId } from '../../../src/graph.js';
import { localName, parseFiboRdfFile } from './parse-rdf.js';

export const FIBO_DIR = dirname(fileURLToPath(import.meta.url));
export const FIXTURES = join(FIBO_DIR, 'fixtures');
export const FIBO_WRONG = () => process.env.STREAMGRAPH_FIBO === 'wrong';

export const FIBO = Object.freeze({
  LegalEntity: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/LegalPersons/LegalEntity',
  FormalOrganization: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/FormalBusinessOrganizations/FormalOrganization',
  ForProfitCorporation: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/CorporateBodies/ForProfitCorporation',
  PubliclyHeldCompany: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/CorporateBodies/PubliclyHeldCompany',
  Corporation: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/CorporateBodies/Corporation',
  PrivateCompanyWithLimitedLiability: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/CorporateBodies/PrivateCompanyWithLimitedLiability',
  LegalEntityIdentifier: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/LEIEntities/LegalEntityIdentifier',
  RegistrationIdentifier: 'https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/CorporateBodies/RegistrationIdentifier',
  FinancialHoldingCompany: 'https://spec.edmcouncil.org/fibo/ontology/FBC/FunctionalEntities/NorthAmericanEntities/USFinancialServicesEntities/FinancialHoldingCompany',
  ShareIssuer: 'https://spec.edmcouncil.org/fibo/ontology/SEC/Equities/EquityInstruments/ShareIssuer',
  ListedShare: 'https://spec.edmcouncil.org/fibo/ontology/SEC/Equities/EquityInstruments/ListedShare',
  DirectConsolidation: 'https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/OwnershipParties/DirectConsolidation',
  FinancialReport: 'https://spec.edmcouncil.org/fibo/ontology/FND/Accounting/AccountingEquity/Equity',
  Branch: 'https://spec.edmcouncil.org/fibo/ontology/FBC/FunctionalEntities/FinancialServicesEntities/FinancialServiceProvider',
  hasSubsidiary: 'https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/CorporateControl/hasSubsidiary',
  owns: 'https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/Ownership/owns',
  isPlayedBy: 'https://www.omg.org/spec/Commons/RolesAndCompositions/isPlayedBy',
  isIssuedBy: 'https://spec.edmcouncil.org/fibo/ontology/FND/Relations/Relations/isIssuedBy',
  identifies: 'https://www.omg.org/spec/Commons/Identifiers/identifies',
  hasLegalName: 'https://spec.edmcouncil.org/fibo/ontology/FND/Relations/Relations/hasLegalName',
});

const LEGAL_TYPES = new Set([
  'ForProfitCorporation', 'PubliclyHeldCompany', 'Corporation', 'PrivateCompanyWithLimitedLiability',
  'LegalEntity', 'FormalOrganization', 'LimitedLiabilityCompany', 'StockCorporation',
]);
const FUNCTIONAL_TYPES = new Set([
  'FinancialHoldingCompany', 'ShareIssuer', 'FinancialInstitution', 'Bank', 'NationalBank',
  'DepositaryInstitution', 'FinancialServicesEntity',
]);
const IDENTIFIER_TYPES = new Set([
  'LegalEntityIdentifier', 'RegistrationIdentifier', 'RoutingTransitNumber',
  'ResearchStatisticsSupervisionDiscountIdentifier', 'FinancialInstrumentGlobalIdentifier',
  'FinancialInstrumentShortName', 'TickerSymbol', 'FDICCertificateNumber',
]);
const OWNERSHIP_TYPES = new Set(['DirectConsolidation', 'Ownership', 'MajorityOwnership', 'WhollyOwnedSubsidiary']);
const SECURITY_TYPES = new Set([
  'ListedShare', 'CommonVotingUnrestrictedFullyPaidRegisteredShare',
  'CommonNonVotingUnrestrictedFullyPaidRegisteredShare', 'Share',
]);

const OWNERSHIP_EDGES = new Set(['has_subsidiary', 'owns', 'has_owning_entity', 'has_owned_entity']);

export function loadManifest() {
  return JSON.parse(readFileSync(join(FIXTURES, 'manifest.json'), 'utf8'));
}

function sourceOf(manifest, id) {
  return (manifest.sources || []).find(s => s.id === id) || {};
}

function provenance(manifest, sourceId, nativeId, file) {
  const src = sourceOf(manifest, sourceId);
  const fileUrl = file && src.fileUrls ? src.fileUrls[file] : '';
  return {
    source: sourceId,
    url: fileUrl || src.url || '',
    license: src.license || '',
    retrieved: src.retrieved || manifest.retrieved || '',
    nativeId: String(nativeId),
    file: file || '',
  };
}

function stamp(manifest, sourceId, nativeId, file) {
  if (FIBO_WRONG()) return {};
  const p = provenance(manifest, sourceId, nativeId, file);
  return {
    source: p.source,
    license: p.license,
    retrieved: p.retrieved,
    source_url: p.url,
    source_file: p.file,
    provenance: [p],
  };
}

function pickFiboType(typeNames, fallback) {
  if (FIBO_WRONG()) return { fiboType: '', fiboIri: '' };
  const preferred = typeNames.find(n => LEGAL_TYPES.has(n) || FUNCTIONAL_TYPES.has(n) || IDENTIFIER_TYPES.has(n) || OWNERSHIP_TYPES.has(n) || SECURITY_TYPES.has(n) || n === 'FinancialReport' || n === 'Branch');
  const name = preferred || typeNames[0] || fallback;
  return { fiboType: name, fiboIri: FIBO[name] || '' };
}

function classify(ind) {
  const names = ind.typeNames;
  if (names.some(n => OWNERSHIP_TYPES.has(n)) || (ind.owned.length && ind.owner.length)) return 'Ownership';
  if (names.some(n => SECURITY_TYPES.has(n))) return 'Security';
  if (names.some(n => IDENTIFIER_TYPES.has(n)) || (ind.tag && ind.identifies.length)) return 'Identifier';
  if (names.some(n => LEGAL_TYPES.has(n)) || ind.legalName) return 'LegalEntity';
  if (names.some(n => FUNCTIONAL_TYPES.has(n)) || ind.playedBy.length) return 'FunctionalEntity';
  return null;
}

function schemeOf(ind) {
  const t = ind.typeNames.find(n => IDENTIFIER_TYPES.has(n)) || '';
  switch (t) {
    case 'LegalEntityIdentifier': return 'lei';
    case 'RegistrationIdentifier': return 'registration';
    case 'RoutingTransitNumber': return 'rtn';
    case 'ResearchStatisticsSupervisionDiscountIdentifier': return 'rssd';
    case 'FinancialInstrumentGlobalIdentifier': return 'figi';
    case 'FinancialInstrumentShortName': return 'fisn';
    case 'TickerSymbol': return 'ticker';
    case 'FDICCertificateNumber': return 'fdic';
    default: return t ? t.toLowerCase() : 'id';
  }
}

function keyOf(iri) {
  return localName(iri) || iri;
}

function addNode(nodes, node) {
  const prev = nodes.get(node.id);
  if (!prev) { nodes.set(node.id, node); return node; }
  const have = prev.props.provenance || [];
  for (const p of node.props.provenance || []) {
    if (!have.some(x => x.source === p.source && x.nativeId === p.nativeId)) have.push(p);
  }
  if (have.length) prev.props.provenance = have;
  if (!prev.props.legalName && node.props.legalName) prev.props.legalName = node.props.legalName;
  if (!prev.props.fiboType && node.props.fiboType) {
    prev.props.fiboType = node.props.fiboType;
    prev.props.fiboIri = node.props.fiboIri;
  }
  for (const key of ['assets', 'liabilities', 'equity', 'deposits', 'netIncome', 'revenues', 'reportDate', 'cik', 'rssd', 'fdicCert']) {
    if (prev.props[key] == null && node.props[key] != null) prev.props[key] = node.props[key];
  }
  return prev;
}

function addEdge(edges, seen, type, from, to, props) {
  if (!from || !to || from === to) return;
  const id = `${from}-[${type}]->${to}`;
  if (seen.has(id)) {
    const prev = edges.find(e => e.id === id);
    if (prev && props?.provenance) {
      const have = prev.props.provenance || [];
      for (const p of props.provenance) {
        if (!have.some(x => x.source === p.source && x.nativeId === p.nativeId)) have.push(p);
      }
      prev.props.provenance = have;
    }
    return;
  }
  seen.add(id);
  edges.push({ id, type, from, to, props });
}

function loadFiboIndividuals() {
  const files = [
    'DowJonesIndustrialAverageCompanies.rdf',
    'FinancialInstitutionExamples.rdf',
    'EquitiesExamples.rdf',
  ];
  const out = [];
  for (const file of files) {
    const path = join(FIXTURES, 'fibo', file);
    for (const ind of parseFiboRdfFile(path)) out.push({ ...ind, file: `fibo/${file}` });
  }
  return out;
}

function loadGleif() {
  return JSON.parse(readFileSync(join(FIXTURES, 'gleif', 'bundle.json'), 'utf8'));
}

function loadJson(rel) {
  return JSON.parse(readFileSync(join(FIXTURES, rel), 'utf8'));
}

function addProvenance(node, manifest, sourceId, nativeId, file) {
  if (!node || FIBO_WRONG()) return;
  const p = provenance(manifest, sourceId, nativeId, file);
  const have = node.props.provenance || [];
  if (!have.some(x => x.source === p.source && x.nativeId === p.nativeId)) have.push(p);
  node.props.provenance = have;
}

function identifierTargets(nodes, links, scheme, value) {
  const want = String(value);
  const schemes = scheme === 'fdic' ? new Set(['fdic', 'fdiccertificatenumber']) : new Set([scheme]);
  const hits = [];
  for (const n of nodes.values()) {
    if (n.label !== 'Identifier' || !schemes.has(n.props.scheme) || String(n.props.value) !== want) continue;
    for (const link of links) {
      if (link.type === 'identifies' && link.from === n.id) hits.push(link.to);
    }
  }
  return hits;
}

function legalEntityId(nodes, links, id) {
  const node = nodes.get(id);
  if (!node) return null;
  if (node.label === 'LegalEntity') return id;
  if (node.label === 'FunctionalEntity') {
    const played = links.find(l => l.type === 'played_by' && l.from === id);
    return played?.to || null;
  }
  if (node.label === 'Security') {
    const issued = links.find(l => l.type === 'issued_by' && l.from === id);
    return issued ? legalEntityId(nodes, links, issued.to) : null;
  }
  return null;
}

function functionalEntityId(nodes, links, id) {
  const node = nodes.get(id);
  if (!node) return null;
  if (node.label === 'FunctionalEntity') return id;
  if (node.label === 'LegalEntity') {
    const played = links.find(l => l.type === 'played_by' && l.to === id);
    return played?.from || null;
  }
  return null;
}

function resolveByIdentifier(nodes, links, scheme, value) {
  const targets = identifierTargets(nodes, links, scheme, value);
  const functional = targets.map(id => functionalEntityId(nodes, links, id)).find(Boolean) || null;
  const legal = targets.map(id => legalEntityId(nodes, links, id)).find(Boolean) || null;
  return { targets, functional, legal, any: legal || functional || targets[0] || null };
}

function normalizeName(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function resolveEdgarEntity(nodes, links, individuals, submissions) {
  if (submissions.lei) {
    const hit = resolveByIdentifier(nodes, links, 'lei', submissions.lei);
    if (hit.legal) return hit;
  }
  const byIri = new Map(individuals.map(ind => [ind.iri, ind]));
  for (const ticker of submissions.tickers || []) {
    const ident = individuals.find(ind => ind.typeNames.includes('TickerSymbol') && ind.tag === ticker);
    if (!ident) continue;
    for (const target of ident.identifies) {
      const listed = byIri.get(target);
      const shareIris = listed?.lists?.length ? listed.lists : [target];
      for (const shareIri of shareIris) {
        const share = byIri.get(shareIri);
        for (const issuerIri of share?.issuedBy || []) {
          const issuerKey = issuerIri.split(/[/#]/).pop();
          const issuerId = [...nodes.values()].find(n => n.key === issuerKey)?.id;
          if (!issuerId) continue;
          const legal = legalEntityId(nodes, links, issuerId);
          const functional = functionalEntityId(nodes, links, issuerId);
          if (legal) return { targets: [issuerId], functional, legal, any: legal };
        }
      }
    }
    const hit = resolveByIdentifier(nodes, links, 'ticker', ticker);
    if (hit.legal) return hit;
  }
  const want = normalizeName(submissions.name);
  const named = [...nodes.values()].find(n => n.label === 'LegalEntity' && (normalizeName(n.props.legalName) === want || normalizeName(n.props.name) === want));
  if (named) return { targets: [named.id], functional: functionalEntityId(nodes, links, named.id), legal: named.id, any: named.id };
  return { targets: [], functional: null, legal: null, any: null };
}

function factValue(facts, concept) {
  const rows = facts?.facts?.['us-gaap']?.[concept]?.units?.USD || [];
  return rows[0] || null;
}

function ensureIdentifier(nodes, links, seen, manifest, { scheme, value, fiboType, sourceId, nativeId, file, targetId }) {
  const existing = [...nodes.values()].find(n => n.label === 'Identifier' && n.props.scheme === scheme && String(n.props.value) === String(value));
  const identId = existing?.id || nodeId('Identifier', `${scheme}:${value}`);
  if (!existing) {
    const types = pickFiboType([fiboType], fiboType);
    addNode(nodes, {
      id: identId, label: 'Identifier', key: `${scheme}:${value}`,
      props: {
        name: `${scheme.toUpperCase()} ${value}`,
        scheme,
        value: String(value),
        fiboType: types.fiboType || fiboType,
        fiboIri: types.fiboIri || FIBO[fiboType] || '',
        nativeIri: nativeId,
        ...stamp(manifest, sourceId, nativeId, file),
      },
    });
  } else {
    addProvenance(existing, manifest, sourceId, nativeId, file);
  }
  if (targetId) {
    const edgeProv = stamp(manifest, sourceId, nativeId, file);
    addEdge(links, seen, 'identifies', identId, targetId, edgeProv);
    addEdge(links, seen, 'identified_by', targetId, identId, edgeProv);
  }
  return identId;
}

function attachFigures(node, figures) {
  if (!node) return;
  for (const [key, value] of Object.entries(figures)) {
    if (value == null || value === '') continue;
    if (node.props[key] == null) node.props[key] = value;
  }
}

function loadEdgar(nodes, links, seen, manifest, individuals) {
  const submissions = loadJson('edgar/submissions-CIK0000831001.json');
  const facts = loadJson('edgar/companyfacts-CIK0000831001.json');
  const padded = String(submissions.cik || facts.cik || '').padStart(10, '0');
  const resolved = resolveEdgarEntity(nodes, links, individuals, submissions);
  const entityId = resolved.legal || resolved.any;
  if (entityId) {
    addProvenance(nodes.get(entityId), manifest, 'edgar', padded, 'edgar/submissions-CIK0000831001.json');
    if (resolved.functional) addProvenance(nodes.get(resolved.functional), manifest, 'edgar', padded, 'edgar/submissions-CIK0000831001.json');
    ensureIdentifier(nodes, links, seen, manifest, {
      scheme: 'cik', value: padded, fiboType: 'RegistrationIdentifier',
      sourceId: 'edgar', nativeId: padded, file: 'edgar/submissions-CIK0000831001.json', targetId: entityId,
    });
  }
  const assets = factValue(facts, 'Assets');
  const liabilities = factValue(facts, 'Liabilities');
  const equity = factValue(facts, 'StockholdersEquity');
  const revenues = factValue(facts, 'Revenues');
  const netIncome = factValue(facts, 'NetIncomeLoss');
  const figures = {
    assets: assets?.val, liabilities: liabilities?.val, equity: equity?.val,
    revenues: revenues?.val, netIncome: netIncome?.val,
    reportDate: assets?.end || netIncome?.end || '',
    cik: padded,
  };
  attachFigures(nodes.get(entityId), figures);
  const key = `edgar:${padded}:${figures.reportDate || 'fy'}`;
  const stmtId = nodeId('FinancialStatement', key);
  const types = pickFiboType(['FinancialReport'], 'FinancialReport');
  addNode(nodes, {
    id: stmtId, label: 'FinancialStatement', key,
    props: {
      name: `${facts.entityName || submissions.name} FY${assets?.fy || ''} 10-K`,
      form: assets?.form || '10-K',
      accession: assets?.accn || '',
      unit: 'USD',
      ...figures,
      fiboType: types.fiboType || 'FinancialReport',
      fiboIri: types.fiboIri || FIBO.FinancialReport,
      nativeIri: `https://data.sec.gov/api/xbrl/companyfacts/CIK${padded}.json`,
      ...stamp(manifest, 'edgar', padded, 'edgar/companyfacts-CIK0000831001.json'),
    },
  });
  if (entityId) {
    const edgeProv = stamp(manifest, 'edgar', padded, 'edgar/companyfacts-CIK0000831001.json');
    addEdge(links, seen, 'reports', stmtId, entityId, edgeProv);
    addEdge(links, seen, 'reported_by', entityId, stmtId, edgeProv);
  }
  return { cik: padded, entityId, statementId: stmtId };
}

function loadFdic(nodes, links, seen, manifest) {
  const bundle = loadJson('fdic/bundle.json');
  const inst = (bundle.institution?.data || [])[0];
  if (!inst) return null;
  const cert = String(inst.CERT);
  const rssd = String(inst.FED_RSSD || '');
  let resolved = resolveByIdentifier(nodes, links, 'fdic', cert);
  if (!resolved.any && rssd) resolved = resolveByIdentifier(nodes, links, 'rssd', rssd);
  const entityId = resolved.functional || resolved.legal || resolved.any;
  if (entityId) {
    addProvenance(nodes.get(entityId), manifest, 'fdic', cert, 'fdic/bundle.json');
    if (resolved.legal) addProvenance(nodes.get(resolved.legal), manifest, 'fdic', cert, 'fdic/bundle.json');
    ensureIdentifier(nodes, links, seen, manifest, {
      scheme: 'fdic', value: cert, fiboType: 'FDICCertificateNumber',
      sourceId: 'fdic', nativeId: cert, file: 'fdic/bundle.json', targetId: entityId,
    });
    if (rssd) {
      ensureIdentifier(nodes, links, seen, manifest, {
        scheme: 'rssd', value: rssd, fiboType: 'ResearchStatisticsSupervisionDiscountIdentifier',
        sourceId: 'fdic', nativeId: rssd, file: 'fdic/bundle.json', targetId: entityId,
      });
    }
  }
  const fin = (bundle.financials?.data || [])[0] || {};
  const figures = {
    assets: fin.ASSET ?? inst.ASSET,
    liabilities: fin.LIAB,
    equity: fin.EQ,
    deposits: fin.DEP ?? inst.DEP,
    netIncome: fin.NETINC,
    reportDate: fin.REPDTE || '',
    fdicCert: cert,
    rssd,
  };
  attachFigures(nodes.get(entityId), figures);
  if (resolved.legal) attachFigures(nodes.get(resolved.legal), figures);
  const key = `fdic:${cert}:${figures.reportDate || 'latest'}`;
  const stmtId = nodeId('FinancialStatement', key);
  const types = pickFiboType(['FinancialReport'], 'FinancialReport');
  addNode(nodes, {
    id: stmtId, label: 'FinancialStatement', key,
    props: {
      name: `${inst.NAME} ${figures.reportDate} financials`,
      unit: bundle.units?.financials || 'USD thousands',
      ...figures,
      fiboType: types.fiboType || 'FinancialReport',
      fiboIri: types.fiboIri || FIBO.FinancialReport,
      nativeIri: `https://api.fdic.gov/banks/financials?filters=CERT:${cert}`,
      ...stamp(manifest, 'fdic', `${cert}:${figures.reportDate}`, 'fdic/bundle.json'),
    },
  });
  if (entityId) {
    const edgeProv = stamp(manifest, 'fdic', cert, 'fdic/bundle.json');
    addEdge(links, seen, 'reports', stmtId, entityId, edgeProv);
    addEdge(links, seen, 'reported_by', entityId, stmtId, edgeProv);
  }
  const offices = [
    ...((bundle.locations?.mainOffice?.data) || []),
    ...((bundle.locations?.branches?.data) || []),
  ];
  for (const office of offices) {
    const branchKey = `fdic:${cert}:${office.UNINUM}`;
    const branchId = nodeId('Branch', branchKey);
    const branchTypes = pickFiboType(['Branch'], 'Branch');
    addNode(nodes, {
      id: branchId, label: 'Branch', key: branchKey,
      props: {
        name: office.OFFNAME || office.NAME,
        address: office.ADDRESS || '',
        city: office.CITY || '',
        state: office.STALP || '',
        postalCode: office.ZIP || '',
        mainOffice: Number(office.MAINOFF) === 1,
        fdicCert: cert,
        fiboType: branchTypes.fiboType || 'Branch',
        fiboIri: branchTypes.fiboIri || FIBO.Branch,
        nativeIri: `https://api.fdic.gov/banks/locations?filters=CERT:${cert}`,
        ...stamp(manifest, 'fdic', String(office.UNINUM), 'fdic/bundle.json'),
      },
    });
    if (entityId) {
      const edgeProv = stamp(manifest, 'fdic', String(office.UNINUM), 'fdic/bundle.json');
      addEdge(links, seen, 'has_branch', entityId, branchId, edgeProv);
      addEdge(links, seen, 'branch_of', branchId, entityId, edgeProv);
    }
  }
  return { cert, rssd, entityId, statementId: stmtId };
}

function nicEntity(nodes, links, seen, manifest, row) {
  const rssd = String(row.RssdId);
  const resolved = resolveByIdentifier(nodes, links, 'rssd', rssd);
  if (resolved.legal || resolved.functional) {
    const id = resolved.legal || resolved.functional;
    addProvenance(nodes.get(id), manifest, 'ffiec', rssd, 'ffiec/bundle.json');
    if (resolved.functional && resolved.functional !== id) addProvenance(nodes.get(resolved.functional), manifest, 'ffiec', rssd, 'ffiec/bundle.json');
    return { rssd, legal: resolved.legal, functional: resolved.functional, id };
  }
  const key = `ffiec:${rssd}`;
  const legalId = nodeId('LegalEntity', key);
  const types = pickFiboType(['LegalEntity'], 'LegalEntity');
  addNode(nodes, {
    id: legalId, label: 'LegalEntity', key,
    props: {
      name: row.InstitutionName,
      legalName: row.InstitutionName,
      jurisdiction: row.StateOrCountry || '',
      rssd,
      fiboType: types.fiboType,
      fiboIri: types.fiboIri,
      nativeIri: `https://www.ffiec.gov/npw/Institution/Profile/${rssd}`,
      ...stamp(manifest, 'ffiec', rssd, 'ffiec/bundle.json'),
    },
  });
  ensureIdentifier(nodes, links, seen, manifest, {
    scheme: 'rssd', value: rssd, fiboType: 'ResearchStatisticsSupervisionDiscountIdentifier',
    sourceId: 'ffiec', nativeId: rssd, file: 'ffiec/bundle.json', targetId: legalId,
  });
  return { rssd, legal: legalId, functional: null, id: legalId };
}

function loadFfiec(nodes, links, seen, manifest) {
  const bundle = loadJson('ffiec/bundle.json');
  const byRssd = new Map();
  if (bundle.profile?.lei && bundle.profile?.rssdId) {
    const leiHit = resolveByIdentifier(nodes, links, 'lei', bundle.profile.lei);
    if (leiHit.legal) addProvenance(nodes.get(leiHit.legal), manifest, 'ffiec', bundle.profile.rssdId, 'ffiec/bundle.json');
  }
  for (const row of bundle.hierarchy || []) {
    byRssd.set(String(row.RssdId), nicEntity(nodes, links, seen, manifest, row));
  }
  if (!FIBO_WRONG()) {
    for (const row of bundle.hierarchy || []) {
      if (!row.ParentId) continue;
      const child = byRssd.get(String(row.RssdId));
      const parent = byRssd.get(String(row.ParentId));
      if (!child || !parent) continue;
      const props = {
        ...stamp(manifest, 'ffiec', `${row.ParentId}->${row.RssdId}`, 'ffiec/bundle.json'),
        relationship: 'NIC parent-child',
      };
      const parentLegal = parent.legal || parent.id;
      const childLegal = child.legal || child.id;
      addEdge(links, seen, 'owns', parentLegal, childLegal, props);
      addEdge(links, seen, 'has_subsidiary', parent.functional || parentLegal, child.functional || childLegal, props);
      const ownKey = `ffiec:${row.ParentId}:${row.RssdId}`;
      const ownId = nodeId('Ownership', ownKey);
      const types = pickFiboType(['DirectConsolidation'], 'DirectConsolidation');
      addNode(nodes, {
        id: ownId, label: 'Ownership', key: ownKey,
        props: {
          name: `${row.InstitutionName} ownership`,
          fiboType: types.fiboType || 'DirectConsolidation',
          fiboIri: types.fiboIri || FIBO.DirectConsolidation,
          nativeIri: bundle.hierarchySourceUrl || bundle.profile?.url || '',
          ...stamp(manifest, 'ffiec', ownKey, 'ffiec/bundle.json'),
        },
      });
      addEdge(links, seen, 'has_owning_entity', ownId, parentLegal, props);
      addEdge(links, seen, 'has_owned_entity', ownId, childLegal, props);
    }
  }
  return { entities: [...byRssd.values()] };
}

/** Build the in-memory demo graph description: { nodes, links, meta, validation } */
export function buildFiboGraph() {
  const manifest = loadManifest();
  const nodes = new Map();
  const links = [];
  const seen = new Set();
  const byIri = new Map();
  const leiToEntity = new Map();

  const individuals = loadFiboIndividuals();
  for (const ind of individuals) {
    const label = classify(ind);
    if (!label) continue;
    const key = keyOf(ind.iri);
    const id = nodeId(label, key);
    const name = ind.legalName || ind.label || ind.tag || key;
    const types = pickFiboType(ind.typeNames, label);
    const props = {
      name,
      fiboIri: types.fiboIri || (FIBO_WRONG() ? '' : ind.types[0] || ''),
      fiboType: types.fiboType,
      nativeIri: ind.iri,
      ...stamp(manifest, 'fibo', ind.iri, ind.file),
    };
    if (ind.legalName) props.legalName = ind.legalName;
    if (label === 'Identifier') {
      props.scheme = schemeOf(ind);
      props.value = ind.tag || key;
      props.name = `${props.scheme.toUpperCase()} ${props.value}`;
    }
    if (label === 'Ownership' && ind.percentage) props.percentage = Number(ind.percentage);
    addNode(nodes, { id, label, key, props });
    byIri.set(ind.iri, id);
    if (label === 'Identifier' && props.scheme === 'lei' && props.value) leiToEntity.set(props.value, { identId: id, targets: ind.identifies });
  }

  for (const ind of individuals) {
    const from = byIri.get(ind.iri);
    if (!from) continue;
    const edgeProv = stamp(manifest, 'fibo', ind.iri, ind.file);
    if (!FIBO_WRONG()) {
      for (const sub of ind.subsidiaries) addEdge(links, seen, 'has_subsidiary', from, byIri.get(sub), edgeProv);
      for (const owned of ind.owned) addEdge(links, seen, 'has_owned_entity', from, byIri.get(owned), edgeProv);
      for (const owner of ind.owner) {
        addEdge(links, seen, 'has_owning_entity', from, byIri.get(owner), edgeProv);
        const ownedId = (ind.owned.map(o => byIri.get(o)).find(Boolean));
        if (ownedId) {
          const ownsProps = { ...edgeProv };
          if (ind.percentage) ownsProps.percentage = Number(ind.percentage);
          addEdge(links, seen, 'owns', byIri.get(owner), ownedId, ownsProps);
        }
      }
    }
    for (const target of ind.identifies) addEdge(links, seen, 'identifies', from, byIri.get(target), edgeProv);
    for (const target of ind.identifies) addEdge(links, seen, 'identified_by', byIri.get(target), from, edgeProv);
    for (const player of ind.playedBy) addEdge(links, seen, 'played_by', from, byIri.get(player), edgeProv);
    for (const issuer of ind.issuedBy) addEdge(links, seen, 'issued_by', from, byIri.get(issuer), edgeProv);
  }

  const gleif = loadGleif();
  const gleifOrg = new Map();
  for (const resource of gleif.records || []) {
    const a = resource.attributes || resource;
    const lei = a.lei || resource.id;
    const legal = a.entity?.legalName?.name || '';
    if (!lei || !legal) continue;
    const existingIdent = [...nodes.values()].find(n => n.label === 'Identifier' && n.props.scheme === 'lei' && n.props.value === lei);
    let entityId = null;
    if (existingIdent) {
      const hit = links.find(l => l.type === 'identifies' && l.from === existingIdent.id);
      entityId = hit?.to || null;
    }
    if (!entityId) {
      const key = `gleif:${lei}`;
      entityId = nodeId('LegalEntity', key);
      const types = pickFiboType(['LegalEntity'], 'LegalEntity');
      addNode(nodes, {
        id: entityId, label: 'LegalEntity', key,
        props: {
          name: legal,
          legalName: legal,
          jurisdiction: a.entity?.jurisdiction || '',
          fiboType: types.fiboType,
          fiboIri: types.fiboIri,
          nativeIri: `https://api.gleif.org/api/v1/lei-records/${lei}`,
          ...stamp(manifest, 'gleif', lei, 'gleif/bundle.json'),
        },
      });
    } else {
      const node = nodes.get(entityId);
      if (node && !FIBO_WRONG()) {
        const p = provenance(manifest, 'gleif', lei, 'gleif/bundle.json');
        node.props.provenance = [...(node.props.provenance || []), p];
        if (!node.props.jurisdiction && a.entity?.jurisdiction) node.props.jurisdiction = a.entity.jurisdiction;
      }
    }
    gleifOrg.set(lei, entityId);
    const identKey = `lei:${lei}`;
    const identId = existingIdent?.id || nodeId('Identifier', identKey);
    if (!existingIdent) {
      const types = pickFiboType(['LegalEntityIdentifier'], 'LegalEntityIdentifier');
      addNode(nodes, {
        id: identId, label: 'Identifier', key: identKey,
        props: {
          name: `LEI ${lei}`,
          scheme: 'lei',
          value: lei,
          fiboType: types.fiboType,
          fiboIri: types.fiboIri,
          nativeIri: `https://rdf.gleif.org/L1/L-${lei}`,
          ...stamp(manifest, 'gleif', lei, 'gleif/bundle.json'),
        },
      });
      addEdge(links, seen, 'identifies', identId, entityId, stamp(manifest, 'gleif', lei, 'gleif/bundle.json'));
      addEdge(links, seen, 'identified_by', entityId, identId, stamp(manifest, 'gleif', lei, 'gleif/bundle.json'));
    }
  }

  if (!FIBO_WRONG()) {
    for (const rel of gleif.relationships || []) {
      const parent = gleifOrg.get(rel.parentLei);
      const child = gleifOrg.get(rel.childLei);
      const props = {
        ...stamp(manifest, 'gleif', `${rel.childLei}->${rel.parentLei}`, 'gleif/bundle.json'),
        relationship: rel.type || 'IS_DIRECTLY_CONSOLIDATED_BY',
      };
      addEdge(links, seen, 'has_subsidiary', parent, child, props);
      addEdge(links, seen, 'owns', parent, child, props);
    }
  }

  if (!FIBO_WRONG()) {
    loadEdgar(nodes, links, seen, manifest, individuals);
    loadFdic(nodes, links, seen, manifest);
    loadFfiec(nodes, links, seen, manifest);
  }

  const kept = [];
  for (const link of links) {
    if (nodes.has(link.from) && nodes.has(link.to)) kept.push(link);
  }

  return {
    nodes: [...nodes.values()],
    links: kept,
    meta: manifest,
  };
}

export function loadFiboGraphStore(graph = new GraphStore(':memory:')) {
  const built = buildFiboGraph();
  for (const n of built.nodes) graph.upsertNode(n.id, n.label, n.key, n.props);
  for (const e of built.links) graph.upsertEdge(e.type, e.from, e.to, e.props);
  return { graph, ...built };
}

export function ownershipLinks(built = buildFiboGraph()) {
  return built.links.filter(l => OWNERSHIP_EDGES.has(l.type));
}

export async function ingestFibo(ex, built = buildFiboGraph()) {
  const sources = new Map();
  const producer = id => {
    if (!sources.has(id)) sources.set(id, ex.producer(id));
    return sources.get(id);
  };
  for (const n of built.nodes) {
    const src = n.props.source || 'fibo';
    producer(src).push('node.upsert', { id: n.id, type: n.label, label: n.props.name, properties: n.props });
  }
  for (const e of built.links) {
    const src = e.props?.source || 'fibo';
    producer(src).push('link.upsert', { id: e.id, type: e.type, fromId: e.from, toId: e.to, properties: e.props || {} });
  }
  for (const p of sources.values()) await p.flush();
}

export function classIriFor(label) {
  switch (label) {
    case 'LegalEntity': return FIBO.LegalEntity;
    case 'FunctionalEntity': return FIBO.FinancialHoldingCompany;
    case 'Identifier': return FIBO.LegalEntityIdentifier;
    case 'Ownership': return FIBO.DirectConsolidation;
    case 'Security': return FIBO.ListedShare;
    case 'FinancialStatement': return FIBO.FinancialReport;
    case 'Branch': return FIBO.Branch;
    default:
      return undefined;
  }
}

export function relIrisFor(type) {
  switch (type) {
    case 'has_subsidiary': return [FIBO.hasSubsidiary];
    case 'owns': return [FIBO.owns];
    case 'played_by': return [FIBO.isPlayedBy];
    case 'issued_by': return [FIBO.isIssuedBy];
    case 'identifies': return [FIBO.identifies];
    case 'identified_by': return [FIBO.identifies];
    case 'has_owning_entity':
    case 'has_owned_entity':
      return [FIBO.owns];
    case 'reports':
    case 'reported_by':
    case 'has_branch':
    case 'branch_of':
      return [];
    default:
      return [];
  }
}
