// Typed objects are a view of the TBox over the SQLite graph.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../src/graph.js';
import { listObjects, objectModel, readObject } from '../src/objects.js';
import { loadTboxSchema } from '../src/shacl/tbox.js';
import { startServer } from '../src/app.js';
import { applyAction } from '../src/actions.js';
import { attachShacl } from '../src/shacl/gate.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-objects-'));

test('shop, maritime, and sanctions object types round-trip the TBox', () => {
  for (const id of ['shop', 'maritime', 'sanctions']) {
    const schema = loadTboxSchema(id);
    const model = objectModel(id, schema);
    assert.equal(model.id, id);
    assert.equal(model.version, schema.version);
    assert.deepEqual(model.types.map(t => t.name), Object.keys(schema.$defs).sort());
    for (const type of model.types) {
      const def = schema.$defs[type.name];
      assert.deepEqual(type.properties.map(p => p.name), Object.keys(def.properties || {}));
      for (const prop of type.properties) {
        const required = (def.required || []).includes(prop.name);
        const spec = def.properties[prop.name];
        assert.equal(prop.required, required, `${id} ${type.name}.${prop.name}`);
        assert.equal(prop.type, spec.type);
        if (spec.type === 'array') {
          const minItems = Number.isInteger(spec.minItems) ? spec.minItems : 0;
          assert.equal(prop.cardinality.min, required ? Math.max(1, minItems) : minItems);
          assert.equal(prop.cardinality.max, Number.isInteger(spec.maxItems) ? spec.maxItems : null);
          assert.equal(prop.itemType, spec.items?.type || null);
        } else {
          assert.deepEqual(prop.cardinality, { min: required ? 1 : 0, max: 1 });
        }
      }
    }
    const edgeTypes = [...new Set((schema['x-edges'] || []).map(e => e.type))].sort();
    assert.deepEqual(model.links.map(l => l.type).sort(), edgeTypes);
    for (const link of model.links) assert.deepEqual(link.cardinality, { min: 0, max: null });
  }
});

test('cardinality marks required scalars, optional scalars, and arrays', () => {
  const shop = objectModel('shop');
  const customer = shop.types.find(t => t.name === 'Customer');
  assert.deepEqual(customer.properties.find(p => p.name === 'name').cardinality, { min: 1, max: 1 });
  assert.equal(customer.properties.find(p => p.name === 'email').required, false);
  assert.deepEqual(customer.properties.find(p => p.name === 'email').cardinality, { min: 0, max: 1 });
  const contains = shop.links.find(l => l.type === 'CONTAINS');
  assert.equal(contains.properties.find(p => p.name === 'qty').required, true);
  assert.deepEqual(customer.outgoing.find(l => l.type === 'PLACED').to, ['Order']);
  const sanctions = objectModel('sanctions');
  const aliases = sanctions.types.find(t => t.name === 'Organization').properties.find(p => p.name === 'aliases');
  assert.equal(aliases.type, 'array');
  assert.equal(aliases.itemType, 'string');
  assert.deepEqual(aliases.cardinality, { min: 0, max: null });
  const reported = objectModel('maritime').links.find(l => l.type === 'REPORTED_BY');
  assert.deepEqual(reported.from, ['Position']);
  assert.deepEqual(reported.to, ['Vessel']);
});

test('an object read returns typed properties, links, provenance, and valid-time history', async () => {
  const graph = new GraphStore();
  const model = objectModel('shop');
  const id = 'Customer:ada';
  graph.upsertNode(id, 'Customer', 'ada', { name: 'Ada', tier: 'silver', source_run: 'run-1', source_runs: ['run-1'], ingested_at: '2024-01-01T00:00:00.000Z' }, { txAt: '2024-01-01T00:00:00.000Z', runId: 'run-1' });
  graph.upsertNode(id, 'Customer', 'ada', { tier: 'gold', source_run: 'run-2', source_runs: ['run-1', 'run-2'] }, { txAt: '2024-06-01T00:00:00.000Z', runId: 'run-2' });
  graph.upsertNode('Order:o1', 'Order', 'o1', { total: 12 });
  graph.upsertEdge('PLACED', id, 'Order:o1', {});
  const found = readObject(graph, model, 'Customer', 'ada');
  assert.equal(found.object.properties.name, 'Ada');
  assert.equal(found.object.properties.tier, 'gold');
  assert.equal(found.object.properties.email, null);
  assert.equal(found.object.provenance.source_run, 'run-2');
  assert.deepEqual(found.object.provenance.source_runs, ['run-1', 'run-2']);
  assert.equal(found.object.history.length, 2);
  assert.equal(found.object.history[0].current, false);
  assert.equal(found.object.history[0].properties.tier, 'silver');
  assert.equal(found.object.history[1].current, true);
  assert.equal(found.object.history[1].properties.tier, 'gold');
  assert.equal(found.object.links.length, 1);
  assert.equal(found.object.links[0].type, 'PLACED');
  assert.equal(found.object.links[0].direction, 'out');
  assert.equal(found.object.links[0].object.id, 'Order:o1');
  assert.equal(found.object.links[0].object.properties.total, 12);
  const order = readObject(graph, model, 'Order', 'o1');
  assert.equal(order.object.links[0].direction, 'in');
  graph.close();
});

test('an unknown type and an illegal edge fail closed', () => {
  const graph = new GraphStore();
  const model = objectModel('shop');
  graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada' });
  graph.upsertNode('Nope:x', 'Nope', 'x', { name: 'X' });
  graph.upsertEdge('NOT_A_LINK', 'Customer:ada', 'Nope:x', {});
  assert.equal(readObject(graph, model, 'Nope', 'x').code, 'unknown-type');
  assert.equal(listObjects(graph, model, 'Nope').code, 'unknown-type');
  assert.equal(readObject(graph, model, 'Customer', 'missing').code, 'not-found');
  const found = readObject(graph, model, 'Customer', 'ada');
  assert.equal(found.object.links.length, 0);
  assert.deepEqual(listObjects(graph, model, 'Customer').objects.map(o => o.id), ['Customer:ada']);
  graph.close();
});

test('objects CLI reads a graph file and does not listen', async () => {
  const file = join(dir, 'objects.db');
  const graph = new GraphStore(file);
  await attachShacl(graph, { tbox: 'shop', mode: 'strict', log: () => {} });
  await applyAction(graph, { action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } }, { tboxId: 'shop' });
  graph.close();
  const cli = fileURLToPath(new URL('../src/objects-cli.js', import.meta.url));
  const types = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', 'types'], { encoding: 'utf8' });
  assert.equal(types.status, 0, types.stderr);
  const model = JSON.parse(types.stdout);
  assert.ok(model.types.some(t => t.name === 'Customer'));
  const one = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', 'object', 'Customer', 'ada'], { encoding: 'utf8' });
  assert.equal(one.status, 0, one.stderr);
  assert.equal(JSON.parse(one.stdout).object.properties.name, 'Ada');
  const missing = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', 'object', 'Customer', 'nope'], { encoding: 'utf8' });
  assert.equal(missing.status, 1);
  const unknown = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', 'object', 'Nope', 'x'], { encoding: 'utf8' });
  assert.equal(unknown.status, 1);
});

test('object routes stay on the loopback server', async () => {
  const dataDir = join(dir, 'http');
  const S = await startServer({ port: 0, host: '127.0.0.1', dataDir, log: () => {}, tbox: 'shop', syncIntervalMs: 100000 });
  try {
    assert.equal(S.server.address().address, '127.0.0.1');
    const base = `http://127.0.0.1:${S.app.port}`;
    const types = await fetch(`${base}/api/objects/types`).then(r => r.json());
    assert.ok(types.types.some(t => t.name === 'Product'));
    const created = await fetch(`${base}/api/actions/apply`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } }),
    }).then(r => r.json());
    assert.equal(created.result, 'applied');
    const view = await fetch(`${base}/api/objects/object?type=Customer&id=ada`).then(r => r.json());
    assert.equal(view.object.properties.name, 'Ada');
    assert.equal(view.object.provenance.source_run, created.runId);
    const listed = await fetch(`${base}/api/objects?type=Customer`).then(r => r.json());
    assert.deepEqual(listed.objects.map(o => o.key), ['ada']);
    const unknown = await fetch(`${base}/api/objects/object?type=Nope&id=x`);
    assert.equal(unknown.status, 404);
  } finally {
    await S.close();
  }
});
