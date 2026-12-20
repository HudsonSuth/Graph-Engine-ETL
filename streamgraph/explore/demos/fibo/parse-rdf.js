// Minimal RDF/XML reader for the committed FIBO EXMP files. Those files are regular
// owl:NamedIndividual blocks with DOCTYPE entities. No extra RDF library is required.
import { readFileSync } from 'node:fs';

const XML_ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

export function decodeXml(text) {
  return String(text || '').replace(/&(#x?[0-9A-Fa-f]+|[A-Za-z]+);/g, (all, name) => {
    if (name[0] === '#') {
      const n = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : all;
    }
    return XML_ENT[name] ?? all;
  });
}

export function localName(iri) {
  const s = String(iri || '');
  const i = Math.max(s.lastIndexOf('#'), s.lastIndexOf('/'));
  return i >= 0 ? s.slice(i + 1) : s;
}

function entityMap(xml) {
  const map = {};
  for (const m of xml.matchAll(/<!ENTITY\s+([A-Za-z0-9._-]+)\s+"([^"]*)"\s*>/g)) map[m[1]] = m[2];
  return map;
}

function expand(value, entities) {
  return decodeXml(String(value || '').replace(/&([A-Za-z0-9._-]+);/g, (all, name) => entities[name] ?? all));
}

function attr(tag, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`).exec(tag);
  return m ? m[1] : '';
}

/**
 * Parse one FIBO RDF/XML document into named individuals.
 * Each individual: { iri, types, label, legalName, tag, identifies, subsidiaries, owned, owner, percentage, playedBy, issuedBy, lists, listedVia, sourceFile }
 */
export function parseFiboRdfXml(xml, { sourceFile = '' } = {}) {
  const entities = entityMap(xml);
  const individuals = [];
  const re = /<owl:NamedIndividual\b([^>]*)>([\s\S]*?)<\/owl:NamedIndividual>/g;
  for (const m of xml.matchAll(re)) {
    const iri = expand(attr(m[1], 'rdf:about'), entities);
    if (!iri) continue;
    const body = m[2];
    const types = [];
    for (const t of body.matchAll(/<rdf:type\b([^>]*)\/?\s*>/g)) {
      const res = expand(attr(t[1], 'rdf:resource'), entities);
      if (res) types.push(res);
    }
    const texts = {};
    for (const t of body.matchAll(/<([A-Za-z0-9._:-]+)(?:\s[^>]*)?>([^<]*)<\/\1>/g)) {
      const pred = t[1];
      const val = decodeXml(t[2]).trim();
      if (!val) continue;
      (texts[pred] ||= []).push(val);
    }
    const refs = {};
    for (const t of body.matchAll(/<([A-Za-z0-9._:-]+)\b([^>]*)\/?\s*>/g)) {
      const res = attr(t[2], 'rdf:resource');
      if (!res) continue;
      (refs[t[1]] ||= []).push(expand(res, entities));
    }
    individuals.push({
      iri,
      types,
      typeNames: types.map(localName),
      label: (texts['rdfs:label'] || [])[0] || '',
      legalName: (texts['fibo-fnd-rel-rel:hasLegalName'] || [])[0] || '',
      tag: (texts['cmns-dsg:hasTag'] || [])[0] || '',
      percentage: (texts['fibo-be-le-lei:hasOwnershipPercentage'] || [])[0] || '',
      identifies: refs['cmns-id:identifies'] || [],
      subsidiaries: refs['fibo-be-oac-cctl:hasSubsidiary'] || [],
      owned: refs['fibo-be-oac-opty:hasOwnedEntity'] || [],
      owner: refs['fibo-be-oac-opty:hasOwningEntity'] || [],
      playedBy: refs['cmns-rlcmp:isPlayedBy'] || [],
      issuedBy: refs['fibo-fnd-rel-rel:isIssuedBy'] || [],
      lists: refs['fibo-sec-sec-lst:lists'] || [],
      listedVia: refs['fibo-sec-sec-lst:isListedVia'] || [],
      sourceFile,
    });
  }
  return individuals;
}

export function parseFiboRdfFile(path) {
  return parseFiboRdfXml(readFileSync(path, 'utf8'), { sourceFile: path });
}
