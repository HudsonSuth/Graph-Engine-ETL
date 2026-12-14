// Actions write a pipeline run through the change log. Rejections are audited and do not write.
// STREAMGRAPH_ACTIONS=wrong writes a sink directly and drops the audit row on rejection.
// test/wrong-actions.test.js requires this file to fail in that mode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../src/graph.js';
import { actionCatalog, applyAction, listAudit } from '../src/actions.js';
import { objectModel, readObject } from '../src/objects.js';
import { attachShacl } from '../src/shacl/gate.js';
import { loadTboxSchema } from '../src/shacl/tbox.js';
import { listVersions } from '../src/versions.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { startServer } from '../src/app.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-actions-'));

async function shop(mode = 'strict') {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode, log: () => {} });
  return graph;
}

const createAda = { action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } };

test('action types publish a parameter schema and preconditions', () => {
  const schema = loadTboxSchema('shop');
  const model = objectModel('shop', schema);
  const actions = actionCatalog(model, { schema });
  for (const name of ['create', 'set', 'addLink', 'removeLink']) {
    const action = actions.find(a => a.name === name);
    assert.ok(action, name);
    assert.ok(action.parameters.some(p => p.required));
    assert.ok(action.preconditions.length);
  }
  const declared = actionCatalog(model, {
    schema, declarations: [{
      name: 'promote', object: 'Customer', summary: 'Raise a silver tier',
      parameters: { id: { type: 'string' }, tier: { type: 'string' } },
      preconditions: [{ op: 'exists' }, { op: 'property', name: 'tier', equals: 'silver' }],
      effects: [{ op: 'set', properties: { tier: '$tier' } }],
    }],
  });
  assert.equal(declared.find(a => a.name === 'promote').parameters.find(p => p.name === 'tier').required, true);
});

test('action writes through the change log and not straight to a sink', async () => {
  const graph = await shop('strict');
  try {
    const created = await applyAction(graph, createAda, { tboxId: 'shop' });
    assert.equal(created.result, 'applied');
    const seq = graph.maxSeq();
    const direct = [];
    const via = [];
    const sync = {
      sinks: [{ id: 'mem', enabled: true, kind: 'memory', settings: {} }],
      adapter() { return { apply: async (batch) => { direct.push(batch); } }; },
      async cycle() { via.push(graph.changesAfter(seq)); },
    };
    const result = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } },
    }, { tboxId: 'shop', sync });
    assert.equal(result.result, 'applied');
    assert.equal(result.runId, graph.getNode('Customer:ada').props.source_run);
    assert.equal(direct.length, 0);
    assert.equal(via.length, 1);
    assert.ok(via[0].some(c => c.kind === 'node' && c.op === 'upsert' && c.id === 'Customer:ada'));
    assert.equal(graph.getNode('Customer:ada').props.tier, 'gold');
    assert.ok(graph.versions('Customer:ada').some(v => v.props.tier == null || v.props.name === 'Ada'));
    const run = graph.getRun(result.runId);
    assert.equal(run.status, 'succeeded');
    assert.equal(run.inputs[0].fingerprintKind, 'parameters');
    assert.ok(result.versionId);
    const again = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } },
    }, { tboxId: 'shop' });
    assert.equal(again.versionId, result.versionId);
    const moved = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'silver' } },
    }, { tboxId: 'shop' });
    assert.notEqual(moved.versionId, result.versionId);
    assert.equal(listVersions(graph, { flowId: run.flowId }).length, 2);
  } finally { graph.close(); }
});

test('a changed property keeps the previous valid-time version', async () => {
  const graph = await shop('strict');
  try {
    await applyAction(graph, createAda, { tboxId: 'shop' });
    await applyAction(graph, { action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'silver' } } }, { tboxId: 'shop' });
    await applyAction(graph, { action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } } }, { tboxId: 'shop' });
    const view = readObject(graph, objectModel('shop'), 'Customer', 'ada');
    assert.equal(view.object.properties.tier, 'gold');
    assert.ok(view.object.history.some(h => h.current === false && h.properties.tier === 'silver'));
    assert.equal(view.object.provenance.source_runs.length >= 2, true);
  } finally { graph.close(); }
});

test('create, link, and remove go through the same run path', async () => {
  const graph = await shop('strict');
  try {
    await applyAction(graph, createAda, { tboxId: 'shop' });
    await applyAction(graph, { action: 'create', actor: 'owner', parameters: { type: 'Order', key: 'o1', properties: { total: 9 } } }, { tboxId: 'shop' });
    const linked = await applyAction(graph, {
      action: 'addLink', actor: 'owner',
      parameters: { type: 'PLACED', from: { type: 'Customer', id: 'ada' }, to: { type: 'Order', id: 'o1' } },
    }, { tboxId: 'shop' });
    assert.equal(linked.result, 'applied');
    let view = readObject(graph, objectModel('shop'), 'Customer', 'ada');
    assert.equal(view.object.links[0].type, 'PLACED');
    const removed = await applyAction(graph, {
      action: 'removeLink', actor: 'owner',
      parameters: { type: 'PLACED', from: { type: 'Customer', id: 'ada' }, to: { type: 'Order', id: 'o1' } },
    }, { tboxId: 'shop' });
    assert.equal(removed.result, 'applied');
    assert.ok(graph.changesAfter(0).some(c => c.kind === 'edge' && c.op === 'delete'));
    view = readObject(graph, objectModel('shop'), 'Customer', 'ada');
    assert.equal(view.object.links.length, 0);
    const gone = await applyAction(graph, {
      action: 'removeLink', actor: 'owner',
      parameters: { type: 'PLACED', from: { type: 'Customer', id: 'ada' }, to: { type: 'Order', id: 'o1' } },
    }, { tboxId: 'shop' });
    assert.equal(gone.result, 'rejected-precondition');
  } finally { graph.close(); }
});

test('dry-run reports the change and writes nothing', async () => {
  const graph = await shop('strict');
  try {
    await applyAction(graph, createAda, { tboxId: 'shop' });
    const seq = graph.maxSeq();
    const runs = graph.listRuns().length;
    const result = await applyAction(graph, {
      action: 'set', actor: 'owner', dryRun: true,
      parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } },
    }, { tboxId: 'shop' });
    assert.equal(result.result, 'would-apply');
    assert.equal(result.dryRun, true);
    assert.equal(result.runId, null);
    assert.equal(result.changes[0].after.tier, 'gold');
    assert.equal(graph.maxSeq(), seq);
    assert.equal(graph.listRuns().length, runs);
    assert.equal(listAudit(graph).length, 1);
    assert.equal(graph.getNode('Customer:ada').props.tier, undefined);
  } finally { graph.close(); }
});

test('a rejected action keeps an audit record', async () => {
  const graph = await shop('strict');
  try {
    await applyAction(graph, createAda, { tboxId: 'shop' });
    const seq = graph.maxSeq();
    const missing = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'missing', properties: { tier: 'gold' } },
    }, { tboxId: 'shop' });
    assert.equal(missing.result, 'rejected-precondition');
    assert.equal(missing.runId, null);
    const bad = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { points: 1.5 } },
    }, { tboxId: 'shop' });
    assert.equal(bad.result, 'rejected-validation');
    assert.equal(graph.getNode('Customer:ada').props.points, undefined);
    assert.equal(graph.maxSeq(), seq);
    const rows = listAudit(graph);
    assert.ok(rows.some(r => r.result === 'rejected-precondition' && r.action === 'set' && r.actor === 'owner'));
    assert.ok(rows.some(r => r.result === 'rejected-validation' && r.allow === true && r.runId == null));
    assert.equal(rows.filter(r => r.action === 'set').length, 2);
  } finally { graph.close(); }
});

test('SHACL strict writes nothing and warn records the miss', async () => {
  const strict = await shop('strict');
  try {
    await applyAction(strict, { action: 'create', actor: 'owner', parameters: { type: 'Order', key: 'o1', properties: { total: 4 } } }, { tboxId: 'shop' });
    await applyAction(strict, { action: 'create', actor: 'owner', parameters: { type: 'Product', key: 'p1', properties: { name: 'Nail' } } }, { tboxId: 'shop' });
    const seq = strict.maxSeq();
    const bad = await applyAction(strict, {
      action: 'addLink', actor: 'owner',
      parameters: { type: 'CONTAINS', from: { type: 'Order', id: 'o1' }, to: { type: 'Product', id: 'p1' } },
    }, { tboxId: 'shop' });
    assert.equal(bad.result, 'rejected-validation');
    assert.equal(strict.getEdge('Order:o1-[CONTAINS]->Product:p1') ?? null, null);
    assert.equal(strict.maxSeq(), seq);
    const illegal = await applyAction(strict, {
      action: 'addLink', actor: 'owner',
      parameters: { type: 'PLACED', from: { type: 'Product', id: 'p1' }, to: { type: 'Order', id: 'o1' } },
    }, { tboxId: 'shop' });
    assert.equal(illegal.result, 'rejected-validation');
    assert.equal(strict.maxSeq(), seq);
  } finally { strict.close(); }

  const warn = await shop('warn');
  try {
    await applyAction(warn, createAda, { tboxId: 'shop' });
    const result = await applyAction(warn, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { points: 1.5 } },
    }, { tboxId: 'shop' });
    assert.equal(result.result, 'applied');
    assert.ok(result.violations.length > 0);
    assert.equal(warn.getNode('Customer:ada').props.points, 1.5);
    assert.ok(warn.validation.violations.length > 0);
  } finally { warn.close(); }

  const off = await shop('off');
  try {
    await applyAction(off, createAda, { tboxId: 'shop' });
    const before = off.validation.violations.length;
    const result = await applyAction(off, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { points: 1.5 } },
    }, { tboxId: 'shop' });
    assert.equal(result.result, 'applied');
    assert.equal(result.violations.length, 0);
    assert.equal(off.validation.violations.length, before);
  } finally { off.close(); }
});

test('a declared precondition rejects without writing', async () => {
  const graph = await shop('strict');
  try {
    await applyAction(graph, createAda, { tboxId: 'shop' });
    await applyAction(graph, { action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } } }, { tboxId: 'shop' });
    const declarations = [{
      name: 'promote', object: 'Customer',
      parameters: { id: { type: 'string' }, tier: { type: 'string' } },
      preconditions: [{ op: 'exists' }, { op: 'property', name: 'tier', equals: 'silver' }],
      effects: [{ op: 'set', properties: { tier: '$tier' } }],
    }];
    const seq = graph.maxSeq();
    const rejected = await applyAction(graph, {
      action: 'promote', actor: 'owner', parameters: { id: 'ada', tier: 'gold' },
    }, { tboxId: 'shop', declarations });
    assert.equal(rejected.result, 'rejected-precondition');
    assert.equal(graph.maxSeq(), seq);
    assert.equal(graph.getNode('Customer:ada').props.tier, 'gold');
    await applyAction(graph, { action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'silver' } } }, { tboxId: 'shop' });
    const applied = await applyAction(graph, {
      action: 'promote', actor: 'owner', parameters: { id: 'ada', tier: 'gold' },
    }, { tboxId: 'shop', declarations });
    assert.equal(applied.result, 'applied');
    assert.equal(graph.getNode('Customer:ada').props.tier, 'gold');
    const rows = listAudit(graph).filter(r => r.action === 'promote');
    assert.equal(rows.length, 2);
    assert.equal(rows[0].result, 'rejected-precondition');
    assert.equal(rows[1].result, 'applied');
    assert.notEqual(JSON.stringify(rows[0]), JSON.stringify(rows[1]));
  } finally { graph.close(); }
});

test('an allowed subject is named in the audit and a denied subject does not write', async () => {
  const graph = await shop('strict');
  const policy = new PolicyStore();
  const engine = new AbacEngine(policy);
  try {
    await applyAction(graph, createAda, { tboxId: 'shop', engine });
    const allows = () => engine.audit.filter(a => a.allow).map(a => `${a.user}|${a.action}|${a.entity}`);
    const before = allows();
    const denied = await applyAction(graph, {
      action: 'set', actor: 'analyst', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } },
    }, { tboxId: 'shop', engine });
    assert.equal(denied.result, 'denied');
    assert.equal(denied.allow, false);
    assert.equal(graph.getNode('Customer:ada').props.tier, undefined);
    assert.deepEqual(allows().filter(a => a.startsWith('analyst|')), []);
    const row = listAudit(graph).find(r => r.actor === 'analyst');
    assert.equal(row.allow, false);
    assert.equal(row.result, 'denied');
    const allowed = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } },
    }, { tboxId: 'shop', engine });
    assert.equal(allowed.result, 'applied');
    assert.equal(allowed.allow, true);
    assert.equal(graph.getNode('Customer:ada').props.tier, 'gold');
    const owner = listAudit(graph).find(r => r.result === 'applied' && r.action === 'set');
    assert.equal(owner.actor, 'owner');
    assert.ok(allows().length >= before.length);
  } finally {
    graph.close();
    policy.g.close();
  }
});

test('a block gate writes nothing and mints no dataset version', async () => {
  const graph = await shop('strict');
  try {
    const expectations = [{ id: 'cap', severity: 'block', entity: 'Customer', count: { max: 0 } }];
    const seq = graph.maxSeq();
    const result = await applyAction(graph, createAda, { tboxId: 'shop', expectations });
    assert.equal(result.result, 'blocked');
    assert.equal(graph.maxSeq(), seq);
    assert.equal(graph.getNode('Customer:ada') ?? null, null);
    assert.equal(graph.getRun(result.runId).status, 'blocked');
    assert.equal(listVersions(graph).length, 0);
    const row = listAudit(graph).find(r => r.result === 'blocked');
    assert.ok(row);
    assert.equal(row.runId, result.runId);
  } finally { graph.close(); }
});

test('an unknown property is a precondition failure', async () => {
  const graph = await shop('off');
  try {
    await applyAction(graph, createAda, { tboxId: 'shop' });
    const result = await applyAction(graph, {
      action: 'set', actor: 'owner', parameters: { type: 'Customer', id: 'ada', properties: { notAField: 'x' } },
    }, { tboxId: 'shop' });
    assert.equal(result.result, 'rejected-precondition');
    assert.equal(graph.getNode('Customer:ada').props.notAField, undefined);
  } finally { graph.close(); }
});

test('actions CLI applies, dry-runs, and reads the audit', async () => {
  const file = join(dir, 'actions.db');
  const graph = new GraphStore(file);
  graph.close();
  const cli = fileURLToPath(new URL('../src/actions-cli.js', import.meta.url));
  const body = JSON.stringify({ action: 'create', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } });
  const dry = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', '--mode', 'strict', 'apply', '--actor', 'owner', '--dry-run', '--json', body], { encoding: 'utf8' });
  assert.equal(dry.status, 0, dry.stderr);
  assert.equal(JSON.parse(dry.stdout).result, 'would-apply');
  const check = new GraphStore(file);
  assert.equal(check.getNode('Customer:ada') ?? null, null);
  check.close();
  const applied = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', '--mode', 'strict', 'apply', '--actor', 'owner', '--json', body], { encoding: 'utf8' });
  assert.equal(applied.status, 0, applied.stderr);
  assert.equal(JSON.parse(applied.stdout).result, 'applied');
  const audit = spawnSync(process.execPath, [cli, '--graph', file, 'audit', '--actor', 'owner'], { encoding: 'utf8' });
  assert.equal(audit.status, 0, audit.stderr);
  assert.ok(JSON.parse(audit.stdout).audit.some(r => r.result === 'applied' && r.actor === 'owner'));
});

test('action routes stay on the loopback server', async () => {
  const dataDir = join(dir, 'http');
  const S = await startServer({ port: 0, host: '127.0.0.1', dataDir, log: () => {}, tbox: 'shop', syncIntervalMs: 100000 });
  try {
    assert.equal(S.server.address().address, '127.0.0.1');
    const base = `http://127.0.0.1:${S.app.port}`;
    const types = await fetch(`${base}/api/actions/types`).then(r => r.json());
    assert.ok(types.actions.some(a => a.name === 'set'));
    const dry = await fetch(`${base}/api/actions/apply`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'create', actor: 'owner', dryRun: true, parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } }),
    }).then(r => r.json());
    assert.equal(dry.result, 'would-apply');
    assert.equal(dry.runId, null);
    const created = await fetch(`${base}/api/actions/apply`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } }),
    }).then(r => r.json());
    assert.equal(created.result, 'applied');
    assert.ok(created.runId);
    const denied = await fetch(`${base}/api/actions/apply`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'set', actor: 'analyst', parameters: { type: 'Customer', id: 'ada', properties: { tier: 'gold' } } }),
    }).then(r => r.json());
    assert.equal(denied.result, 'denied');
    assert.equal(denied.allow, false);
    const view = await fetch(`${base}/api/objects/object?type=Customer&id=ada`).then(r => r.json());
    assert.equal(view.object.properties.tier, null);
    const audit = await fetch(`${base}/api/actions/audit?actor=analyst`).then(r => r.json());
    assert.equal(audit.audit.length, 1);
    assert.equal(audit.audit[0].allow, false);
    assert.equal(audit.audit[0].result, 'denied');
  } finally {
    await S.close();
  }
});
