// Wiki W7: rebuild a Neo4j read index from Markdown vaults in the neo4j-okf shape.
// Markdown files stay the source of truth. This module never writes a note file.
// Neo4j Community 2026.10.2 is the confirmed target. It is not bundled and not started here.
// The `ki` CLI is not installed; this process is the read index, not a second source of truth.
//
// Shape (public neo4j-okf mapping, clean-room, Apache-2.0 description only — that repo is not vendored):
//   (:Bundle) (:Concept) plus a secondary label from `type`
//   (:Source) (:Actor {kind}) (:Section) (:Tag)
//   LINKS_TO, DERIVES_FROM, GENERATED_BY, VERIFIED_BY, HAS_SECTION, NEXT, TAGGED, IN_BUNDLE
//   unresolved links become (:Concept {stub:true})
// Every node this module writes has sg_wiki:true and vault:<slug>. A sync deletes only those
// nodes for that vault, then writes the send-as user's view. Sync-out's :StreamGraph nodes are left alone.
// Use a different database from sync-out (default database name: okf). Community Edition
// cannot CREATE DATABASE, so set NEO4J_DATABASE=neo4j there; the delete is still vault-scoped.
//
// Access: the send-as user needs `read` and `sync-out` on the note's type. A Bolt URL that is not
// loopback also needs `export` (same locality rule as a remote model). Hidden fields are `[hidden]`.
// No subject, or a type with no access attributes, sends nothing for that note. Fail closed.
import neo4j from 'neo4j-driver';
import { MASK } from '../abac/engine.js';
import { actorKind } from './mapper.js';
import { brokenNeo4j } from './neo4j-okf-wrong.js';

export const TARGET_VERSION = '2026.10.2';
export const DEFAULT_DATABASE = 'okf';
export const DEFAULT_URL = 'bolt://127.0.0.1:7687';
export const DEFAULT_PASSWORD_ENV = 'NEO4J_PASSWORD';
const SECTION_MAX = 8000;
const RELS = ['LINKS_TO', 'DERIVES_FROM', 'GENERATED_BY', 'VERIFIED_BY', 'HAS_SECTION', 'NEXT', 'TAGGED', 'IN_BUNDLE'];

const q = s => '`' + String(s).replace(/`/g, '``') + '`';
const group = (list, f) => { const m = new Map(); for (const x of list) { const k = f(x); (m.get(k) ?? m.set(k, []).get(k)).push(x); } return m; };

/** True only for a loopback Bolt/Neo4j URL. Anything else, including an unparseable URL, is remote. */
export function boltIsLocal(url) {
  try {
    const normalized = String(url).replace(/^neo4j\+ssc:/i, 'https:').replace(/^neo4j\+s:/i, 'https:').replace(/^neo4j:/i, 'http:').replace(/^bolt\+ssc:/i, 'https:').replace(/^bolt\+s:/i, 'https:').replace(/^bolt:/i, 'http:');
    const host = new URL(normalized).hostname.replace(/^\[|\]$/g, '').toLowerCase();
    return host === '127.0.0.1' || host === 'localhost' || host === '::1';
  } catch { return false; }
}

/**
 * Read wiki.neo4j from config. `enabled` defaults to false. A literal password is refused.
 * The password is taken from the environment variable named by passwordEnv.
 */
export function readNeo4jConfig(config = {}, env = process.env) {
  const c = config?.wiki?.neo4j || {};
  if (c.password != null && c.password !== '') throw new Error('wiki.neo4j.password is not accepted. Set passwordEnv (default NEO4J_PASSWORD) in the environment. Nothing was sent.');
  const passwordEnv = c.passwordEnv || DEFAULT_PASSWORD_ENV;
  const url = c.url || DEFAULT_URL;
  const database = c.database || DEFAULT_DATABASE;
  if (!/^[A-Za-z][A-Za-z0-9.-]{0,62}$/.test(database)) throw new Error(`wiki.neo4j.database "${database}" is not a Neo4j database name`);
  return {
    enabled: c.enabled === true,
    url,
    user: c.user || 'neo4j',
    password: env[passwordEnv] || '',
    passwordEnv,
    database,
    asUser: c.asUser || 'owner',
    remote: !boltIsLocal(url),
    target: TARGET_VERSION,
    bundled: false,
    writeBack: false,
  };
}

export function sectionsOf(body) {
  const lines = String(body || '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let cur = null;
  const push = () => { if (cur) out.push(cur); };
  for (const line of lines) {
    const m = /^(#{1,6})\s+(.*)$/.exec(line);
    if (m) { push(); cur = { heading: m[2].trim(), level: m[1].length, lines: [] }; }
    else if (!cur) { if (line.trim()) cur = { heading: '', level: 0, lines: [line] }; }
    else cur.lines.push(line);
  }
  push();
  return out.map((s, i) => ({ heading: s.heading || '(preamble)', order: i, text: s.lines.join('\n').trim().slice(0, SECTION_MAX) })).filter(s => s.heading || s.text);
}

const conceptId = n => String(n.path || n.name || n.key).replace(/\.md$/i, '');
const uid = (vault, id) => `${vault}:${id}`;

function show(engine, subject, label, field) {
  if (brokenNeo4j()) return true;
  if (!engine || !subject) return false;
  return engine.visible(subject, label, field);
}

async function gate(engine, subject, label, remote) {
  if (brokenNeo4j()) return { allow: true };
  if (!engine || !subject) return { allow: false, reason: 'no-subject' };
  const env = { via: 'wiki-neo4j' };
  const read = await engine.decide({ subject, action: 'read', entity: label, env });
  if (!read.allow) return { allow: false, reason: 'read' };
  const send = await engine.decide({ subject, action: 'sync-out', entity: label, env });
  if (!send.allow) return { allow: false, reason: 'sync-out' };
  if (remote) {
    const exp = await engine.decide({ subject, action: 'export', entity: label, env });
    if (!exp.allow) return { allow: false, reason: 'export' };
  }
  return { allow: true };
}

/**
 * The send-as user's view of one vault, as neo4j-okf nodes and relationships.
 * Does not touch the filesystem or a driver.
 */
export async function projectVault(model, { engine, subject, remote = false, run = 1 } = {}) {
  const vault = model.slug;
  const concepts = [];
  const sections = [];
  const sources = [];
  const actors = [];
  const tags = [];
  const rels = [];
  const withheld = [];
  const seen = new Set();
  const add = (bucket, row) => { if (seen.has(row.uid)) return row.uid; seen.add(row.uid); bucket.push(row); return row.uid; };
  const bundleUid = uid(vault, '$bundle');
  const linkTo = (from, target, props) => rels.push({ type: 'LINKS_TO', from, to: target, props });
  const allowed = new Set();
  const decisions = [];
  for (const n of model.notes) {
    const decision = await gate(engine, subject, n.label || 'Note', remote);
    decisions.push([n, decision]);
    if (decision.allow) allowed.add(n);
  }

  for (const [n, decision] of decisions) {
    const label = n.label || 'Note';
    if (!decision.allow) { withheld.push({ path: n.path, label, reason: decision.reason }); continue; }
    const id = conceptId(n);
    const cu = uid(vault, id);
    const titleOk = show(engine, subject, label, 'name');
    const bodyOk = show(engine, subject, label, 'body');
    const props = {
      uid: cu, id, vault, sg_wiki: true, sg_wiki_run: run, stub: false,
      title: titleOk ? n.title : MASK,
      path: n.path, sha256: n.sha256, dialect: n.dialect, label,
      status: n.trust?.status || 'stable',
      trust_tier: n.trust?.tier || 'unverified',
      ...(n.trust?.staleAfter ? { stale_after: n.trust.staleAfter } : {}),
      ...(n.iri ? { iri: n.iri } : {}),
    };
    if (n.fm?.description != null) props.description = show(engine, subject, label, 'description') ? String(n.fm.description) : MASK;
    add(concepts, { uid: cu, label, props });
    rels.push({ type: 'IN_BUNDLE', from: cu, to: bundleUid, props: {} });

    const sects = bodyOk ? sectionsOf(n.body) : [{ heading: '(withheld)', order: 0, text: MASK }];
    let prev = null;
    for (const s of sects) {
      const su = uid(vault, `section:${id}#${s.order}`);
      add(sections, { uid: su, props: { uid: su, vault, sg_wiki: true, sg_wiki_run: run, heading: s.heading, order: s.order, text: s.text, concept: cu } });
      rels.push({ type: 'HAS_SECTION', from: cu, to: su, props: { order: s.order } });
      if (prev) rels.push({ type: 'NEXT', from: prev, to: su, props: {} });
      prev = su;
    }

    const t = n.trust || { sources: [], verified: [] };
    if (show(engine, subject, label, 'source_count')) {
      for (const s of t.sources || []) {
        const su = uid(vault, `source:${s.resource}`);
        add(sources, { uid: su, props: { uid: su, vault, sg_wiki: true, sg_wiki_run: run, resource: s.resource, title: s.title || s.resource } });
        rels.push({ type: 'DERIVES_FROM', from: cu, to: su, props: {} });
      }
    }
    const actor = (name, at, rel) => {
      const au = uid(vault, `actor:${name}`);
      add(actors, { uid: au, props: { uid: au, vault, sg_wiki: true, sg_wiki_run: run, actor: name, kind: actorKind(name), title: name } });
      rels.push({ type: rel, from: cu, to: au, props: at ? { at } : {} });
    };
    if (t.generated && show(engine, subject, label, 'generated_by')) actor(t.generated.by, t.generated.at, 'GENERATED_BY');
    if (show(engine, subject, label, 'verified_by')) for (const v of t.verified || []) actor(v.by, v.at, 'VERIFIED_BY');

    const tagsOk = show(engine, subject, label, 'name');
    const rawTags = tagsOk && Array.isArray(n.fm?.tags) ? n.fm.tags : [];
    for (const tag of rawTags) {
      if (typeof tag !== 'string' || !tag) continue;
      const tu = uid(vault, `tag:${tag}`);
      add(tags, { uid: tu, props: { uid: tu, vault, sg_wiki: true, sg_wiki_run: run, name: tag } });
      rels.push({ type: 'TAGGED', from: cu, to: tu, props: {} });
    }

    const sectionFor = target => {
      if (!bodyOk) return null;
      const needle = String(target).replace(/\.md$/i, '').split('/').pop();
      const hit = sects.find(s => s.text.includes(needle));
      return hit ? hit.heading : null;
    };
    const endpoint = link => {
      if (link.to && allowed.has(link.to)) return uid(vault, conceptId(link.to));
      const su = uid(vault, `stub:${link.target}`);
      add(concepts, { uid: su, label: 'Concept', props: { uid: su, id: `stub:${link.target}`, vault, sg_wiki: true, sg_wiki_run: run, stub: true, title: String(link.target), path: null, trust_tier: 'unverified', status: 'draft', dialect: n.dialect } });
      rels.push({ type: 'IN_BUNDLE', from: su, to: bundleUid, props: {} });
      return su;
    };
    for (const l of n.bodyLinks || []) {
      const to = endpoint(l);
      linkTo(cu, to, { resolved: !!(l.to && allowed.has(l.to)), text: l.target, section: sectionFor(l.target) });
    }
    for (const l of n.frontLinks || []) {
      if (l.isType) continue;
      const to = endpoint(l);
      linkTo(cu, to, { resolved: !!(l.to && allowed.has(l.to)), text: l.target, field: l.key, section: null });
    }
  }

  const bundle = { uid: bundleUid, props: { uid: bundleUid, name: vault, okf_version: model.dialect === 'okf' ? '0.2' : 'vault-ld', dialect: model.dialect, vault, sg_wiki: true, sg_wiki_run: run, source: 'streamgraph-wiki' } };
  const report = { vault, run, remote: !!remote, concepts: concepts.filter(c => !c.props.stub).length, stubs: concepts.filter(c => c.props.stub).length, withheld, writeBack: false, target: TARGET_VERSION };
  return { vault, run, bundle, concepts, sections, sources, actors, tags, rels, report };
}

/** Delete only this vault's sg_wiki nodes. Never matches :StreamGraph. */
export const VAULT_DELETE_CYPHER = 'MATCH (n {vault: $vault}) WHERE n.sg_wiki = true DETACH DELETE n';
export const VAULT_COUNT_CYPHER = 'MATCH (n {vault: $vault}) WHERE n.sg_wiki = true RETURN count(n) AS c';
/** Vault slug the live W7 test uses so it cannot collide with a real okf-retail import. */
export const LIVE_TEST_VAULT = 'sg-test-okf-retail';

export function vaultDelete(vault) {
  return [VAULT_DELETE_CYPHER, { vault }];
}

/** Cypher for one plan. The first statement deletes only this vault's sg_wiki nodes. */
export function statements(plan) {
  const { vault, run } = plan;
  const st = [vaultDelete(vault)];
  const node = (label, rows) => {
    if (!rows.length) return;
    st.push([
      `UNWIND $rows AS r MERGE (n:${q(label)} {uid: r.uid}) SET n = r.props`,
      { rows: rows.map(r => ({ uid: r.uid, props: r.props })), vault, run },
    ]);
  };
  node('Bundle', [plan.bundle]);
  for (const [label, rows] of group(plan.concepts, c => c.label || 'Concept')) node(label, rows);
  const typed = plan.concepts.filter(c => c.label && c.label !== 'Concept');
  if (typed.length) st.push(['UNWIND $uids AS uid MATCH (n {uid: uid}) SET n:Concept', { uids: typed.map(c => c.uid) }]);
  node('Section', plan.sections);
  node('Source', plan.sources);
  node('Actor', plan.actors);
  node('Tag', plan.tags);
  for (const [type, rows] of group(plan.rels, r => r.type)) {
    if (!RELS.includes(type) || !rows.length) continue;
    st.push([
      `UNWIND $rows AS r MATCH (a {uid: r.from}) MATCH (b {uid: r.to}) MERGE (a)-[e:${q(type)}]->(b) SET e = r.props`,
      { rows: rows.map(r => ({ from: r.from, to: r.to, props: r.props || {} })) },
    ]);
  }
  return st;
}

function scrub(err, password) {
  if (!password || !err?.message || !String(err.message).includes(password)) return err;
  err.message = String(err.message).split(password).join('[redacted]');
  return err;
}

export class WikiNeo4jSync {
  constructor(cfg, { driverFactory } = {}) {
    this.cfg = cfg;
    this.driverFactory = driverFactory;
    this.driver = null;
    this.last = null;
  }
  get enabled() { return this.cfg.enabled === true; }
  async open() {
    if (this.driver) return;
    if (this.driverFactory) { this.driver = await this.driverFactory(this.cfg); return; }
    if (!this.cfg.password) {
      throw Object.assign(new Error(`${this.cfg.passwordEnv || DEFAULT_PASSWORD_ENV} is not set; nothing was sent`), { code: 'no_password' });
    }
    this.driver = neo4j.driver(this.cfg.url, neo4j.auth.basic(this.cfg.user || 'neo4j', this.cfg.password), { connectionTimeout: 5000, disableLosslessIntegers: true });
  }
  async run(list) {
    await this.open();
    const session = this.driver.session(this.cfg.database ? { database: this.cfg.database } : {});
    try {
      const tx = session.beginTransaction();
      try {
        for (const [c, p] of list) await tx.run(c, p);
        await tx.commit();
      } catch (e) { await tx.rollback().catch(() => {}); throw e; }
    } finally { await session.close(); }
  }
  /**
   * Replace this vault's sg_wiki subgraph with the send-as user's view.
   * `asUser` / `subject` is who the access rules are decided for. No subject sends nothing and deletes nothing.
   */
  async push(model, { engine, subject, asUser, run } = {}) {
    const named = asUser != null ? asUser : this.cfg.asUser;
    const who = subject || (engine && named ? engine.subject(named) : null);
    if (!who && !brokenNeo4j()) {
      const report = { ok: false, sent: false, vault: model.slug, error: 'no send-as user; nothing was sent', writeBack: false, target: TARGET_VERSION };
      this.last = report;
      return report;
    }
    const plan = await projectVault(model, { engine, subject: who, remote: !!this.cfg.remote, run: run || Date.now() });
    const list = statements(plan);
    try {
      await this.run(list);
    } catch (e) {
      scrub(e, this.cfg.password);
      const report = { ok: false, sent: false, ...plan.report, error: e.message };
      this.last = report;
      throw e;
    }
    const report = { ok: true, sent: true, database: this.cfg.database, url: this.cfg.url, asUser: who?.id || asUser || this.cfg.asUser || null, ...plan.report };
    this.last = report;
    return report;
  }
  status() {
    return {
      enabled: this.enabled,
      target: TARGET_VERSION,
      bundled: false,
      writeBack: false,
      url: this.cfg.url,
      database: this.cfg.database,
      remote: !!this.cfg.remote,
      asUser: this.cfg.asUser,
      passwordEnv: this.cfg.passwordEnv,
      last: this.last,
    };
  }
  async clearVault(vault) {
    await this.run([vaultDelete(vault)]);
  }
  async countVault(vault) {
    await this.open();
    const session = this.driver.session(this.cfg.database ? { database: this.cfg.database } : {});
    try {
      const r = await session.run(VAULT_COUNT_CYPHER, { vault });
      const c = r.records[0]?.get('c');
      return typeof c === 'object' && c != null && typeof c.toNumber === 'function' ? c.toNumber() : Number(c || 0);
    } finally { await session.close(); }
  }
  async close() { await this.driver?.close?.(); this.driver = null; }
}
