// SHACL at ingest. Modes are off, warn (the default) and strict. enforce is the same mode as strict.
// STREAMGRAPH_SHACL=broken accepts every node; test/wrong-shacl.test.js requires this file to fail then.
// STREAMGRAPH_SHACL=open ignores unknown labels and relationship ranges; test/wrong-shacl-open.test.js requires that to fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GraphStore } from '../src/graph.js';
import { Mapper } from '../src/mapper.js';
import { attachShacl, ShaclRejection } from '../src/shacl/gate.js';
import { shaclMode, shaclEngine, validateWith } from '../src/shacl/validate.js';
import { checkVersionBump, compileTbox, loadTboxSchema, tboxVersion, wikiClassNames } from '../src/shacl/tbox.js';
import { loadMaritimeGraph } from '../src/eval/maritime.js';

test('SHACL mode defaults to warn and broken overrides an explicit mode', () => {
  assert.equal(shaclMode(undefined, {}), 'warn');
  assert.equal(shaclMode('strict', {}), 'strict');
  assert.equal(shaclMode('enforce', {}), 'strict');
  assert.equal(shaclMode('nope', {}), 'warn');
  assert.equal(shaclMode('enforce', { STREAMGRAPH_SHACL: 'broken' }), 'broken');
  assert.equal(shaclMode('strict', { STREAMGRAPH_SHACL: 'open' }), 'open');
});

test('generated shapes require properties and datatypes, and the version is semver', async () => {
  const tbox = await compileTbox();
  assert.equal(tbox.version, '1.0.0');
  assert.equal(tboxVersion(), '1.0.0');
  const turtle = tbox.parts.find(p => p.name === 'Vessel').turtle;
  assert.match(turtle, /sh:targetClass/);
  assert.match(turtle, /sh:minCount/);
  assert.match(turtle, /sh:datatype/);
  assert.match(turtle, /sh:maxCount/);
  for (const name of wikiClassNames()) assert.ok(tbox.classes[name], `wiki class ${name} is in the TBox`);
});

test('off mode writes a node that is missing a required property and records nothing', async () => {
  const graph = new GraphStore();
  const logs = [];
  const gate = await attachShacl(graph, { mode: 'off', log: m => logs.push(m) });
  graph.upsertNode('Vessel:1', 'Vessel', '1', { mmsi: '1' });
  assert.equal(graph.hasNode('Vessel:1'), true);
  assert.deepEqual(gate.snapshot().violations, []);
  assert.deepEqual(logs, []);
});

test('warn mode records a violation and still writes the node', async () => {
  const graph = new GraphStore();
  const logs = [];
  const gate = await attachShacl(graph, { mode: 'warn', log: m => logs.push(m) });
  graph.upsertNode('Vessel:1', 'Vessel', '1', { mmsi: '1' });
  assert.equal(graph.hasNode('Vessel:1'), true);
  assert.equal(gate.violations.length, 1);
  assert.match(gate.violations[0].message, /name/);
  assert.equal(logs.length, 1);
  assert.match(logs[0], /SHACL warn/);
});

test('enforce mode rejects a node that is missing a required property', async () => {
  const graph = new GraphStore();
  const gate = await attachShacl(graph, { mode: 'enforce', log: () => {} });
  assert.throws(() => graph.upsertNode('Vessel:1', 'Vessel', '1', { mmsi: '1' }), (err) => {
    assert.ok(err instanceof ShaclRejection);
    assert.match(err.message, /SHACL rejected Vessel 1/);
    assert.equal(err.violations.length, 1);
    return true;
  });
  assert.equal(graph.hasNode('Vessel:1'), false);
  assert.equal(gate.rejected, 1);
  assert.throws(() => graph.replaceNode('Vessel:2', 'Vessel', '2', {}), ShaclRejection);
  assert.equal(graph.hasNode('Vessel:2'), false);
});

test('enforce mode rejects a value of the wrong datatype and accepts a valid node', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { mode: 'enforce', log: () => {} });
  assert.throws(() => graph.upsertNode('Position:p', 'Position', 'p', { lat: 'north', lon: 1, ts: 'yesterday' }), ShaclRejection);
  assert.equal(graph.hasNode('Position:p'), false);
  const reported = graph.validation.violations.length;
  assert.ok(reported >= 1);
  const id = graph.upsertNode('Position:ok', 'Position', 'ok', { lat: '39.2', lon: -76.5, ts: '2018-01-01T00:00:04Z', mmsi: '1' });
  assert.equal(graph.hasNode(id), true);
  graph.upsertNode('Customer:c', 'Customer', 'c', { name: 'Ada', email: 'ada@example.com' });
  graph.upsertNode('Table:t', 'Table', 't', { name: 'pings', row_count: 3 });
  graph.upsertNode('Section:s', 'Section', 's', { heading: 'Intro', text: 'hello' });
  graph.upsertNode('Note:n', 'Note', 'n', { name: 'README' });
  graph.upsertNode('Source:s', 'Source', 's', { name: 'ports.csv', resource: 'demo/maritime/ports.csv' });
  assert.equal(graph.validation.violations.length, reported);
  assert.throws(() => graph.upsertNode('Order:o', 'Order', 'o', {}), err => err instanceof ShaclRejection && err.violations.some(v => v.id === 'Order:o' && v.shape === 'Order' && /unknown label/.test(v.message)));
  assert.equal(graph.hasNode('Order:o'), false);
});

test('ingest rejects a mapped vessel with no name in enforce mode and only warns in warn mode', async () => {
  const mapping = { rows: { nodes: [{ label: 'Vessel', key: 'id', props: '*' }] } };
  const bad = { topic: 'rows', op: 'c', data: { id: 'v1', mmsi: '1' } };
  const enforced = new GraphStore();
  await attachShacl(enforced, { mode: 'enforce', log: () => {} });
  await assert.rejects(() => new Mapper(mapping).apply(bad, enforced), ShaclRejection);
  assert.equal(enforced.hasNode('Vessel:v1'), false);
  const warned = new GraphStore();
  const gate = await attachShacl(warned, { mode: 'warn', log: () => {} });
  const ops = await new Mapper(mapping).apply(bad, warned);
  assert.equal(ops.length, 1);
  assert.equal(warned.hasNode('Vessel:v1'), true);
  assert.equal(gate.violations.length, 1);
  const ok = new GraphStore();
  await attachShacl(ok, { mode: 'enforce', log: () => {} });
  await new Mapper(mapping).apply({ topic: 'rows', op: 'c', data: { id: 'v2', name: 'CARIAD' } }, ok);
  assert.equal(ok.getNode('Vessel:v2').props.name, 'CARIAD');
});

test('valid demo data passes SHACL with no violations', { timeout: 60000 }, async () => {
  const graph = loadMaritimeGraph();
  const { tbox, engine } = await shaclEngine();
  const labels = new Set(Object.keys(tbox.classes));
  const bad = [];
  for (const node of graph.nodes()) {
    if (!labels.has(node.label)) continue;
    const result = validateWith(engine, tbox, node);
    if (!result.ok) bad.push({ id: node.id, messages: result.violations.map(v => v.message) });
  }
  assert.deepEqual(bad, []);
  assert.ok(graph.counts().nodes > 4000);
});

test('a removed class or a newly required property is MAJOR and needs a major bump', () => {
  const schema = loadTboxSchema();
  assert.equal(checkVersionBump(schema, schema).ok, true);
  const removed = structuredClone(schema);
  delete removed.$defs.Note;
  const removedCheck = checkVersionBump(schema, removed);
  assert.equal(removedCheck.level, 'major');
  assert.deepEqual(removedCheck.removed, ['Note']);
  assert.equal(removedCheck.ok, false);
  removed.version = '2.0.0';
  assert.equal(checkVersionBump(schema, removed).ok, true);
  const required = structuredClone(schema);
  required.$defs.Vessel.required = [...required.$defs.Vessel.required, 'mmsi'];
  const requiredCheck = checkVersionBump(schema, required);
  assert.equal(requiredCheck.level, 'major');
  assert.deepEqual(requiredCheck.newRequired, ['Vessel.mmsi']);
  assert.equal(requiredCheck.ok, false);
  const added = structuredClone(schema);
  added.$defs.Berth = { type: 'object', required: ['name'], properties: { name: { type: 'string' } } };
  added.version = '1.1.0';
  const addedCheck = checkVersionBump(schema, added);
  assert.equal(addedCheck.level, 'minor');
  assert.equal(addedCheck.ok, true);
  added.version = '1.0.1';
  assert.equal(checkVersionBump(schema, added).ok, false);
});

test('clear drops the collected SHACL report', async () => {
  const graph = new GraphStore();
  const gate = await attachShacl(graph, { mode: 'warn', log: () => {} });
  graph.upsertNode('Vessel:1', 'Vessel', '1', {});
  assert.equal(gate.violations.length, 1);
  graph.clear();
  assert.deepEqual(gate.snapshot().violations, []);
});
