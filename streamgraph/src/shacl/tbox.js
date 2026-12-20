// Versioned TBoxes. The source of truth is ontology/<id>.schema.json (semver in `version`).
// SHACL shapes are produced by jsonld-from-schema (vocab.js), the same generator the wiki MCP tool uses.
// Allowed relationships live in `x-edges` (type, from, to) and are checked with the shapes.
import { readFileSync, readdirSync } from 'node:fs';
import { generateShapes } from 'jsonld-from-schema';

export const TBOX_IDS = ['maritime', 'shop', 'sanctions', 'fibo'];
export const TBOX_PATH = new URL('../../ontology/maritime.schema.json', import.meta.url);
export const VOCAB = 'https://streamgraph.local/kb/maritime#';
export const WIKI_CLASS_DIR = new URL('../../demo/wiki/maritime-kb/Ontologies/Maritime/Classes/', import.meta.url);

function tboxPath(id) {
  if (!TBOX_IDS.includes(id)) throw new Error(`Unknown TBox ${id}`);
  return new URL(`../../ontology/${id}.schema.json`, import.meta.url);
}

export function loadTboxSchema(id = 'maritime') {
  return JSON.parse(readFileSync(id === 'maritime' ? TBOX_PATH : tboxPath(id), 'utf8'));
}

export function tboxVersion(schema = loadTboxSchema()) {
  const v = schema.version;
  if (typeof v !== 'string' || !/^\d+\.\d+\.\d+$/.test(v)) throw new Error('TBox version must be semver (major.minor.patch)');
  return v;
}

/** Class labels declared as OWL notes in the maritime wiki vault. */
export function wikiClassNames() {
  return readdirSync(WIKI_CLASS_DIR).filter(n => n.endsWith('.md')).map(n => n.slice(0, -3)).sort();
}

/**
 * Structural signature used to classify a TBox change.
 * TODO: a renamed class looks like a removal plus an addition, so it is flagged as a removed class
 * (MAJOR). Datatype and range changes are not compared yet.
 */
export function tboxSignature(schema) {
  const out = {};
  for (const [name, def] of Object.entries(schema?.$defs || {})) {
    if (!def || typeof def !== 'object') continue;
    out[name] = { required: [...(def.required || [])].map(String).sort() };
  }
  return out;
}

/** @returns {'major'|'minor'|'patch'} */
export function classifyTboxChange(before, after) {
  const a = tboxSignature(before), b = tboxSignature(after);
  const removed = Object.keys(a).filter(k => !b[k]).sort();
  const added = Object.keys(b).filter(k => !a[k]).sort();
  const newRequired = [];
  for (const name of Object.keys(a)) {
    if (!b[name]) continue;
    for (const prop of b[name].required) if (!a[name].required.includes(prop)) newRequired.push(`${name}.${prop}`);
  }
  newRequired.sort();
  let level = 'patch';
  if (removed.length || newRequired.length) level = 'major';
  else if (added.length) level = 'minor';
  return { level, removed, added, newRequired };
}

function parseSemver(v) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(v || ''));
  if (!m) throw new Error(`Not a semver version: ${v}`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

/** True when `next` is a high enough bump for `level` relative to `prev`. An equal version is only ok for patch with no structural change. */
export function versionBumpOk(prev, next, level) {
  const [aMaj, aMin, aPat] = parseSemver(prev);
  const [bMaj, bMin, bPat] = parseSemver(next);
  switch (level) {
    case 'major': return bMaj > aMaj;
    case 'minor': return bMaj > aMaj || (bMaj === aMaj && bMin > aMin);
    case 'patch': return bMaj > aMaj || (bMaj === aMaj && bMin > aMin) || (bMaj === aMaj && bMin === aMin && bPat >= aPat);
    default: {
      const unexpected = level;
      throw new Error(`Unknown TBox change level ${unexpected}`);
    }
  }
}

/**
 * Flags a MAJOR change that did not bump the major version.
 * Returns { ok, level, ... } and does not throw; callers decide whether to fail a build.
 */
export function checkVersionBump(before, after) {
  const change = classifyTboxChange(before, after);
  const prev = tboxVersion(before), next = tboxVersion(after);
  const ok = versionBumpOk(prev, next, change.level);
  return { ok, prev, next, ...change };
}

/** Flow name, STREAMGRAPH_TBOX, or an explicit id. Unknown names and an empty value mean no TBox. */
export function resolveTbox({ option, env = process.env, flowName } = {}) {
  if (option === null || option === 'none' || option === 'off') return null;
  const chosen = (option ?? '') || env?.STREAMGRAPH_TBOX || flowName || '';
  switch (chosen) {
    case '':
    case 'none':
    case 'off':
      return null;
    case 'maritime':
    case 'maritime-kb':
      return 'maritime';
    case 'shop':
    case 'retail-knowledge-graph':
      return 'shop';
    case 'sanctions':
    case 'registry-sanctions':
      return 'sanctions';
    case 'fibo':
    case 'fibo-financial':
      return 'fibo';
    default:
      return null;
  }
}

const compiled = new Map();
/** Shapes for one TBox, generated once per process. `compileTbox()` is the maritime TBox. */
export async function compileTbox(id = 'maritime') {
  if (!compiled.has(id)) compiled.set(id, buildTbox(id));
  return compiled.get(id);
}

function shapeOpts(schema) {
  const vocab = schema['x-jsonld']?.['@vocab'];
  const prefixes = schema['x-jsonld']?.['@prefixes'] || {};
  if (!vocab) throw new Error('TBox schema needs x-jsonld.@vocab');
  const prefix = Object.keys(prefixes)[0] || '';
  return { vocab, prefixes, prefix };
}

function propIri(spec, key, vocab, prefix) {
  const id = spec?.['x-jsonld']?.['@id'];
  if (typeof id === 'string') {
    if (prefix && id.startsWith(`${prefix}:`)) return vocab + id.slice(prefix.length + 1);
    if (/^https?:\/\//.test(id)) return id;
  }
  return vocab + key;
}

function valueShape(spec) {
  const item = spec?.type === 'array' ? (spec.items || {}) : (spec || {});
  return {
    type: item.type || null,
    format: item.format || null,
    minLength: item.minLength,
  };
}

function classInfo(def, name, vocab, prefix) {
  const props = {};
  for (const [key, spec] of Object.entries(def.properties || {})) {
    props[key] = { iri: propIri(spec, key, vocab, prefix), ...valueShape(spec) };
  }
  return { name, iri: vocab + name, required: new Set(def.required || []), props };
}

function edgeIndex(schema) {
  const list = schema['x-edges'];
  if (!Array.isArray(list)) return null;
  const map = new Map();
  for (const edge of list) {
    if (!edge || typeof edge.type !== 'string') continue;
    const from = (Array.isArray(edge.from) ? edge.from : [edge.from]).map(String);
    const to = (Array.isArray(edge.to) ? edge.to : [edge.to]).map(String);
    const prev = map.get(edge.type);
    if (!prev) map.set(edge.type, { type: edge.type, from, to, props: { ...(edge.props || {}) } });
    else {
      prev.from = [...new Set([...prev.from, ...from])];
      prev.to = [...new Set([...prev.to, ...to])];
      prev.props = { ...prev.props, ...(edge.props || {}) };
    }
  }
  return map;
}

async function buildTbox(id) {
  const schema = loadTboxSchema(id);
  const version = tboxVersion(schema);
  const opts = shapeOpts(schema);
  const classes = {};
  const quadLists = [];
  for (const name of Object.keys(schema.$defs || {}).sort()) {
    const { turtle, warnings } = await generateShapes(schema, { vocab: opts.vocab, prefixes: opts.prefixes, pointer: `/$defs/${name}` });
    classes[name] = classInfo(schema.$defs[name], name, opts.vocab, opts.prefix);
    quadLists.push({ name, turtle, warnings });
  }
  return { id, schema, version, classes, edges: edgeIndex(schema), parts: quadLists };
}
