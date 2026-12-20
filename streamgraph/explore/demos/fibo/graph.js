// FIBO financial demo graph: FIBO EXMP individuals (MIT) plus a small GLEIF LEI slice (CC0).
// STREAMGRAPH_FIBO=wrong drops ownership links, FIBO types, and license/provenance so the suite can prove those checks.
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
  'FinancialInstrumentShortName', 'TickerSymbol',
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
  return {
    source: sourceId,
    url: src.url || '',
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
  const preferred = typeNames.find(n => LEGAL_TYPES.has(n) || FUNCTIONAL_TYPES.has(n) || IDENTIFIER_TYPES.has(n) || OWNERSHIP_TYPES.has(n) || SECURITY_TYPES.has(n));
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
  return prev;
}

function addEdge(edges, seen, type, from, to, props) {
  if (!from || !to || from === to) return;
  const id = `${from}-[${type}]->${to}`;
  if (seen.has(id)) return;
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
    default:
      return [];
  }
}
