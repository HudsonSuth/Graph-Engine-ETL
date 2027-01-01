// Guided (no-code) studio API: workspace, wizard, linking, clean-up, explore, home.
import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { parseCsv } from '../sources/file.js';
import { openDb, ident } from '../db.js';
import { evaluate } from '../expr.js';
import { applyTransform } from '../transforms.js';
import { Pipeline } from '../flow.js';
import { GraphStore } from '../graph.js';
import { compileWorkspace, compileQuestion, cleanupToSteps, RULES, PRESETS, DOC_LABELS } from './compile.js';
import { listDocuments, limitsFrom, DOC_TYPES } from '../documents/index.js';
import { ocrRequested } from '../ocr.js';
import { readOne, columnNames, tableSignature } from '../sources/documents.js';
import { suggestMatches, suggestRelationships, suggestMapping } from './match.js';
import { PolicyStore } from '../abac/policy.js';
import { AbacEngine, ACTIONS, MASK } from '../abac/engine.js';
import { viewGraph, viewRows } from '../abac/guard.js';
import { isCypherRequest, runQueryBody, buildAccess } from '../pattern-query/index.js';
import { canSeeMark, guardExport, guardExportRows, policyFor } from '../markings.js';
import { answerQuestion, applyAppAction, groundRows, listTypes, mapPoints, objectView, reviewDecision, reviewQueue, searchObjects, sessionView } from '../apps.js';
import { SyncOut } from '../syncout/index.js';
import { createSearch } from '../search/service.js';
import { cypherFor } from '../graph.js';
import { createHarness } from '../llm/harness.js';
import { allowRemoteFromEnv, assertLoopbackUrl } from '../rdf/endpoint.js';
import { handleDraftApi, overlayStore } from '../drafts.js';
import { openSecretsStore } from '../secrets-store.js';
import { createDatasetRoles, WORKSPACE_DATASET } from '../auth/dataset-roles.js';

const KEEP_ON_RESET = new Set(['workspace.json', 'secrets.enc', 'secrets.json', 'dataset-roles.json', 'access-rules.json', 'models.json', 'model-prices.json', 'models.probe.json', 'kafka-sink-index.json']); // model registry survives a project reset, like outputs. The Kafka key index survives so the next snapshot can still tombstone keys published before the reset.
const KINDS = ['csv', 'json', 'api', 'database', 'stream', 'documents'];
const slug = s => String(s || 'source').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 30) || 'source';
const hidden = k => k.startsWith('_src_');
const plainProps = p => Object.fromEntries(Object.entries(p || {}).filter(([k]) => !hidden(k)));

// Turn low-level errors into sentences a non-technical person can act on.
export function friendlyError(e, s = {}) {
  const m = String(e?.message || e), st = s.settings || {}, where = st.host || st.url || st.brokers || st.file || st.path || '';
  if (e?.friendly) return m;
  if (/ENOENT|no such file/i.test(m)) return `We couldn't find the file${where ? ` "${basename(where)}"` : ''}. Try uploading it again.`;
  if (/ECONNREFUSED/i.test(m)) return `Nothing answered at ${where}. Check the address and that the service is running.`;
  if (/ENOTFOUND|getaddrinfo/i.test(m)) return `We couldn't find the address ${where}. Check it for typos.`;
  if (/timed? ?out|ETIMEDOUT/i.test(m)) return `${where || 'The service'} took too long to answer. Check the address and your network.`;
  if (/password authentication|28P01|SASL|authenticat/i.test(m)) return 'The username or password was not accepted.';
  if (/HTTP 40[13]/.test(m)) return 'The service said no. Check the access key.';
  if (/HTTP 404/.test(m)) return 'That web address does not exist (404). Check the link.';
  if (/HTTP \d+/.test(m)) return `The service had a problem (${m.match(/HTTP \d+/)[0]}). Try again later.`;
  if (/no such table|does not exist/i.test(m)) return `We couldn't find the table "${st.table}". Pick one from the list.`;
  if (/Unexpected token|JSON|not valid/i.test(m)) return "That doesn't look like JSON data.";
  if (/Bad identifier/.test(m)) return 'Table and column names can only use letters, numbers and underscores.';
  if (/Invalid URL|Failed to parse URL/i.test(m)) return 'That web address is not complete. It should start with http:// or https://';
  if (/fetch failed/i.test(m)) return `We couldn't reach ${where}. Check the address and that the service is running.`;
  return `Something went wrong: ${m}`;
}
const fail = msg => Object.assign(new Error(msg), { friendly: true });
const autoItems = body => { // find the list of records inside an API response
  if (Array.isArray(body)) return { rows: body, itemsPath: '' };
  if (body && typeof body === 'object') { const k = Object.keys(body).find(k => Array.isArray(body[k])); if (k) return { rows: body[k], itemsPath: k }; return { rows: [body], itemsPath: '' }; }
  return { rows: [], itemsPath: '' };
};

export async function createStudio({ app, dataDir, auth = null }) {
  await mkdir(join(dataDir, 'uploads'), { recursive: true });
  const wsFile = join(dataDir, 'workspace.json');
  const secretsStore = openSecretsStore({ dataDir });
  const datasetRoles = createDatasetRoles({ dataDir });
  let ws = existsSync(wsFile) ? JSON.parse(await readFile(wsFile, 'utf8')) : { name: 'My knowledge graph', sources: [], entities: {}, relationships: [], linked: false, asked: false };
  let secrets = secretsStore.readAll();
  const recent = [];
  // ---- access rules (ABAC) and sync-out
  const policy = new PolicyStore(join(dataDir, 'policy.db'));
  const engine = new AbacEngine(policy, { auditFile: join(dataDir, 'audit.ndjson') });
  engine.datasetAllows = (subject, node, need = 'viewer') => datasetRoles.allowsNode(subject, node, need, subject?.datasetRoles);
  // Bring-your-own-model harness (phase L1): data/models.json (fresh install = local Ollama only), keys via keyRef only.
  const llm = createHarness({ dataDir, secret: id => secrets[id], engine, emit: (t, d) => app.broadcast?.(t, d) });
  const syncout = new SyncOut({ graph: app.graph, engine, checkpointFile: join(dataDir, 'sync-checkpoints.json'), kafkaIndexFile: join(dataDir, 'kafka-sink-index.json'), secret: id => secrets[`sink_${id}`], factories: app.sinkFactories || {}, intervalMs: app.syncIntervalMs || 1000 });
  ws.sinks ??= [];
  await syncout.load(); await syncout.configure(ws.sinks); syncout.start();
  // Search (OpenSearch when an OpenSearch output is set up, else the built-in search); access-filtered, see src/search/service.js
  const searchSvc = createSearch({ graph: app.graph, engine, syncout, sinks: () => ws.sinks || [], secret: id => secrets[`sink_${id}`], fetchImpl: app.searchFetch });
  // Fields that make up each type's identity: if any is hidden from a user, they see a pseudonym instead of the key.
  const updateKeyFields = () => {
    const k = {}, add = (label, ...f) => (k[label] ??= []).push(...f.filter(x => x && !k[label]?.includes(x)));
    for (const s of ws.sources) {
      if (s.kind !== 'documents') { add(s.entity, ...new Set([s.key, s.rawKey])); continue; }
      add('Document', 'doc_id', 'path'); for (const l of ['Section', 'Table', 'Row']) add(l, 'source_file');
      for (const t of s.tables || []) add(t.entity, Object.entries(t.fields || {}).find(([, c]) => c === t.key)?.[0] || t.key);
    }
    engine.keyFields = k;
  };
  updateKeyFields();
  let regVer = -1;
  app.onTick = () => {
    if (app.graph.version === regVer) return;
    regVer = app.graph.version;
    const profile = process.env.STREAMGRAPH_SESSION_PROFILE === '1';
    const t0 = profile ? Date.now() : 0;
    try {
      const schema = app.graph.schema();
      const t1 = profile ? Date.now() : 0;
      const added = policy.register(schema);
      if (profile) console.log(`session-profile onTick schema ${t1 - t0} ms register ${Date.now() - t1} ms added ${added}`);
    } catch { /* keep the last snapshot */ }
  };
  const ownerId = () => policy.read().settings.activeUser || 'owner';
  const admin = async who => (await engine.decide({ subject: who.actor, action: 'admin', entity: 'Project', env: { via: 'ui' } })).allow;
  function headerValue(v) { return String(Array.isArray(v) ? v[0] : v || '').trim(); }
  async function whoIs(req) {
    const profile = process.env.STREAMGRAPH_SESSION_PROFILE === '1';
    const tWho = profile ? Date.now() : 0;
    app.onTick(); // make sure every type and field in the data has a policy entry before deciding
    const done = value => { if (profile) console.log(`session-profile whoIs ${Date.now() - tWho} ms`); return value; };
    if (auth?.enabled()) {
      const user = await auth.sessionUser(req);
      if (!user) throw Object.assign(fail('Sign in required.'), { status: 401 });
      if (user.role) {
        try {
          const cur = engine.subject(user.id);
          const same = cur && cur.role === user.role && cur.clearance === user.clearance && (cur.name || cur.id) === user.name
            && JSON.stringify(cur.tags || []) === JSON.stringify(user.tags || [])
            && JSON.stringify(cur.compartments || []) === JSON.stringify(user.compartments || []);
          if (!same) policy.putUser({ id: user.id, name: user.name, role: user.role, clearance: user.clearance, tags: user.tags, compartments: user.compartments });
        } catch { /* a directory write must not widen what this session can see */ }
      }
      const actor = { id: user.id, name: user.name, role: user.role, clearance: user.clearance, tags: user.tags || [], compartments: user.compartments || [], datasetRoles: user.datasetRoles || {} };
      const requested = [headerValue(req.headers['x-sg-as']), headerValue(req.headers['x-user'])].filter(v => v && v !== actor.id);
      if (!requested.length) return done({ actor, subject: actor });
      if (!(await admin({ actor }))) throw Object.assign(fail('Only admins can preview as another user.'), { status: 403 });
      const subject = engine.subject(requested[0]); if (!subject) throw fail(`There is no user "${requested[0]}".`);
      return done({ actor, subject, testAs: requested[0] });
    }
    const actor = { ...engine.subject(ownerId()), datasetRoles: {} }, as = headerValue(req.headers['x-sg-as']);
    if (!as || as === actor?.id) return done({ actor, subject: actor });
    if (!(await admin({ actor }))) throw Object.assign(fail('Only admins can preview as another user.'), { status: 403 });
    const subject = engine.subject(as); if (!subject) throw fail(`There is no user "${as}".`);
    return done({ actor, subject, testAs: as });
  }
  // LLM steps in ETL flows (L2) run as the active user: their ABAC rights decide masking and the remote-model export check.
  // Types and fields seen for the first time are registered the same way as data in the graph (unclassified until set).
  app.llmContext = () => ({ harness: llm, engine, subject: () => engine.subject(ownerId()), ensure: (label, fields) => { try { policy.register({ nodeTypes: [{ label, props: fields }], edgeTypes: [] }); } catch { /* keep the last snapshot: unknown types stay denied */ } } });
  const save = async () => { await writeFile(wsFile, JSON.stringify(ws, null, 2)); secretsStore.replaceAll(secrets); };
  const canDataset = (who, dataset, need) => datasetRoles.allows(who.subject, dataset, need, who.subject?.datasetRoles);
  const filterGraph = (who, nodes, edges, need = 'viewer') => {
    const vis = datasetRoles.filterNodes(who.subject, nodes, need, who.subject?.datasetRoles);
    return { nodes: vis, edges: datasetRoles.filterEdges(who.subject, edges, vis, need, who.subject?.datasetRoles) };
  };
  const requireWorkspace = (who, need) => {
    if (canDataset(who, WORKSPACE_DATASET, need) || datasetRoles.allows(who.subject, '*', need, who.subject?.datasetRoles)) return;
    const ids = [...ws.sources.map(s => s.id), ...Object.keys(datasetRoles.snapshot().users[who.subject?.id] || {}), ...Object.keys(who.subject?.datasetRoles || {})];
    if (ids.some(id => canDataset(who, id, need))) return;
    throw Object.assign(fail(`You have no ${need} role on this dataset.`), { status: 403 });
  };
  const srcName = id => ws.sources.find(s => s.id === id)?.name || id;

  app.resolveSecrets = flow => JSON.parse(JSON.stringify(flow).replace(/\{\{secret:([\w-]+)(\|url)?\}\}/g, (_, id, url) => {
    const v = secrets[id] ?? ''; const out = url ? encodeURIComponent(v) : v; return JSON.stringify(out).slice(1, -1);
  }));
  app.onApplied = ({ ev, ops }) => {
    const n = ops.find(o => o.label); if (!n) return;
    const what = `${n.label} ${n.key}`, from = srcName(String(ev.topic).split('__')[0]); // documents use <source>__doc, __row, __t1 …
    recent.unshift({ at: Date.now(), text: n.op === 'del-node' ? `Removed ${what} (${from})` : n.created ? `New ${what} from ${from}` : `Updated ${what} from ${from}` });
    recent.length = Math.min(recent.length, 40);
  };
  const publicWs = () => ({ ...ws, sources: ws.sources.map(({ sampleRows, ...s }) => ({ ...s, secret: s.hasSecret ? '••••••••' : '' })) });

  // ---- reading data for previews, tests and matching
  async function readRows(s, secret, limit = 500) {
    const st = s.settings || {};
    switch (s.kind) {
      case 'csv': case 'json': {
        if (!st.path) throw fail('Upload a file first.');
        const text = (await readFile(st.path, 'utf8')).replace(/^\uFEFF/, '');
        let rows;
        if (s.kind === 'csv' || st.path.endsWith('.csv')) rows = parseCsv(text);
        else if (/\.(nd)?jsonl?$/.test(st.path) && text.trim().startsWith('{') && text.trim().includes('\n')) rows = text.split('\n').filter(l => l.trim()).map(l => JSON.parse(l));
        else rows = autoItems(JSON.parse(text)).rows;
        if (!rows.length) throw fail('The file has no rows we can read.');
        return { rows: rows.slice(0, limit) };
      }
      case 'api': {
        if (!/^https?:\/\//.test(st.url || '')) throw fail('That web address is not complete. It should start with http:// or https://');
        const ctl = AbortSignal.timeout(6000);
        const res = await fetch(st.url, { headers: secret ? { Authorization: `Bearer ${secret}` } : {}, signal: ctl });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = await res.json();
        const { rows, itemsPath } = st.itemsPath ? { rows: await evaluate(st.itemsPath, body), itemsPath: st.itemsPath } : autoItems(body);
        return { rows: (Array.isArray(rows) ? rows : [rows]).slice(0, limit), itemsPath };
      }
      case 'database': {
        const cfg = st.driver === 'sqlite' ? { driver: 'sqlite', database: resolve(st.file || '') } : { driver: 'postgres', connectionString: `postgres://${encodeURIComponent(st.user || 'postgres')}:${encodeURIComponent(secret || '')}@${st.host || 'localhost'}:${st.port || 5432}/${st.database}` };
        if (cfg.driver === 'sqlite' && !existsSync(cfg.database)) throw fail(`We couldn't find the database file "${st.file}".`);
        const db = await openDb(cfg);
        try {
          const tables = (await db.all(cfg.driver === 'sqlite' ? "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name" : "SELECT table_name AS name FROM information_schema.tables WHERE table_schema='public' ORDER BY 1")).map(r => r.name);
          if (!st.table) return { rows: [], tables };
          if (!tables.includes(st.table)) throw fail(`We couldn't find the table "${st.table}". Pick one from the list.`);
          const rows = await db.all(`SELECT * FROM ${ident(st.table)} LIMIT ${Number(limit)}`);
          const timeCol = Object.keys(rows[0] || {}).find(c => /^(updated|modified|changed)(_at|_on)?$|last_?modified/i.test(c));
          return { rows, tables, timeColumn: timeCol };
        } finally { await db.close(); }
      }
      case 'stream': {
        if (!st.brokers) throw fail('Enter the address of the live feed server.');
        const { Kafka, logLevel } = await import('kafkajs');
        const kafka = new Kafka({ clientId: 'streamgraph-test', brokers: String(st.brokers).split(',').map(x => x.trim()), connectionTimeout: 3000, retry: { retries: 0 }, logLevel: logLevel.NOTHING,
          ...(secret ? { ssl: true, sasl: { mechanism: 'plain', username: st.user, password: secret } } : {}) });
        const admin = kafka.admin();
        try {
          await Promise.race([admin.connect(), new Promise((_, j) => setTimeout(() => j(new Error('timed out')), 4000))]);
          const feeds = await admin.listTopics();
          if (st.feed && !feeds.includes(st.feed)) throw fail(`The live feed "${st.feed}" does not exist on that server.`);
          let rows = [];
          if (st.example) { try { const v = JSON.parse(st.example); rows = Array.isArray(v) ? v : [v]; } catch { throw fail("The example message doesn't look like JSON data."); } }
          return { rows, feeds };
        } finally { await admin.disconnect().catch(() => {}); }
      }
      case 'documents': return readDocuments(st, limit);
      default: throw fail('Pick a kind of source.');
    }
  }
  // Scan a folder of documents for the wizard: what was read, what failed and why, and the tables found.
  async function readDocuments(st, limit = 500) {
    if (!st.folder) throw fail('Choose files to upload, or type the folder that holds your documents.');
    const limits = limitsFrom(st.limits), { files, skipped } = await listDocuments(resolve(st.folder), limits, { text: !!st.textFiles, parser: st.parser, doclingUrl: st.doclingUrl });
    if (!files.length) throw fail(`We found no PDF, Word, Excel, CSV or email (.eml) files in "${basename(st.folder)}".`);
    const documents = [], tables = [];
    const readOpts = { text: !!st.textFiles, ocr: ocrRequested(st.ocr), parser: st.parser, doclingUrl: st.doclingUrl };
    for (const f of files.slice(0, 50)) {
      const r = await readOne(f, limits, readOpts), p = r.parsed;
      documents.push({ file: f.rel, type: DOC_TYPES[f.ext] || f.ext, size: r.fp.size, ok: !r.error, problem: r.error ? friendlyError(r.error) : null, notes: p?.notes || [],
        pages: p?.meta.page_count, sheets: p?.meta.sheet_names, tables: p?.tables.length || 0, sections: p?.sections.length || 0, title: p?.meta.title });
      for (const t of p?.tables || []) {
        const columns = columnNames(t.header);
        tables.push({ file: f.rel, location: t.location, name: t.name, columns, sig: tableSignature(columns), rowCount: t.rows.length,
          rows: t.rows.slice(0, limit).map(x => ({ ...Object.fromEntries(columns.map((c, j) => [c, x.cells[j] ?? ''])), source_file: f.rel, source_location: t.location, source_row: x.row })) });
      }
    }
    if (files.length > 50) documents.push({ file: `…and ${files.length - 50} more files`, type: '', ok: true, notes: ['Not shown in this preview; all files are read when you save.'] });
    return { rows: tables[0]?.rows || [], documents, tables, skipped };
  }
  // Group tables with the same columns (for example the same sheet in monthly workbooks) and suggest what each row is.
  function tableGroups(tables) {
    const groups = new Map(), existing = Object.keys(ws.entities || {}).concat(ws.sources.filter(x => x.kind !== 'documents').map(x => x.entity));
    for (const t of tables) {
      const g = groups.get(t.sig) || groups.set(t.sig, { sig: t.sig, columns: t.columns, tables: [], rows: [] }).get(t.sig);
      g.tables.push({ file: t.file, location: t.location, name: t.name, rowCount: t.rowCount }); g.rows.push(...t.rows);
    }
    return [...groups.values()].map(g => {
      const t0 = g.tables[0], plain = g.rows.map(r => Object.fromEntries(g.columns.map(c => [c, r[c]])));
      const label = `${/^(sheet|file)/.test(t0.location) ? t0.name : ''} ${t0.file}`, sug = suggestMapping(plain, label, existing);
      // No evidence for the suggested type (not in the sheet or file name, not an "<type>_id" column)? Use the sheet name instead.
      const e = sug.entity.toLowerCase(), evidence = (/^sheet /.test(t0.location) ? t0.name : label).toLowerCase().includes(e) || g.columns.some(c => c === `${e}_id` || c.startsWith(e));
      const sheetType = /^sheet /.test(t0.location) && /^[A-Za-z][A-Za-z ]*$/.test(t0.name) ? t0.name.replace(/\s+(\w)/g, (_, c) => c.toUpperCase()).replace(/(?<=[^s])s$/i, '').replace(/^\w/, c => c.toUpperCase()) : null;
      if (!evidence) sug.entity = sheetType || 'Item';
      if (DOC_LABELS.includes(sug.entity)) sug.entity = `${sug.entity}Item`;
      const at = t => (t.location === 'file' ? t.file : /^page/.test(t.location) ? `${t.location} of ${t.file}` : `${t.location} of ${t.file}`);
      const where = g.tables.length === 1 ? `${/^page/.test(t0.location) ? 'on' : 'in'} ${at(t0)}` : `in ${g.tables.length} tables (${g.tables.map(at).slice(0, 3).join('; ')}${g.tables.length > 3 ? '; …' : ''})`;
      const parts = t0.location === 'file' ? 'file and row' : `file, ${/^sheet/.test(t0.location) ? 'sheet' : /^page/.test(t0.location) ? 'page' : 'table'} and row`;
      const sentence = sug.keyIsUnique
        ? `The table ${where} looks like a list of ${sug.entity}s, each identified by ${sug.key}. Each row can become ${/^[AEIOU]/i.test(sug.entity) ? 'an' : 'a'} ${sug.entity} in your graph and will remember its ${parts}.`
        : `The table ${where} has no column that is different on every row, so we suggest keeping it as table rows. You can still pick a type and an identifying column.`;
      return { sig: g.sig, columns: g.columns, tables: g.tables, rowCount: g.tables.reduce((n, t) => n + t.rowCount, 0), preview: g.rows.slice(0, 5), suggestion: { ...sug, fields: Object.fromEntries(g.columns.map(c => [c, c])) }, recommended: !!sug.keyIsUnique, sentence };
    });
  }
  const columnsOf = rows => [...new Set(rows.flatMap(r => Object.keys(r || {})))];
  async function rowsFor(s) { if (s.sampleRows?.length) return s.sampleRows; try { return (await readRows(s, secrets[s.id])).rows; } catch { return []; } }

  async function restart() {
    updateKeyFields();
    app.flow = { ...compileWorkspace(ws), baseDir: app.flow.baseDir };
    if (ws.sources.length) await app.run('continuous'); else await app.stop();
  }

  // Build the graph once in a scratch store to show what linking would produce.
  async function linkedSample(draft) {
    const tmp = { ...ws, ...draft, sources: ws.sources.filter(s => s.kind !== 'stream') };
    const g = new GraphStore(), p = new Pipeline(app.resolveSecrets({ ...compileWorkspace(tmp), baseDir: app.flow.baseDir }), { graph: g });
    await p.runOnce();
    const out = {};
    for (const label of new Set(tmp.sources.map(s => s.entity))) {
      const nodes = g.nodes(label), multi = nodes.filter(n => Object.keys(n.props).filter(hidden).length > 1);
      out[label] = { total: nodes.length, inSeveral: multi.length, examples: multi.slice(0, 4).map(n => ({ key: n.key, sources: Object.keys(n.props).filter(hidden).map(k => srcName(k.slice(5))), props: plainProps(n.props) })) };
    }
    const rels = (tmp.relationships || []).map(r => {
      const s = tmp.sources.find(x => x.id === r.source), type = r.type || `HAS_${s.entity.toUpperCase()}`;
      const rows = g.query(`(a:${r.toEntity})-[:${type}]->(b:${s.entity})`, 1000);
      return { sentence: `Each ${s.entity} belongs to ${/^[AEIOU]/i.test(r.toEntity) ? 'an' : 'a'} ${r.toEntity} via ${r.field}`, links: rows.length, examples: rows.slice(0, 3).map(x => `${x.a.props.name || x.a.key} → ${s.entity} ${x.b.key}`) };
    });
    return { entities: out, relationships: rels, errors: p.lastErrors };
  }

  async function exploreMeta(subject) {
    const sch = app.graph.schema(), nodes = app.graph.nodes();
    const okType = new Map();
    for (const t of [...sch.nodeTypes.map(x => x.label), ...sch.edgeTypes.map(x => x.type)]) okType.set(t, (await engine.decide({ subject, action: 'read', entity: t })).allow);
    sch.nodeTypes = sch.nodeTypes.filter(t => okType.get(t.label));
    sch.edgeTypes = sch.edgeTypes.filter(e => okType.get(e.type)).map(e => ({ ...e, from: e.from.filter(x => okType.get(x)), to: e.to.filter(x => okType.get(x)) }));
    const entities = sch.nodeTypes.map(t => {
      const ns = nodes.filter(n => n.label === t.label), fields = {};
      for (const f of t.props.filter(p => !hidden(p) && engine.visible(subject, t.label, p))) {
        const vals = [...new Set(ns.map(n => n.props[f]).filter(v => v != null && v !== ''))];
        fields[f] = { type: vals.every(v => typeof v === 'number') ? 'number' : 'text', values: (vals.length <= 25 ? vals : vals.slice(0, 25)).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)), many: vals.length > 25 };
      }
      const rel = [...sch.edgeTypes.filter(e => e.from.includes(t.label)).flatMap(e => e.to.map(to => ({ edge: e.type, dir: 'out', entity: to }))),
        ...sch.edgeTypes.filter(e => e.to.includes(t.label)).flatMap(e => e.from.map(fr => ({ edge: e.type, dir: 'in', entity: fr })))];
      return { label: t.label, count: t.count, fields, related: rel };
    });
    const ideas = [];
    for (const e of entities) for (const r of e.related.filter(r => r.dir === 'out').slice(0, 2)) {
      const cands = Object.entries(e.fields).filter(([k, v]) => v.type === 'text' && !/(^|_)id$|^sku$/i.test(k) && v.values.length > 1 && v.values.length <= 6 && v.values.length < e.count && v.values.every(x => isNaN(Number(x))));
      const f = cands.find(([, v]) => v.values.includes('gold')) || cands.find(([k]) => /tier|status|level|segment|type/i.test(k)) || cands[0];
      const v = f && (f[1].values.includes('gold') ? 'gold' : f[1].values[0]);
      ideas.push(f ? { text: /tier|status|level|segment|type/i.test(f[0]) ? `Show ${v} ${e.label.toLowerCase()}s and their ${r.entity.toLowerCase()}s` : `Show ${e.label.toLowerCase()}s where ${f[0]} is ${v} and their ${r.entity.toLowerCase()}s`, question: { entity: e.label, filters: [{ field: f[0], op: 'is', value: v }], related: { ...r, filters: [] } } }
        : { text: `Show ${e.label.toLowerCase()}s and their ${r.entity.toLowerCase()}s`, question: { entity: e.label, filters: [], related: { ...r, filters: [] } } });
    }
    ideas.sort((a, b) => (b.question.filters[0]?.value === 'gold') - (a.question.filters[0]?.value === 'gold'));
    return { entities, ideas: ideas.slice(0, 6) };
  }

  function home() {
    const st = app.state(), now = Date.now();
    const sources = ws.sources.map(s => {
      const x = st.steps[`src_${s.id}`] || {};
      let health = 'green', note = 'Working';
      if (x.lastErrorAt && (!x.lastPollAt || x.lastErrorAt >= x.lastPollAt)) { health = 'red'; note = friendlyError({ message: x.lastError }, s); }
      else if (!st.running) { health = 'amber'; note = 'Paused'; }
      else if (!x.out) { health = 'amber'; note = 'Connected, waiting for the first records'; }
      return { id: s.id, name: s.name, kind: s.kind, entity: s.entity, health, note, records: x.out || 0, perMinute: x.perMinute || 0, lastUpdate: x.lastAt || null, keepInSync: s.keepInSync !== false };
    });
    const linkedNeeded = ws.sources.length >= 2;
    return { running: st.running, counts: st.counts, perMinute: sources.reduce((t, s) => t + s.perMinute, 0), lastUpdate: Math.max(0, ...sources.map(s => s.lastUpdate || 0)) || null,
      sources, demo: !!ws.demo, osintDemo: !!ws.osintDemo, recent: recent.slice(0, 12), entities: st.schema.nodeTypes.map(n => ({ label: n.label, count: n.count })),
      checklist: [
        { id: 'add', text: 'Add your first data source', done: ws.sources.length >= 1 },
        { id: 'add2', text: 'Add a second source to combine', done: ws.sources.length >= 2 },
        { id: 'link', text: 'Connect your sources', done: linkedNeeded && !!ws.linked },
        { id: 'clean', text: 'Tidy up a field (optional)', done: ws.sources.some(s => s.cleanup?.length) },
        { id: 'ask', text: 'Ask your first question', done: !!ws.asked },
      ], now };
  }

  async function loadDemo() {
    const demo = await app.startDemo(), d = app.demoDir, sinksKeep = ws.sinks || [];
    const api = `http://127.0.0.1:${app.port}/demo/api/loyalty`;
    const add = (name, kind, settings, entity, key) => ({ id: slug(name), name, kind, settings, entity, key, rawKey: key, keepInSync: true, syncEverySec: kind === 'json' && settings.path.endsWith('.ndjson') ? 1 : 3, cleanup: [] });
    ws = { name: 'Demo shop', entities: {}, relationships: [], linked: false, asked: false, demo: true, sources: [
      { ...add('Customers spreadsheet', 'csv', { path: join(d, 'customers.csv') }, 'Customer', 'id'), fields: { name: 'name', email: 'email', signup: 'signup' } },
      { ...add('Loyalty program API', 'api', { url: api }, 'Customer', 'cust_id'), fields: { tier: 'tier', points: 'points' } },
      { ...add('Products list', 'json', { path: join(d, 'products.json') }, 'Product', 'sku'), fields: { name: 'name', price: 'price', category: 'category' } },
      { ...add('Orders feed', 'json', { path: join(d, 'orders.ndjson') }, 'Order', 'order_id'), fields: { total: 'total', qty: 'qty', ts: 'ts', customer_id: 'customer_id', sku: 'sku' } },
      { ...add('Inventory database', 'database', { driver: 'sqlite', file: join(d, 'shop.db'), table: 'inventory', changedColumn: 'updated_at' }, 'Product', 'sku'), fields: { stock: 'stock', warehouse: 'warehouse' } },
    ] };
    ws.sinks = sinksKeep; secrets = Object.fromEntries(Object.entries(secrets).filter(([k]) => k.startsWith('sink_'))); recent.length = 0; void demo;
    // Demo sensitivity: customers are personal data (tag pii, classification 1); email is high, points medium, the rest low.
    policy.setEntity('Customer', { tags: ['pii'], classification: 1 });
    for (const [e, fs] of Object.entries({ Customer: { id: 'low', cust_id: 'low', name: 'low', signup: 'low', tier: 'low', email: 'high', points: 'medium' }, Product: { sku: 'low', name: 'low', price: 'low', category: 'low', stock: 'low', warehouse: 'low' }, Order: { order_id: 'low', total: 'low', qty: 'low', ts: 'low', customer_id: 'low', sku: 'low' } }))
      for (const [f, s] of Object.entries(fs)) policy.setField(e, f, s);
    for (const e of ['Product', 'Order', 'HAS_ORDER', 'HAS_PRODUCT']) policy.setEntity(e, { tags: [], classification: 0 });
    await save(); await restart();
  }

  const freshWs = () => ({ name: 'My knowledge graph', sources: [], entities: {}, relationships: [], linked: false, asked: false });
  async function resetProject() {
    await app.reset();                          // stops sources and feeds, clears graph, flow and mapping
    await syncout.reset(); policy.reset(); regVer = -1; await app.onReset?.(); engine.log({ user: ownerId(), action: 'admin', entity: 'Project', allow: true, why: 'Project reset: data, sources, outputs and access rules cleared' });
    ws = freshWs(); ws.sinks = []; secrets = {}; recent.length = 0; updateKeyFields();
    const up = join(dataDir, 'uploads');
    for (const f of await readdir(up).catch(() => [])) await rm(join(up, f), { recursive: true, force: true, maxRetries: 3 });
    for (const f of await readdir(dataDir)) if (f.endsWith('.json') && !KEEP_ON_RESET.has(f)) await rm(join(dataDir, f), { force: true }); // copied flows
    await save();                               // overwrite rather than delete: no Windows file-lock surprises
    return home();
  }
  function backup() {
    const { baseDir, ...flow } = app.flow;
    const exported = guardExport(app.graph.nodes(), app.graph.edges(), { demo: ws.demo === true, policy: policyFor(app.graph) });
    return { kind: 'streamgraph-backup', version: 1, exportedAt: new Date().toISOString(), note: 'Passwords and access keys are not included.',
      workspace: publicWs(), access: (({ settings: { salt, opa, ...s }, ...p }) => ({ ...p, settings: { ...s, opa: { ...opa, token: undefined } } }))(policy.read()), flow, graph: { nodes: exported.nodes, edges: exported.edges } };
  }
  async function ask(question, subject, action, limit = 500, exportOpts = {}) {
    const { pattern, where } = compileQuestion(question);
    const used = [{ e: question?.entity, f: question?.filters || [] }, { e: question?.related?.entity, f: question?.related?.filters || [] }];
    const marks = policyFor(app.graph);
    for (const u of used) for (const f of u.f) {
      if (u.e && f.field && !engine.visible(subject, u.e, f.field)) throw fail(`You can't filter on "${f.field}" because it is hidden for you.`);
      const mark = u.e && f.field ? marks.properties?.[u.e]?.[f.field] : null;
      if (mark && !canSeeMark(mark, marks)) throw fail(`You can't filter on "${f.field}" because it is hidden for you.`);
    }
    const store = overlayStore(app.graph, exportOpts.draft, { view: exportOpts.view || 'draft' });
    const queried = store.query(pattern, limit, where).filter(row => Object.values(row).every(x => !x?.label || datasetRoles.allowsNode(subject, x, action === 'export' ? 'viewer' : 'viewer', subject?.datasetRoles)));
    const raw = action === 'export' ? guardExportRows(queried, { demo: exportOpts.demo === true, policy: policyFor(app.graph) }) : queried;
    const v = await viewRows(engine, subject, action, raw, { via: action === 'export' ? 'export' : 'ui' });
    const grounded = groundRows(store, v.rows);
    const cols = new Set(), masked = new Set();
    const table = grounded.rows.map(r => { const o = {}; for (const n of Object.values(r)) if (n?.label) { const pre = n.label; o[pre] = n.props.name && n.props.name !== MASK ? n.props.name : n.key; (n.masked || []).forEach(m => masked.add(`${pre} ${m}`)); for (const [k, val] of Object.entries(n.props)) if (k !== 'name' && !/(^|_)id$|^sku$/i.test(k)) o[`${pre} ${k}`] = val; } Object.keys(o).forEach(k => cols.add(k)); return o; });
    return { count: grounded.rows.length, hidden: v.hidden + grounded.hidden, deniedTypes: v.deniedTypes, masked: [...masked], columns: [...cols], table, graph: grounded.rows, citations: grounded.citations, compiled: { pattern, where } };
  }
  const csv = (cols, rows) => { const q = x => `"${String(x ?? '').replace(/"/g, '""')}"`; return [cols.map(q).join(','), ...rows.map(r => cols.map(c => q(r[c])).join(','))].join('\r\n') + '\r\n'; };
  function accessView() {
    const p = policy.read(), byEntity = {};
    for (const f of Object.values(p.fields)) (byEntity[f.entity] ??= []).push({ field: f.field, sensitivity: f.sensitivity });
    const { salt, opa, ...settings } = p.settings;
    return { users: p.users, rules: p.rules, version: p.version,
      entities: Object.entries(p.entities).filter(([k]) => k !== 'Project').map(([label, a]) => ({ label, ...a, fields: (byEntity[label] || []).sort((x, y) => x.field.localeCompare(y.field)) })),
      settings: { ...settings, opa: { enabled: !!opa?.enabled, url: opa?.url, timeoutMs: opa?.timeoutMs, hasToken: !!opa?.token } }, actions: ACTIONS, audit: engine.audit.slice(0, 40), loadError: engine.loadError || null,
      note: auth?.enabled()
        ? 'Sign-in uses OIDC. Admins can preview as another user. The owner always keeps admin, and a rule that would lock the owner out is refused. Dataset roles (viewer, editor, admin) apply on top of these rules; no role means deny.'
        : 'Insecure local Owner mode is on: everyone using this app on this computer acts as the Owner. "Test as" previews what another user would see. Set OIDC before binding a public address.',
      datasetRoles: datasetRoles.list(),
      datasets: [WORKSPACE_DATASET, ...ws.sources.map(s => s.id), ...(app.flow?.name && app.flow.name !== 'empty' ? [app.flow.name] : [])],
    };
  }
  async function matrix(userId) {
    const subject = engine.subject(userId); if (!subject) throw fail(`There is no user "${userId}".`);
    const p = policy.read(), out = [];
    for (const e of Object.keys(p.entities).filter(k => k !== 'Project')) {
      const row = { entity: e, actions: {}, fields: [] };
      for (const a of ACTIONS) { const d = await engine.decide({ subject, action: a, entity: e, env: { via: a === 'sync-out' ? 'sync-out' : 'ui' } }); row.actions[a] = { allow: d.allow, trace: d.trace }; }
      for (const f of Object.values(p.fields).filter(f => f.entity === e)) row.fields.push({ field: f.field, sensitivity: f.sensitivity, visible: engine.visible(subject, e, f.field) });
      out.push(row);
    }
    return { user: subject, entities: out };
  }
  const sinkPublic = () => ({ sinks: ws.sinks.map(s => ({ ...s, secret: s.hasSecret ? '••••••••' : '' })), status: syncout.status(), users: Object.values(policy.read().users).map(u => ({ id: u.id, name: u.name })) });
  const OPEN = new Set(['GET /api/studio/workspace', 'GET /api/studio/home', 'GET /api/studio/explore', 'POST /api/studio/ask', 'POST /api/studio/export.csv', 'GET /api/studio/search', 'POST /api/studio/search', 'GET /api/studio/search/status', 'GET /api/studio/apps/session', 'GET /api/studio/apps/types', 'GET /api/studio/apps/search', 'GET /api/studio/apps/object', 'GET /api/studio/apps/map', 'POST /api/studio/apps/answer', 'GET /api/studio/apps/review', 'POST /api/studio/apps/review', 'POST /api/studio/apps/action', 'GET /api/studio/drafts', 'POST /api/studio/drafts', 'GET /api/studio/drafts/one', 'GET /api/studio/drafts/diff', 'GET /api/studio/drafts/review', 'GET /api/studio/drafts/graph', 'GET /api/studio/drafts/audit', 'POST /api/studio/drafts/edit', 'POST /api/studio/drafts/submit', 'POST /api/studio/drafts/approve', 'POST /api/studio/drafts/reject', 'POST /api/studio/drafts/send-back', 'POST /api/studio/drafts/resolve']);
  const draftGraph = url => overlayStore(app.graph, url.searchParams.get('draft'), { view: url.searchParams.get('view') || 'draft' });
  const handlers = {
    'POST /api/studio/reset': async (_, __, b) => { if (b?.confirm !== 'RESET') throw fail('To start a new project, confirm with RESET.'); return resetProject(); },
    'GET /api/studio/backup': async (req, url, _b, res) => { res.setHeader('content-disposition', `attachment; filename="streamgraph-backup-${new Date().toISOString().slice(0, 10)}.json"`); return backup(); },
    'GET /api/studio/workspace': () => ({ workspace: publicWs(), rules: Object.fromEntries(Object.entries(RULES).map(([k, v]) => [k, v.label])), presets: PRESETS, kinds: KINDS }),
    'GET /api/studio/home': () => home(),
    'POST /api/studio/upload': async (req, url) => {
      const name = basename(url.searchParams.get('name') || 'upload.csv').replace(/[^\w.\-]+/g, '_'), folder = url.searchParams.get('folder');
      if (folder) { // documents: files for one source go into their own folder under uploads/
        if (!/^[\w-]{1,40}$/.test(folder)) throw fail('Bad upload folder name.');
        if (!/\.(pdf|docx|xlsx|xls|csv|eml)$/i.test(name)) throw fail('Upload PDF, Word (.docx), Excel (.xlsx or .xls), CSV or email (.eml) files.');
        const buf = await (await import('../app.js')).readBody(req);
        if (buf.length > 20e6) throw fail('That file is larger than 20 MB.');
        const dir = join(dataDir, 'uploads', `docs-${folder}`); await mkdir(dir, { recursive: true });
        const path = join(dir, name); await writeFile(path, buf);
        return { path, folder: dir, name };
      }
      if (!/\.(csv|json|ndjson|jsonl)$/i.test(name)) throw fail('Upload a .csv or .json file.');
      const buf = await (await import('../app.js')).readBody(req);
      if (buf.length > 20e6) throw fail('That file is larger than 20 MB.');
      const path = join(dataDir, 'uploads', `${Date.now()}-${name}`); await writeFile(path, buf);
      return { path, name };
    },
    // Wizard step 2-3: test the connection and preview the first rows. Secret may come from the form or, when editing, from the server store.
    'POST /api/studio/test': async (_, __, b) => {
      const s = { kind: b.kind, settings: b.settings || {} };
      try {
        const r = await readRows(s, b.secret || (b.id && secrets[b.id]) || '', 200);
        if (s.kind === 'documents') {
          const ok = r.documents.filter(d => d.ok && d.size != null), bad = r.documents.filter(d => !d.ok), types = {};
          for (const d of ok) types[d.type] = (types[d.type] || 0) + 1;
          const groups = tableGroups(r.tables);
          return { ok: true, message: `We read ${ok.length} of ${ok.length + bad.length} file${ok.length + bad.length === 1 ? '' : 's'} (${Object.entries(types).map(([t, n]) => `${n} ${t}`).join(', ') || 'none'}) and found ${r.tables.length} table${r.tables.length === 1 ? '' : 's'}.${bad.length ? ` ${bad.length} file${bad.length === 1 ? '' : 's'} could not be read; see below.` : ''}`,
            documents: r.documents, skipped: r.skipped, groups, preview: r.rows.slice(0, 8), columns: columnsOf(r.rows) };
        }
        const columns = columnsOf(r.rows);
        return { ok: true, message: r.rows.length ? `Connected. We found ${r.rows.length}${r.rows.length >= 200 ? '+' : ''} records.` : 'Connected.', preview: r.rows.slice(0, 8), columns,
          tables: r.tables, feeds: r.feeds, itemsPath: r.itemsPath, timeColumn: r.timeColumn, suggestion: r.rows.length ? suggestMapping(r.rows, b.name || '', Object.keys(ws.entities || {}).concat(ws.sources.map(x => x.entity))) : null };
      } catch (e) { return { ok: false, message: friendlyError(e, s) }; }
    },
    'POST /api/studio/sources': async (_, __, b) => {
      if (!KINDS.includes(b.kind)) throw fail('Pick a kind of source.');
      if (!b.name?.trim()) throw fail('Give this source a name.');
      let tables;
      if (b.kind === 'documents') {
        if (!b.settings?.folder) throw fail('Choose files or a folder first.');
        tables = (b.tables || []).filter(t => t?.entity).map(t => {
          const e = String(t.entity).trim();
          if (!/^[A-Za-z]\w*$/.test(e)) throw fail('Pick what each table row is about, using letters only (for example Customer).');
          const entity = e[0].toUpperCase() + e.slice(1);
          if (DOC_LABELS.includes(entity)) throw fail(`"${entity}" is used for the documents themselves. Pick another name.`);
          if (!t.sig || !t.key) throw fail(`Pick the column that identifies each ${entity}.`);
          return { sig: String(t.sig), entity, key: String(t.key), fields: t.fields && Object.keys(t.fields).length ? t.fields : Object.fromEntries(String(t.sig).split('|').map(c => [c, c])), label: t.label || '' };
        });
        b.entity = 'Document'; b.key = 'doc_id';
      }
      if (!b.entity?.trim() || !/^[A-Za-z]\w*$/.test(b.entity.trim())) throw fail('Pick what this data is about, using letters only (for example Customer).');
      if (!b.key) throw fail('Pick the field that identifies each record.');
      let id = b.id || slug(b.name); if (!b.id) { let n = 2; const base = id; while (ws.sources.some(s => s.id === id)) id = `${base}_${n++}`; }
      const prev = ws.sources.find(s => s.id === id);
      const entity = b.entity.trim()[0].toUpperCase() + b.entity.trim().slice(1);
      const src = { id, name: b.name.trim(), kind: b.kind, settings: { ...b.settings }, entity, key: b.key, rawKey: b.key, fields: b.fields || {}, keepInSync: b.keepInSync !== false,
        syncEverySec: b.syncEverySec || (b.kind === 'documents' ? 30 : 5), cleanup: b.cleanup || prev?.cleanup || [], hasSecret: !!(b.secret || (prev?.hasSecret && secrets[id])), sampleRows: b.kind === 'stream' ? (b.sampleRows || []) : undefined, ...(tables ? { tables } : {}) };
      if (b.secret) secrets[id] = b.secret;
      delete src.settings.password; delete src.settings.token; // never persist secrets in the workspace file
      ws.sources = prev ? ws.sources.map(s => (s.id === id ? src : s)) : [...ws.sources, src];
      await save(); await restart();
      return { id, workspace: publicWs() };
    },
    'DELETE /api/studio/sources': async (_, url) => {
      const id = url.searchParams.get('id'); ws.sources = ws.sources.filter(s => s.id !== id); ws.relationships = ws.relationships.filter(r => r.source !== id); delete secrets[id];
      await save(); await restart(); return { workspace: publicWs() };
    },
    'GET /api/studio/suggestions': async () => {
      const srcs = await Promise.all(ws.sources.filter(s => s.kind !== 'documents').map(async s => ({ id: s.id, name: s.name, entity: s.entity, key: s.key, rows: await rowsFor(s) })));
      const matches = suggestMatches(srcs);
      const rules = { ...Object.fromEntries(Object.entries(ws.entities).map(([k, v]) => [k, v.rule])), ...Object.fromEntries(matches.map(m => [m.entity, m.rule])) };
      const keyed = srcs.map(s => { const m = matches.find(m => m.a.source === s.id || m.b.source === s.id); return m ? { ...s, key: m.a.source === s.id ? m.a.field : m.b.field } : s; });
      return { matches, relationships: suggestRelationships(keyed, rules), current: { entities: ws.entities, relationships: ws.relationships }, sources: srcs.map(s => ({ id: s.id, name: s.name, entity: s.entity, key: s.key, columns: columnsOf(s.rows) })) };
    },
    // draft = { matches: [{a:{source,field}, b:{source,field}, rule, entity}], relationships: [...] } -> workspace keys/rules
    'POST /api/studio/linked-sample': async (_, __, b) => linkedSample(applyLinks(structuredClone(ws), b)),
    'POST /api/studio/links': async (_, __, b) => { ws = applyLinks(ws, b); ws.linked = true; await save(); await restart(); return { workspace: publicWs() }; },
    'POST /api/studio/cleanup-preview': async (_, __, b) => {
      const s = ws.sources.find(x => x.id === b.sourceId); if (!s) throw fail('Pick a source.');
      const before = (await rowsFor(s)).slice(0, 8), after = [];
      const steps = cleanupToSteps(b.cleanup || []);
      for (const r of before) { let ev = { op: 'c', topic: s.id, data: r }; for (const st of steps) { ev = ev && await applyTransform(st, ev); } after.push(ev ? ev.data : null); }
      return { before, after, kept: after.filter(Boolean).length };
    },
    'POST /api/studio/cleanup': async (_, __, b) => {
      const s = ws.sources.find(x => x.id === b.sourceId); if (!s) throw fail('Pick a source.');
      cleanupToSteps(b.cleanup || []); s.cleanup = b.cleanup || [];
      for (const c of s.cleanup) if (c.do === 'combine' && c.into && !Object.values(s.fields).includes(c.into)) s.fields[c.into.toLowerCase().replace(/\W+/g, '_')] = c.into;
      await save(); await restart(); return { workspace: publicWs() };
    },
    'GET /api/studio/explore': (req, url, b, res, who) => { requireWorkspace(who, 'viewer'); return exploreMeta(who.subject); },
    'POST /api/studio/ask': async (_, __, b, res, who) => {
      requireWorkspace(who, 'viewer');
      const r = await ask(b.question, who.subject, 'query', b.limit || 500, { draft: b.draft, view: b.view || 'draft' });
      if (!ws.asked && !who.testAs) { ws.asked = true; await save(); }
      return { ...r, testAs: who.testAs || null };
    },
    'POST /api/studio/export.csv': async (_, __, b, res, who) => {
      requireWorkspace(who, 'viewer');
      const r = await ask(b.question, who.subject, 'export', 5000, { demo: b?.demo === true });
      res.setHeader('content-disposition', 'attachment; filename="streamgraph-results.csv"');
      return { __raw: csv(r.columns, r.table), type: 'text/csv; charset=utf-8' };
    },
    'GET /api/studio/search': async (_, url, b, res, who) => { requireWorkspace(who, 'viewer'); return { ...(await searchSvc.search(who.subject, url.searchParams)), testAs: who.testAs || null }; },
    'POST /api/studio/search': async (_, url, b, res, who) => { requireWorkspace(who, 'viewer'); return { ...(await searchSvc.search(who.subject, b || {})), testAs: who.testAs || null }; },
    'GET /api/studio/search/status': () => searchSvc.status(),
    // Typed-object screens. The same loopback server. Clearance is the server policy, not a value the browser picks.
    'GET /api/studio/apps/session': (req, url, b, res, who) => { requireWorkspace(who, 'viewer'); return sessionView(app.graph); },
    'GET /api/studio/apps/types': (req, url, b, res, who) => { requireWorkspace(who, 'viewer'); return listTypes(draftGraph(url)); },
    'GET /api/studio/apps/search': (_, url, b, res, who) => { requireWorkspace(who, 'viewer'); return searchObjects(draftGraph(url), { type: url.searchParams.get('type') || undefined, q: url.searchParams.get('q') || '', property: url.searchParams.get('property') || undefined, value: url.searchParams.has('value') ? url.searchParams.get('value') : undefined }); },
    'GET /api/studio/apps/object': (_, url, b, res, who) => {
      requireWorkspace(who, 'viewer');
      const type = url.searchParams.get('type'), id = url.searchParams.get('id');
      if (!type || !id) throw fail('type and id are required');
      const found = objectView(draftGraph(url), { type, id, valid: url.searchParams.get('valid'), tx: url.searchParams.get('tx'), version: url.searchParams.get('version') });
      if (found.error && /dateTime/.test(found.error)) throw fail(found.error);
      return { ...found, draft: url.searchParams.get('draft') || null, view: url.searchParams.get('view') || (url.searchParams.get('draft') ? 'draft' : 'live') };
    },
    'GET /api/studio/apps/map': (_, url, b, res, who) => {
      requireWorkspace(who, 'viewer');
      const found = mapPoints(draftGraph(url), { type: url.searchParams.get('type') || undefined, property: url.searchParams.get('property') || undefined, value: url.searchParams.has('value') ? url.searchParams.get('value') : undefined, asOf: url.searchParams.get('asOf'), tx: url.searchParams.get('tx') });
      if (found.error && /dateTime/.test(found.error)) throw fail(found.error);
      return found;
    },
    'POST /api/studio/apps/answer': (_, __, b, _res, who) => { requireWorkspace(who, 'viewer'); return answerQuestion(app.graph, { text: typeof b.text === 'string' ? b.text : b.question, type: b.type }); },
    'GET /api/studio/apps/review': (req, url, b, res, who) => { requireWorkspace(who, 'editor'); return reviewQueue(app.graph); },
    'POST /api/studio/apps/review': (_, __, b, _res, who) => { requireWorkspace(who, 'editor'); return reviewDecision(app.graph, { decision: b.decision, proposalId: b.proposalId, actor: who.subject?.id || 'owner', engine, sync: syncout }); },
    'POST /api/studio/apps/action': (_, __, b, _res, who) => { requireWorkspace(who, 'editor'); return applyAppAction(app.graph, { action: b.action, parameters: b.parameters, dryRun: b.dryRun === true, actor: who.subject?.id || 'owner' }, { engine, sync: syncout }); },
    'GET /api/studio/drafts': async (req, url, _b, _res, who) => { requireWorkspace(who, 'viewer'); const out = await handleDraftApi(app.graph, req, url, {}, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts': async (req, url, b, _res, who) => { requireWorkspace(who, 'editor'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'GET /api/studio/drafts/one': async (req, url, _b, _res, who) => { requireWorkspace(who, 'viewer'); const out = await handleDraftApi(app.graph, req, url, {}, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'GET /api/studio/drafts/diff': async (req, url, _b, _res, who) => { requireWorkspace(who, 'viewer'); const out = await handleDraftApi(app.graph, req, url, {}, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'GET /api/studio/drafts/review': async (req, url, _b, _res, who) => { requireWorkspace(who, 'viewer'); const out = await handleDraftApi(app.graph, req, url, {}, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'GET /api/studio/drafts/graph': async (req, url, _b, _res, who) => { requireWorkspace(who, 'viewer'); const out = await handleDraftApi(app.graph, req, url, {}, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'GET /api/studio/drafts/audit': async (req, url, _b, _res, who) => { requireWorkspace(who, 'viewer'); const out = await handleDraftApi(app.graph, req, url, {}, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts/edit': async (req, url, b, _res, who) => { requireWorkspace(who, 'editor'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts/submit': async (req, url, b, _res, who) => { requireWorkspace(who, 'editor'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts/approve': async (req, url, b, _res, who) => { requireWorkspace(who, 'admin'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts/reject': async (req, url, b, _res, who) => { requireWorkspace(who, 'admin'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts/send-back': async (req, url, b, _res, who) => { requireWorkspace(who, 'admin'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    'POST /api/studio/drafts/resolve': async (req, url, b, _res, who) => { requireWorkspace(who, 'editor'); const out = await handleDraftApi(app.graph, req, url, b, { ...who, engine, datasetRoles }); if (out.status !== 200) throw Object.assign(fail(out.body.error), { status: out.status }); return out.body; },
    // ---- access rules
    'GET /api/studio/access': () => accessView(),
    'POST /api/studio/access/user': async (_, __, b) => { policy.putUser({ ...b, clearance: Number(b.clearance) }); return accessView(); },
    'DELETE /api/studio/access/user': async (_, url) => { policy.deleteUser(url.searchParams.get('id')); return accessView(); },
    'POST /api/studio/access/rule': async (_, __, b) => {
      const r = b.rule || {}; if (!String(r.name || '').trim()) throw fail('Give the rule a short description.');
      if (!(r.actions || []).length) throw fail('Pick at least one thing people can do.');
      const id = r.id || `rule-${Date.now().toString(36)}`, before = policy.read().rules.find(x => x.id === id);
      policy.putRule({ ...r, id, enabled: r.enabled !== false });
      if (!(await engine.decide({ subjectId: 'owner', action: 'admin', entity: 'Project', env: { via: 'ui' } })).allow) { // never let a rule lock the owner out
        if (before) policy.putRule(before); else policy.deleteRule(id);
        throw fail('That rule would stop you (the owner) from managing this project, so it was not added.');
      }
      return accessView();
    },
    'DELETE /api/studio/access/rule': async (_, url) => { policy.deleteRule(url.searchParams.get('id')); return accessView(); },
    'POST /api/studio/access/field': async (_, __, b) => { policy.setField(b.entity, b.field, b.sensitivity); return accessView(); },
    'POST /api/studio/access/entity': async (_, __, b) => { policy.setEntity(b.entity, { tags: (b.tags || []).map(t => String(t).trim().toLowerCase()).filter(Boolean), classification: Number(b.classification) }); return accessView(); },
    'POST /api/studio/access/opa': async (_, __, b) => {
      const cur = policy.read().settings.opa || {};
      if (b.url && !/^https?:\/\//.test(b.url)) throw fail('The OPA address should start with http:// or https://');
      policy.setSettings({ opa: { ...cur, enabled: !!b.enabled, url: b.url || cur.url, timeoutMs: Number(b.timeoutMs) || cur.timeoutMs || 1000, ...(b.token ? { token: b.token } : {}) } }); return accessView();
    },
    'POST /api/studio/access/explain': async (_, __, b) => { const subject = engine.subject(b.user); if (!subject) throw fail(`There is no user "${b.user}".`); return engine.decide({ subject, action: b.action, entity: b.entity, env: { via: b.via || 'ui' } }); },
    'POST /api/studio/access/matrix': async (_, __, b) => matrix(b.user),
    'GET /api/studio/access/audit': () => ({ audit: engine.audit }),
    'GET /api/studio/access/datasets': () => ({ ...datasetRoles.list(), datasets: [WORKSPACE_DATASET, ...ws.sources.map(s => s.id)] }),
    'POST /api/studio/access/datasets': async (_, __, b) => datasetRoles.assign({ userId: b.userId || b.user, dataset: b.dataset, role: b.role }),
    'DELETE /api/studio/access/datasets': async (_, url) => datasetRoles.revoke({ userId: url.searchParams.get('user'), dataset: url.searchParams.get('dataset') }),
    // ---- sync-out (live output connectors)
    'GET /api/studio/sinks': () => sinkPublic(),
    'POST /api/studio/sinks/test': async (_, __, b) => {
      try { const t = await syncout.test({ kind: b.kind, settings: b.settings || {}, password: b.secret || (b.id && secrets[`sink_${b.id}`]) || undefined }); return { ok: true, message: b.kind === 'opensearch' && t ? `Connected. Cluster ${t.cluster} is ${t.status}; test write to ${t.index} worked.` : 'Connected.' }; }
      catch (e) { return { ok: false, message: friendlyError(e) }; }
    },
    'POST /api/studio/sinks': async (_, __, b) => {
      if (!['neo4j', 'memgraph', 'postgres', 'kafka', 'opensearch', 'allegrograph'].includes(b.kind)) throw fail('Pick where to send the data.');
      if (b.kind === 'allegrograph') {
        if ((b.secret && b.secret !== '••••••••') || b.settings?.password) throw fail('Set ALLEGROGRAPH_PASSWORD in the environment. This form does not store an AllegroGraph password.');
        try { assertLoopbackUrl(b.settings?.url || 'http://127.0.0.1:10035/repositories/streamgraph', { allowRemote: allowRemoteFromEnv() }); }
        catch (e) { throw fail(e.message); }
      }
      if (!String(b.name || '').trim()) throw fail('Give this output a name.');
      if (!engine.subject(b.asUser || 'sync-service')) throw fail('Pick who the data is sent as.');
      if (b.kind === 'kafka' && !b.settings?.topic) throw fail('Enter the live feed (topic) name to publish to.');
      const id = b.id || `${slug(b.name)}_${Date.now().toString(36).slice(-4)}`;
      if (b.secret && b.secret !== '••••••••') secrets[`sink_${id}`] = b.secret;
      const settings = { ...(b.settings || {}) }; delete settings.password;
      const s = { id, name: b.name.trim(), kind: b.kind, settings, asUser: b.asUser || 'sync-service', enabled: b.enabled !== false, hasSecret: !!secrets[`sink_${id}`] };
      ws.sinks = ws.sinks.some(x => x.id === id) ? ws.sinks.map(x => (x.id === id ? s : x)) : [...ws.sinks, s];
      await save(); await syncout.configure(ws.sinks); return sinkPublic();
    },
    // Models registry (admin only, like every non-OPEN studio route): keyRef/baseURL can't be changed by non-admins (403).
    'GET /api/studio/models': async () => ({ registry: llm.models(), probes: llm.probes(), prices: llm.prices() }),
    'POST /api/studio/models': async (_, __, b, ___, who) => {
      try { return { registry: llm.saveModels(b, { isAdmin: await admin(who) }) }; }
      catch (e) { throw Object.assign(e, { friendly: true }); } // keep the validation sentence; friendlyError would hide "not valid"
    },
    'POST /api/studio/models/test': async (_, __, b) => ({ flags: await llm.probe(String(b.name || ''), { force: true }) }),
    'POST /api/studio/model-prices': async (_, __, b) => ({ prices: llm.savePrices(b) }),
    'POST /api/studio/models/import-catalog': async (_, __, b, ___, who) => llm.importCatalog(String(b.preset || ''), { region: b.region, baseURL: b.baseURL, keyRef: b.keyRef, prefix: b.prefix, only: b.only, isAdmin: await admin(who) }),
    'DELETE /api/studio/sinks': async (_, url) => { const id = url.searchParams.get('id'); ws.sinks = ws.sinks.filter(s => s.id !== id); delete secrets[`sink_${id}`]; await save(); await syncout.configure(ws.sinks); return sinkPublic(); },
    'POST /api/studio/sinks/sync-now': async () => { await syncout.cycle(); return sinkPublic(); },
    'POST /api/studio/demo': async () => { await loadDemo(); return { workspace: publicWs() }; },
    'POST /api/studio/osint-demo': async () => {
      await app.stop();
      const { loadOsintDemo, OSINT_EXPLORE_PATH } = await import('../../explore/demos/osint/load.js');
      const loaded = await loadOsintDemo({ graph: app.graph, app, ex: app.getExplore?.() || null, datasetRoles });
      ws = { ...ws, name: 'Highlander Ridge OSINT demo', demo: true, osintDemo: true, asked: false };
      await save();
      return { workspace: publicWs(), explore: OSINT_EXPLORE_PATH, nodes: loaded.counts.nodes, links: loaded.counts.edges, review: loaded.review };
    },
    'POST /api/studio/pause': async () => { await app.stop(); return home(); },
    'POST /api/studio/resume': async () => { await restart(); return home(); },
  };

  function applyLinks(target, b) {
    for (const m of b.matches || []) {
      if (!RULES[m.rule]) throw fail('Pick how to compare the values.');
      target.entities[m.entity] = { rule: m.rule };
      for (const side of [m.a, m.b]) { const s = target.sources.find(x => x.id === side.source); if (s) { s.key = side.field; if (!s.fields[side.field]) s.fields[slug(side.field)] = side.field; } }
    }
    if (b.relationships) target.relationships = b.relationships.map(r => {
      if (!/^[A-Za-z]\w*$/.test(r.toEntity || '')) throw fail('Linked things need a simple name such as Customer.');
      const s = target.sources.find(x => x.id === r.source); if (!s) throw fail('Pick a source for the link.');
      return { source: r.source, field: r.field, toEntity: r.toEntity, type: r.type || `HAS_${s.entity.toUpperCase()}` };
    });
    return target;
  }

  return {
    async handle(req, res, url) {
      const h = handlers[`${req.method} ${url.pathname}`];
      const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
      if (!h) {
        const other = Object.keys(handlers).find(k => k.endsWith(' ' + url.pathname));
        if (other) { res.setHeader('allow', other.split(' ')[0]); return send(405, { error: `Use ${other.split(' ')[0]} for this.` }); }
        return send(404, { error: 'not found' });
      }
      try {
        const who = await whoIs(req);
        if (!OPEN.has(`${req.method} ${url.pathname}`) && !(await admin(who))) return send(403, { error: 'Your access rules do not allow managing this project.' });
        const b = req.method === 'POST' && url.pathname !== '/api/studio/upload' ? await (async () => { const { readBody } = await import('../app.js'); const x = await readBody(req); return x.length ? JSON.parse(x) : {}; })() : undefined;
        const out = await h(req, url, b, res, who);
        if (out?.__raw !== undefined) { res.writeHead(200, { 'content-type': out.type }); return res.end(out.__raw); }
        send(200, out);
      } catch (e) { send(e.status || 400, { error: friendlyError(e) }); }
    },
    // Access rules for the advanced API: graph, query and Cypher export are filtered; config changes need admin.
    async guardApp(req, res, url) {
      const p = url.pathname, send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
      try {
        const who = await whoIs(req), env = { via: 'api' };
        if (p === '/api/graph') { const view = overlayStore(app.graph, url.searchParams.get('draft'), { view: url.searchParams.get('view') || 'draft' }); const scoped = filterGraph(who, view.nodes(), view.edges(), 'viewer'); const v = await viewGraph(engine, who.subject, 'read', scoped.nodes, scoped.edges, env); send(200, { nodes: v.nodes, edges: v.edges, version: app.graph.version, hidden: v.hidden + (view.nodes().length - scoped.nodes.length), draft: url.searchParams.get('draft') || null }); return true; }
        if (p === '/api/query' && req.method === 'POST') {
          const { readBody } = await import('../app.js');
          const x = await readBody(req);
          const body = x.length ? JSON.parse(x) : {};
          try {
            const store = overlayStore(app.graph, body.draft || url.searchParams.get('draft'), { view: body.view || url.searchParams.get('view') || 'draft' });
            if (isCypherRequest(body)) {
              const access = await buildAccess({ engine, subject: who.subject, graph: store, markings: app.graph.markings, action: 'query', env, datasetRoles });
              const result = await runQueryBody(store, body, { access, engine, subject: who.subject });
              send(200, result);
              return true;
            }
            const { pattern, limit, where } = body;
            const rows = store.query(pattern, limit, where).filter(row => Object.values(row).every(n => !n?.label || datasetRoles.allowsNode(who.subject, n, 'viewer', who.subject?.datasetRoles)));
            const v = await viewRows(engine, who.subject, 'query', rows, env);
            send(200, { rows: v.rows, hidden: v.hidden });
            return true;
          } catch (e) {
            send(e.status || 400, { error: e.message, code: e.code || 'query', line: e.line, column: e.column, offset: e.offset });
            return true;
          }
        }
        if (p === '/api/export.cypher') {
          const demo = url.searchParams.get('demo') === '1';
          const scoped = filterGraph(who, app.graph.nodes(), app.graph.edges(), 'viewer');
          const exported = guardExport(scoped.nodes, scoped.edges, { demo, policy: policyFor(app.graph) });
          const v = await viewGraph(engine, who.subject, 'export', exported.nodes, exported.edges, { via: 'export' });
          res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }); res.end(cypherFor(v.nodes, v.edges)); return true;
        }
        if (p === '/api/state' || p === '/api/events' || p === '/api/alerts/events') return false;
        if ((p === '/api/alerts' && req.method === 'GET') || (p === '/api/alerts/ingest' && req.method === 'POST')) return false;
        if (req.method === 'POST' && /^\/api\/alerts\/[^/]+\/ack$/.test(p)) return false;
        if (!(await admin(who))) { send(403, { error: 'Your access rules do not allow managing this project.' }); return true; }
        return false;
      } catch (e) { send(e.status || 400, { error: friendlyError(e) }); return true; }
    },
    get workspace() { return ws; }, llm, search: searchSvc, whoIs, isAdmin: admin, ownerId, secrets: () => secrets, datasetRoles, resetProject, backup, policy, engine, syncout, home, exploreMeta, linkedSample,
  };
}
