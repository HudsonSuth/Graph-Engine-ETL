// Maritime TBox. The source of truth is ontology/maritime.schema.json (semver in `version`).
// SHACL shapes and the RDFS/OWL vocabulary are produced by jsonld-from-schema (vocab.js), the same
// generator the wiki MCP tool uses. Class names line up with the wiki OWL notes under
// demo/wiki/maritime-kb/Ontologies/Maritime/Classes/.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { generateShapes } from 'jsonld-from-schema';

export const TBOX_PATH = new URL('../../ontology/maritime.schema.json', import.meta.url);
export const VOCAB = 'https://streamgraph.local/kb/maritime#';
export const WIKI_CLASS_DIR = new URL('../../demo/wiki/maritime-kb/Ontologies/Maritime/Classes/', import.meta.url);
const SHAPE_OPTS = { vocab: VOCAB, prefixes: { mar: VOCAB } };

export function loadTboxSchema() {
  return JSON.parse(readFileSync(TBOX_PATH, 'utf8'));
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

let compiled;
/** Shapes for every $defs class, generated once per process. */
export async function compileTbox() {
  if (!compiled) compiled = buildTbox();
  return compiled;
}

async function buildTbox() {
  const schema = loadTboxSchema();
  const version = tboxVersion(schema);
  const classes = {};
  const quadLists = [];
  for (const name of Object.keys(schema.$defs || {}).sort()) {
    const { turtle, warnings } = await generateShapes(schema, { ...SHAPE_OPTS, pointer: `/$defs/${name}` });
    classes[name] = classInfo(schema.$defs[name], name);
    quadLists.push({ name, turtle, warnings });
  }
  return { schema, version, classes, parts: quadLists };
}

function classInfo(def, name) {
  const props = {};
  for (const [key, spec] of Object.entries(def.properties || {})) {
    const id = spec?.['x-jsonld']?.['@id'];
    const iri = id && id.startsWith('mar:') ? VOCAB + id.slice(4) : VOCAB + key;
    props[key] = {
      iri,
      type: spec.type || null,
      format: spec.format || null,
      minLength: spec.minLength,
    };
  }
  return {
    name,
    iri: VOCAB + name,
    required: new Set(def.required || []),
    props,
  };
}
