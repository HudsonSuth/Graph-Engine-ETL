import { pathToFileURL } from 'node:url';
// StreamGraph server core: flow API, live SSE, static UI, guided studio API.
import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname, join, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { loadFlow, validateFlow, copyFlow, Pipeline, KINDS, AGENT_KINDS, editorKinds } from './flow.js';
import { GraphStore } from './graph.js';
import { handleAgentApi, runScheduled } from './agents/http.js';
import { agentsEnabled } from './agents/index.js';
import { createScheduler } from './agents/schedule.js';
import { silenceLangChainTracing } from './agents/trace.js';
import { createStudio } from './studio/api.js';
import { createAuth } from './auth.js';
import { resolveAuthMode } from './auth/default.js';
import { openSecretsStore } from './secrets-store.js';
import { attachShacl } from './shacl/gate.js';
import { resolveTbox } from './shacl/tbox.js';
import { latestBatchReport } from './shacl/batch.js';
import { lineageOfNode, listRuns, producedByRun } from './lineage.js';
import { asOf } from './temporal.js';
import { diffVersions, listVersions, pinVersion, pruneDatasetVersions, resolveVersion, restoreVersion, showVersion } from './versions.js';
import { listObjects, objectModel, readObject } from './objects.js';
import { actionCatalog, applyAction, listAudit } from './actions.js';
import { bindMarkings } from './markings.js';
import { decide, listQueue, proposeSplink } from './review.js';
import { handleRecordMatch } from './record-match/http.js';
import { handleDraftApi, overlayStore } from './drafts.js';
import { loadTboxSchema } from './shacl/tbox.js';
import { extractCypher } from './kuzu.js'; // pure helpers (no native dep at import time)
import { isCypherRequest, runQueryBody } from './pattern-query/index.js';
import { HumanMessage } from '@langchain/core/messages';
import { createAlertService } from './alerts.js';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  const STATIC = { '/': 'public/index.html', '/sdk/streamgraph.js': 'sdk/js/streamgraph.js', '/advanced': 'public/advanced.html', '/advanced.html': 'public/advanced.html', '/app.js': 'public/app.js', '/style.css': 'public/style.css',
  '/studio.js': 'public/studio.js', '/studio.css': 'public/studio.css', '/auth-bar.js': 'public/auth-bar.js', '/vendor/cytoscape.min.js': 'node_modules/cytoscape/dist/cytoscape.min.js',
  '/record-match': 'explore/public/record-match.html', '/explore/record-match': 'explore/public/record-match.html' };
export const readBody = req => new Promise((r, j) => { const c = []; req.on('data', x => c.push(x)); req.on('end', () => r(Buffer.concat(c))); req.on('error', j); });
export const json = (res, code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };

const testing = () => process.env.NODE_TEST_CONTEXT != null || process.execArgv.includes('--test') || process.argv.includes('--test');
/** Checkpoints hold prompts and retrieved text. Tests must not write them into this repo. */
export function agentStatePaths(dataDir = join(ROOT, 'data')) {
  const dir = resolve(dataDir);
  const root = resolve(ROOT);
  if (testing() && (dir === root || dir.startsWith(root + sep))) throw new Error(`tests must write agent checkpoints to a temp directory, not ${dir}`);
  return {
    dataDir: dir,
    agentCheckpointFile: join(dir, 'agent-checkpoints.json'),
    agentRunsFile: join(dir, 'agent-runs.json'),
    agentTraceFile: join(dir, 'agent-traces.json'),
    agentScheduleFile: join(dir, 'agent-schedules.json'),
    agentMemoryFile: join(dir, 'agents', 'memory.db'),
  };
}

export async function startServer({ host = process.env.HOST || '127.0.0.1', port = 8080, flowPath, graphFile = ':memory:', dataDir = join(ROOT, 'data'), demo = false, runAtBoot = false, log = console.log, sinkFactories = {}, syncIntervalMs = 1000, searchFetch, tbox: tboxOption, kuzuFile = process.env.KUZU_DB, clearance = null, alertWebhookAllow, alertProduction, argv = process.argv } = {}) {
  const authMode = resolveAuthMode({ host, env: process.env, argv, log: typeof log === 'function' ? log : () => {} });
  openSecretsStore({ dataDir }); // fail closed when the key is missing; migrate plaintext on first open
  const statePaths = agentStatePaths(dataDir);
  const graph = new GraphStore(graphFile);
  const flow = flowPath && existsSync(flowPath) ? loadFlow(flowPath) : { name: 'empty', baseDir: ROOT, steps: [], links: [] };
  const tbox = resolveTbox({ option: tboxOption, env: process.env, flowName: flow.name });
  await attachShacl(graph, { tbox, log: typeof log === 'function' ? log : () => {} });
  bindMarkings(graph, flow, { clearance });
  const clients = new Set();
  let kuzu = null; // optional Kùzu mirror for /api/cypher + /api/ask (text2cypher); --kuzu <file> or KUZU_DB env
  if (kuzuFile) {
    try {
      const { KuzuGraph } = await import('./kuzu.js');
      kuzu = await new KuzuGraph({ file: kuzuFile }).open();
    } catch (e) { log?.(`kuzu disabled: ${e.message}`); }
  }
  const app = {
    graph, port, flowPath, sinkFactories, syncIntervalMs, searchFetch, pipe: null, demo: null, demoDir: join(ROOT, 'demo'),
    ...statePaths,
    flow,
    resolveSecrets: f => f, onApplied: () => {},
    state() { const p = app.pipe; return { name: app.flow.name, running: !!p?.running, health: p?.health() || { status: 'unknown', checks: [] }, alerts: app.alerts?.summary() || { unread: 0, recent: [] }, counts: graph.counts(), version: graph.version, schema: graph.schema(), steps: p?.stepSchemas() || {}, errors: p?.lastErrors || [], validation: validateFlow(app.flow), shacl: graph.validation.snapshot() }; },
    broadcast(event, data) { const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`; for (const c of clients) c.write(msg); },
    async run(mode = 'continuous') {
      await app.pipe?.stop(); graph.clear();
      const p = app.pipe = new Pipeline(app.resolveSecrets(app.flow), { graph, ctx: { llm: app.llmContext?.() } }); // llm: harness + ABAC subject for LLM steps (L2)
      p.on('tick', () => { app.onTick?.(); app.broadcast('state', app.state()); });
      p.on('error-event', e => app.broadcast('error', e));
      p.on('applied', x => app.onApplied(x));
      if (mode === 'batch') await p.runOnce(); else await p.start();
      app.onTick?.();
      app.broadcast('state', app.state());
    },
    async stop() { await app.pipe?.stop(); app.broadcast('state', app.state()); },
    // Start a new project: stop everything first so no in-flight record can write after the wipe.
    async reset() {
      const old = app.pipe; app.pipe = null;
      if (process.env.STREAMGRAPH_RESET !== 'broken') await old?.stop(); // DELIBERATELY WRONG when broken: sources keep running
      else app.pipe = old;
      app.demo?.stop?.(); app.demo = null;
      graph.clear(); // truncates tables and the SHACL report, so a --graph file stays open and works on Windows
      app.flow = { name: 'empty', baseDir: app.flow.baseDir, steps: [], links: [] };
      app.broadcast('state', app.state());
    },
    async startDemo() { if (!app.demo) app.demo = await (await import(pathToFileURL(join(ROOT, 'demo/simulate.js')).href)).setup(app.demoDir); return app.demo; },
  };
  if (demo) await app.startDemo();
  const auth = await createAuth({ dataDir, authMode });
  app.auth = auth;
  app.authMode = authMode;
  const studio = await createStudio({ app, dataDir, auth });
  auth.bindLocalUser(() => studio.engine.subject(studio.ownerId()) || { id: 'owner', name: 'Owner (you)', role: 'admin', clearance: 3 });
  silenceLangChainTracing();
  app.agentScheduler = createScheduler({
    file: app.agentScheduleFile,
    onFire: async (sched) => {
      const cfg = studio.llm.models();
      if (!agentsEnabled(cfg)) throw Object.assign(new Error('Agents are turned off.'), { status: 403 });
      const subject = studio.engine.subject(sched.subjectId);
      if (!subject) throw Object.assign(new Error('agent.run not allowed'), { status: 403 });
      const decision = await studio.engine.decide({ subject, action: 'agent.run', entity: 'Project', env: { via: 'api' } });
      if (!decision.allow) throw Object.assign(new Error('agent.run not allowed'), { status: 403 });
      return runScheduled({ app, studio, schedule: sched, subject });
    },
  });
  app.agentScheduler.start();
  app.alerts = createAlertService({
    dataDir,
    allowlist: alertWebhookAllow,
    production: alertProduction,
    getSnapshot: () => ({
      flowName: app.flow?.name || null,
      health: app.pipe?.health?.() || { status: 'unknown', checks: [], running: !!app.pipe?.running, stopReason: app.pipe?.stopReason || null },
      cells: app.alerts.currentCells(),
    }),
    onAlert: (alert) => { app.broadcast('alert', alert); app.broadcast('state', app.state()); },
  });
  if (kuzu) { // mirror timer: replays the graph change log into Kùzu (full snapshot after a wipe)
    app.kuzu = kuzu;
    const timer = setInterval(() => { kuzu.syncFrom(graph).catch(() => {}); }, 500); timer.unref?.();
    await kuzu.syncFrom(graph);
  }

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x'), p = url.pathname;
    const body = async () => { const b = await readBody(req); return b.length ? JSON.parse(b) : {}; };
    if (process.env.DEMO_PASSWORD) {
      const supplied = req.headers['x-demo-password'] || url.searchParams.get('pw');
      if (supplied !== process.env.DEMO_PASSWORD) { res.writeHead(401, { 'content-type': 'text/plain' }); return res.end('login required: set X-Demo-Password header or ?pw='); }
    }
    if (await app.auth.guard(req, res, url)) return;
    try {
      if (STATIC[p]) { res.writeHead(200, { 'content-type': MIME[extname(STATIC[p])] || 'text/html' }); return res.end(await readFile(join(ROOT, STATIC[p]))); }
      if (p === '/demo/api/loyalty') return app.demo ? json(res, 200, app.demo.loyalty()) : json(res, 404, { error: 'Demo is not running' });
      if (p.startsWith('/api/studio/')) return await studio.handle(req, res, url);
      if (p === '/api/osint-demo' && req.method === 'GET') {
        const { osintDemoStatus } = await import('../explore/demos/osint/load.js');
        return json(res, 200, osintDemoStatus(app, graph));
      }
      if (p === '/api/osint-demo' && req.method === 'POST') {
        const who = await studio.whoIs(req);
        if (!(await studio.isAdmin(who))) return json(res, 403, { error: 'Your access rules do not allow managing this project.' });
        const { loadOsintDemo, OSINT_EXPLORE_PATH } = await import('../explore/demos/osint/load.js');
        const loaded = await loadOsintDemo({ graph, app, ex: app.getExplore?.() || null, datasetRoles: studio.datasetRoles });
        return json(res, 200, { ok: true, explore: OSINT_EXPLORE_PATH, nodes: loaded.counts.nodes, links: loaded.counts.edges, review: loaded.review });
      }
      if (p.startsWith('/api/agents')) { await handleAgentApi({ app, studio, req, res, url, json, readBody }); return; }
      if (p.startsWith('/api/') && await studio.guardApp(req, res, url)) return; // access rules for the advanced API
      if (p === '/api/events' || p === '/api/alerts/events') {
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive' });
        const snap = p === '/api/alerts/events' ? app.alerts.summary() : app.state();
        res.write(`event: ${p === '/api/alerts/events' ? 'alerts' : 'state'}\ndata: ${JSON.stringify(snap)}\n\n`);
        clients.add(res); req.on('close', () => clients.delete(res)); return;
      }
      if (p === '/api/alerts' && req.method === 'GET') return json(res, 200, app.alerts.list());
      if (p === '/api/alerts/rules' && req.method === 'GET') return json(res, 200, { rules: app.alerts.listRules(), scheduler: app.alerts.status() });
      if (p === '/api/alerts/rules' && req.method === 'POST') return json(res, 200, { rule: await app.alerts.createRule(await body()) });
      if (p === '/api/alerts/evaluate' && req.method === 'POST') return json(res, 200, { alerts: await app.alerts.evaluate(await body()) });
      if (p === '/api/alerts/ingest' && req.method === 'POST') {
        app.alerts.ingest((await body()).cells);
        return json(res, 200, { stored: app.alerts.currentCells().length, alerts: await app.alerts.tick() });
      }
      if (p === '/api/alerts/scheduler' && req.method === 'POST') return json(res, 200, app.alerts.setEnabled((await body()).enabled === true));
      if (p === '/api/flow' && req.method === 'GET') { const { baseDir, ...flow } = app.flow; return json(res, 200, { flow, kinds: editorKinds(flow), agentKinds: AGENT_KINDS, etlKinds: KINDS }); }
      if (p === '/api/flow' && req.method === 'PUT') {
        const f = await body(); const errors = validateFlow(f);
        app.flow = { ...f, baseDir: app.flow.baseDir };
        if (url.searchParams.get('save') && flowPath) { const { baseDir, ...out } = app.flow; await writeFile(flowPath, JSON.stringify(out, null, 2)); }
        return json(res, 200, { errors });
      }
      if (p === '/api/validate') return json(res, 200, { errors: validateFlow(await body()) });
      if (p === '/api/copy') { const { name } = await body(); const { baseDir, ...out } = copyFlow(app.flow, name); const dest = join(dataDir, `${name.replace(/\W+/g, '-')}.json`); await writeFile(dest, JSON.stringify(out, null, 2)); return json(res, 200, { saved: dest }); }
      if (p === '/api/run') { const { mode = 'continuous' } = await body(); const errors = validateFlow(app.flow); if (errors.length) return json(res, 400, { errors }); await app.run(mode); return json(res, 200, app.state()); }
      if (p === '/api/stop') { await app.stop(); return json(res, 200, app.state()); }
      if (p === '/api/state') return json(res, 200, app.state());
      if (p === '/api/shacl' && req.method === 'GET') return json(res, 200, { ingest: graph.validation.snapshot(), syncout: latestBatchReport() });
      // Dataset lineage. The listener is the same server (127.0.0.1 by default). These routes do not open another socket.
      if (p === '/api/lineage/runs' && req.method === 'GET') return json(res, 200, { runs: listRuns(graph, { flowId: url.searchParams.get('flowId'), flowHash: url.searchParams.get('flowHash') }) });
      if (p === '/api/lineage/run' && req.method === 'GET') {
        const id = url.searchParams.get('id');
        if (!id) return json(res, 400, { error: 'id is required' });
        const found = producedByRun(graph, id);
        if (!found.run) return json(res, 404, { error: 'run not found' });
        return json(res, 200, found);
      }
      if (p === '/api/lineage/node' && req.method === 'GET') {
        const id = url.searchParams.get('id');
        if (!id) return json(res, 400, { error: 'id is required' });
        const found = lineageOfNode(graph, id);
        if (!found.node) return json(res, 404, { error: 'node not found' });
        return json(res, 200, found);
      }
      if (p === '/api/lineage/asof' && req.method === 'GET') {
        const id = url.searchParams.get('id');
        if (!id) return json(res, 400, { error: 'id is required' });
        const found = asOf(graph, { id, valid: url.searchParams.get('valid'), tx: url.searchParams.get('tx') });
        if (found.error) return json(res, 400, { error: found.error });
        if (!found.focus) return json(res, 404, { error: 'not found at that time' });
        return json(res, 200, found);
      }
      // Dataset versions ride the same loopback server. Reads are GET. Pin, restore, and prune are POST.
      if (p === '/api/lineage/versions' && req.method === 'GET') {
        return json(res, 200, { versions: listVersions(graph, { flowId: url.searchParams.get('flowId'), dataset: url.searchParams.get('dataset') }) });
      }
      if (p === '/api/lineage/version' && req.method === 'GET') {
        const id = url.searchParams.get('id') || url.searchParams.get('tag');
        if (!id) return json(res, 400, { error: 'id is required' });
        const version = resolveVersion(graph, id, url.searchParams.get('flowId'));
        if (!version) return json(res, 404, { error: 'version not found' });
        return json(res, 200, showVersion(graph, version.versionId));
      }
      if (p === '/api/lineage/diff' && req.method === 'GET') {
        const left = url.searchParams.get('left'), right = url.searchParams.get('right');
        if (!left || !right) return json(res, 400, { error: 'left and right are required' });
        const a = resolveVersion(graph, left, url.searchParams.get('flowId'));
        const b = resolveVersion(graph, right, url.searchParams.get('flowId'));
        if (!a || !b) return json(res, 404, { error: 'version not found' });
        return json(res, 200, diffVersions(graph, a.versionId, b.versionId));
      }
      if (p === '/api/lineage/pin' && req.method === 'POST') {
        const posted = await body();
        const ref = posted.id || posted.tag;
        if (!ref) return json(res, 400, { error: 'id is required' });
        return json(res, 200, pinVersion(graph, ref, { tag: posted.tag, flowId: posted.flowId || null }));
      }
      if (p === '/api/lineage/restore' && req.method === 'POST') {
        const posted = await body();
        if (!posted.id) return json(res, 400, { error: 'id is required' });
        const result = await restoreVersion(graph, posted.id, { dryRun: posted.dryRun === true, sync: studio.syncout, flowId: posted.flowId || null });
        return json(res, 200, result);
      }
      if (p === '/api/lineage/prune' && req.method === 'POST') {
        const posted = await body();
        const enabled = posted.enabled === true;
        const policy = {
          enabled,
          keep: enabled && Number.isInteger(posted.keep) ? posted.keep : null,
          maxAgeDays: enabled && typeof posted.maxAgeDays === 'number' ? posted.maxAgeDays : null,
        };
        return json(res, 200, pruneDatasetVersions(graph, policy));
      }
      // Typed objects and actions. Same loopback server. Objects are a view of this graph, not a second store.
      if ((p === '/api/objects/types' || p === '/api/actions/types') && req.method === 'GET') {
        const id = url.searchParams.get('tbox') || graph.validation?.tbox;
        if (!id) return json(res, 400, { error: 'no TBox' });
        const schema = loadTboxSchema(id);
        const model = objectModel(id, schema);
        if (p === '/api/actions/types') return json(res, 200, { actions: actionCatalog(model, { schema }) });
        return json(res, 200, model);
      }
      if (p === '/api/objects' && req.method === 'GET') {
        const id = url.searchParams.get('tbox') || graph.validation?.tbox;
        const type = url.searchParams.get('type');
        if (!id || !type) return json(res, 400, { error: 'tbox and type are required' });
        const found = listObjects(graph, objectModel(id), type);
        if (found.error) return json(res, 404, found);
        return json(res, 200, found);
      }
      if (p === '/api/objects/object' && req.method === 'GET') {
        const id = url.searchParams.get('tbox') || graph.validation?.tbox;
        const type = url.searchParams.get('type');
        const objectId = url.searchParams.get('id');
        if (!id || !type || !objectId) return json(res, 400, { error: 'tbox, type, and id are required' });
        const found = readObject(graph, objectModel(id), type, objectId);
        if (found.error) return json(res, 404, found);
        return json(res, 200, found);
      }
      if (p === '/api/actions/apply' && req.method === 'POST') {
        const posted = await body();
        const result = await applyAction(graph, posted, {
          tboxId: posted.tbox || graph.validation?.tbox,
          sync: studio.syncout,
          engine: studio.engine,
          declarations: posted.declarations,
          expectations: posted.expectations,
        });
        return json(res, 200, result);
      }
      if (p === '/api/actions/audit' && req.method === 'GET') {
        return json(res, 200, { audit: listAudit(graph, { actor: url.searchParams.get('actor'), action: url.searchParams.get('action'), result: url.searchParams.get('result') }) });
      }
      // Reviewed links. Same loopback server. Proposals are not edges until accept.
      if (p === '/api/review/queue' && req.method === 'GET') {
        const who = await studio.whoIs(req);
        if (!studio.datasetRoles.allows(who.subject, 'workspace', 'editor', who.subject?.datasetRoles) && !studio.datasetRoles.allows(who.subject, '*', 'editor', who.subject?.datasetRoles)) {
          return json(res, 403, { error: 'You have no editor role on this dataset.' });
        }
        return json(res, 200, { proposals: listQueue(graph, { status: url.searchParams.get('status') }) });
      }
      if (p === '/api/review/propose' && req.method === 'POST') {
        const posted = await body();
        const result = await proposeSplink(graph, { ...posted, tboxId: posted.tbox || graph.validation?.tbox, engine: studio.engine, sync: studio.syncout });
        return json(res, 200, result);
      }
      if ((p === '/api/review/accept' || p === '/api/review/reject' || p === '/api/review/defer') && req.method === 'POST') {
        const posted = await body();
        const decision = p === '/api/review/accept' ? 'accept' : p === '/api/review/reject' ? 'reject' : 'defer';
        const result = await decide(graph, { ...posted, decision, tboxId: posted.tbox || graph.validation?.tbox, engine: studio.engine, sync: studio.syncout });
        return json(res, 200, result);
      }
      if (p.startsWith('/api/record-match')) {
        const posted = req.method === 'POST' ? await body() : {};
        const out = await handleRecordMatch(app, graph, req, url, posted);
        return json(res, out.status, out.body);
      }
      if (p.startsWith('/api/drafts')) {
        const posted = req.method === 'POST' ? await body() : {};
        const who = studio.whoIs ? await studio.whoIs(req) : { subject: { id: 'owner', role: 'admin' } };
        const out = await handleDraftApi(graph, req, url, posted, { ...who, engine: studio.engine, datasetRoles: studio.datasetRoles });
        return json(res, out.status, out.body);
      }
      const rulePath = /^\/api\/alerts\/rules\/([^/]+)$/.exec(p);
      if (rulePath && (req.method === 'POST' || req.method === 'DELETE')) {
        const id = decodeURIComponent(rulePath[1]);
        if (req.method === 'DELETE') {
          if (!app.alerts.deleteRule(id)) return json(res, 404, { error: 'rule not found' });
          return json(res, 200, { deleted: id });
        }
        const rule = await app.alerts.updateRule(id, await body());
        if (!rule) return json(res, 404, { error: 'rule not found' });
        return json(res, 200, { rule });
      }
      const ackPath = /^\/api\/alerts\/([^/]+)\/ack$/.exec(p);
      if (ackPath && req.method === 'POST') {
        const alert = app.alerts.acknowledge(decodeURIComponent(ackPath[1]));
        if (!alert) return json(res, 404, { error: 'alert not found' });
        app.broadcast('state', app.state());
        return json(res, 200, { alert });
      }
      if (p === '/api/graph') {
        const view = overlayStore(graph, url.searchParams.get('draft'), { view: url.searchParams.get('view') || 'draft' });
        return json(res, 200, { nodes: view.nodes(), edges: view.edges(), version: graph.version, draft: url.searchParams.get('draft') || null });
      }
      if (p === '/api/query') {
        const b = await body();
        const draftId = b.draft || url.searchParams.get('draft');
        const view = b.view || url.searchParams.get('view') || 'draft';
        const store = overlayStore(graph, draftId, { view });
        if (isCypherRequest(b)) {
          try { return json(res, 200, await runQueryBody(store, b, { markings: graph.markings })); }
          catch (e) { return json(res, e.status || 400, { error: e.message, code: e.code || 'query', line: e.line, column: e.column, offset: e.offset }); }
        }
        const { pattern, limit, where } = b;
        return json(res, 200, { rows: store.query(pattern, limit, where), draft: draftId || null });
      }
      if (p === '/api/export.cypher') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end(graph.exportCypher()); }
      if (p === '/api/kuzu' && req.method === 'GET') {
        if (!kuzu) return json(res, 501, { enabled: false, error: 'Kuzu is not enabled. Start with --kuzu <file> (or KUZU_DB env).' });
        const si = kuzu.schemaInfo();
        return json(res, 200, { enabled: true, file: kuzu.file, seq: kuzu.seq, epoch: kuzu.epoch, lastError: kuzu.lastError, lastSyncAt: kuzu.lastSyncAt, ...si });
      }
      if (p === '/api/cypher' && req.method === 'POST') {
        if (!kuzu) return json(res, 501, { error: 'Kuzu is not enabled. Start with --kuzu <file> (or KUZU_DB env).' });
        const { cypher, limit = 100 } = await body();
        if (!cypher || typeof cypher !== 'string') return json(res, 400, { error: 'Send { cypher: "MATCH ... RETURN ..." }.' });
        const t0 = Date.now();
        try { const rows = await kuzu.query(cypher, limit); return json(res, 200, { rows, rowCount: rows.length, ms: Date.now() - t0 }); }
        catch (e) { return json(res, 400, { error: e.message }); }
      }
      if (p === '/api/ask' && req.method === 'POST') {
        if (!kuzu) return json(res, 501, { error: 'Kuzu is not enabled. Start with --kuzu <file> (or KUZU_DB env).' });
        const llm = app.llmContext?.();
        const model = llm?.model ?? await llm?.harness?.getChatModel(null, {}).catch(() => null); // explicit model (tests) or the registry default
        if (!model) return json(res, 503, { error: 'No model configured. Add one in the studio (Models) or set an LLM key.' });
        const { question } = await body();
        if (!question || typeof question !== 'string') return json(res, 400, { error: 'Send { question: "..." }.' });
        const si = kuzu.schemaInfo();
        const schemaText = [
          'Node tables (label: properties):',
          ...si.nodeTables.map(t => `- ${t.label}(${t.props.join(', ')})`),
          'Relationship tables (name: FROM -> TO):',
          ...si.relTables.map(r => `- ${r.name}: ${r.from} -> ${r.to}`),
          'Notes: primary key is _sg_id; every node also has key (the business key) and _sg_run. Relationship tables carry a props JSON column plus typed columns.',
        ].join('\n');
        const prompt = `You are a Cypher expert for the Kuzu graph database. Write ONE read-only Cypher query (MATCH ... RETURN ...) that answers the question. Rules: no writes (no CREATE/MERGE/SET/DELETE/DROP/ALTER/CALL); quote table names that are reserved words in backticks; use \`key\` for business identifiers; return human-readable columns with AS aliases; add a LIMIT if the question implies a list.\n\nSchema:\n${schemaText}\n\nQuestion: ${question}\n\nReply with only the Cypher query, optionally in a \`\`\`cypher fence.`;
        const t0 = Date.now();
        const r = await model.invoke([new HumanMessage(prompt)]);
        const cypher = extractCypher(typeof r.content === 'string' ? r.content : r.content?.map?.(c => c.text || '').join('') || '');
        try {
          const rows = await kuzu.query(cypher, 100);
          return json(res, 200, { question, cypher, rows, rowCount: rows.length, ms: Date.now() - t0 });
        } catch (e) { return json(res, 422, { question, cypher, error: `Model query failed: ${e.message}` }); }
      }
      json(res, 404, { error: 'not found' });
    } catch (e) { if (!res.headersSent) json(res, 400, { error: e.message }); }
  });
  await new Promise((r, j) => { server.once('error', j); server.listen(port, host, r); }); // localhost only unless HOST is set; OIDC is required unless local Owner is opted in
  app.port = server.address().port;
  log?.(`StreamGraph on http://${host.includes(':') ? `[${host}]` : host}:${app.port}${app.demo ? '  (demo simulator on)' : ''}`);
  if (runAtBoot) await app.run('continuous');
  return { server, app, studio, close: async () => { app.alerts?.stop(); app.agentScheduler?.stop(); try { const { closeAgentTools } = await import('./agents/tool-registry.js'); await closeAgentTools(app); } catch {} app.agentLocalVectors?.store?.close?.(); app.agentStore?.close?.(); await studio.syncout.stop(); await app.pipe?.stop(); for (const c of clients) c.end(); server.close(); await kuzu?.close().catch(() => {}); } };
}
