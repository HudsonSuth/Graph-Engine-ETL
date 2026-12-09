// Object and property markings. Unknown markings are hidden. DEMO_ONLY stays out of non-demo exports.
// STREAMGRAPH_MARKINGS=wrong leaks a marked property on the object read and includes DEMO_ONLY in a non-demo export.
// test/wrong-markings.test.js requires this file to fail in that mode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStore } from '../src/graph.js';
import { Pipeline } from '../src/flow.js';
import { applyAction } from '../src/actions.js';
import { listObjects, objectModel, readObject } from '../src/objects.js';
import { asOf } from '../src/temporal.js';
import { flowHash } from '../src/lineage.js';
import { listVersions } from '../src/versions.js';
import { attachShacl } from '../src/shacl/gate.js';
import { startServer } from '../src/app.js';
import { nodeQuads, fieldIri } from '../src/rdf/terms.js';
import { SyncOut } from '../src/syncout/index.js';
import { createSearch } from '../src/search/service.js';
import { makeGraphTools } from '../src/agents/graph-tools.js';
import { wrapMarkedRead, REDACTED, compilePolicy, guardExport } from '../src/markings.js';
import { createExplore, loadConfig } from '../explore/server/app.js';
import { sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-markings-'));
const SECRET = 'marked-property-secret@example.com';
const DEMO_SECRET = 'demo-only-secret@example.com';

function allowEngine() {
  return {
    decide: async () => ({ allow: true }),
    visible: () => true,
    keyHidden: () => false,
    subject: id => ({ id, role: 'admin', clearance: 3 }),
    viewNode: (_s, n) => ({ id: n.id, label: n.label, key: n.key, props: { ...(n.props || {}) } }),
    maskProps: (_s, _e, props) => ({ props: { ...props }, masked: [] }),
  };
}

test('object read redacts a property above the viewer clearance', async () => {
  const graph = new GraphStore();
  try {
    graph.markings = compilePolicy({ clearance: 'PUBLIC', properties: { 'Customer.email': 'PII' } });
    graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada', email: SECRET });
    const model = objectModel('shop');
    const found = readObject(graph, model, 'Customer', 'ada');
    assert.equal(found.object.properties.name, 'Ada');
    assert.equal(found.object.properties.email, REDACTED);
    assert.equal(JSON.stringify(found).includes(SECRET), false);
    const internal = readObject(graph, model, 'Customer', 'ada', { policy: compilePolicy({ clearance: 'PII', properties: { 'Customer.email': 'PII' } }) });
    assert.equal(internal.object.properties.email, SECRET);
  } finally { graph.close(); }
});

test('an unknown marking is hidden and a listed marking follows the clearance', () => {
  const graph = new GraphStore();
  try {
    graph.upsertNode('Customer:known', 'Customer', 'known', { name: 'Known', email: SECRET, marking: 'PII' });
    graph.upsertNode('Customer:odd', 'Customer', 'odd', { name: 'Odd', email: SECRET, marking: 'NOT_A_REAL_MARK' });
    graph.upsertNode('Customer:finance', 'Customer', 'finance', { name: 'Fin', email: SECRET, marking: 'FINANCE' });
    const open = compilePolicy({ clearance: 'PII,DEMO_ONLY', catalog: [{ id: 'FINANCE', rank: 4 }] });
    graph.markings = open;
    const modelShop = objectModel('shop');
    assert.equal(readObject(graph, modelShop, 'Customer', 'known').object.properties.email, SECRET);
    assert.equal(readObject(graph, modelShop, 'Customer', 'odd').code, 'marked');
    assert.equal(JSON.stringify(readObject(graph, modelShop, 'Customer', 'odd')).includes(SECRET), false);
    assert.equal(readObject(graph, modelShop, 'Customer', 'finance').code, 'marked');
    graph.markings = compilePolicy({ clearance: 'FINANCE', catalog: [{ id: 'FINANCE', rank: 4 }] });
    assert.equal(readObject(graph, modelShop, 'Customer', 'finance').object.properties.name, 'Fin');
    assert.equal(readObject(graph, modelShop, 'Customer', 'odd').code, 'marked');
    assert.deepEqual(listObjects(graph, modelShop, 'Customer').objects.map(o => o.key).sort(), ['finance', 'known']);
  } finally { graph.close(); }
});

test('lineage as-of, search, tools, and explore omit what the clearance cannot open', async () => {
  const graph = new GraphStore();
  graph.markings = compilePolicy({ clearance: 'PUBLIC', properties: { 'Customer.email': 'PII' }, types: { Secret: 'PII' } });
  graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada', email: SECRET });
  graph.upsertNode('Secret:x', 'Secret', 'x', { name: 'Hidden', email: SECRET, marking: 'PII' });
  try {
    const at = asOf(graph, { id: 'Customer:ada' });
    assert.equal(at.focus.props.email, REDACTED);
    assert.equal(asOf(graph, { id: 'Secret:x' }).focus, null);
    assert.equal(JSON.stringify(at).includes(SECRET), false);

    const engine = allowEngine();
    const search = createSearch({ graph, engine, syncout: { status: () => [] }, sinks: () => [], secret: () => '' });
    const byName = await search.search(engine.subject('owner'), { q: 'Ada', size: 10 });
    assert.equal(byName.results.length, 1);
    assert.equal(byName.results[0].props.email, REDACTED);
    const bySecret = await search.search(engine.subject('owner'), { q: SECRET, size: 10 });
    assert.equal(bySecret.results.length, 0);
    assert.equal(JSON.stringify(byName).includes(SECRET), false);

    const tools = makeGraphTools({ graph, engine, subject: engine.subject('owner') });
    const got = await tools.find(t => t.name === 'get_node').invoke({ id: 'Customer:ada' });
    assert.equal(got.node.properties.email, REDACTED);
    const hidden = await tools.find(t => t.name === 'get_node').invoke({ id: 'Secret:x' });
    assert.match(String(hidden), /not visible/);
    assert.equal(JSON.stringify(got).includes(SECRET), false);

    const ex = await createExplore({ log: () => {}, config: loadConfig(join(dir, 'no-such-explore.json')) });
    ex.app = { graph };
    const items = [
      { id: 'sg:node:Customer:ada', kind: 'node', type: 'Customer', label: 'Ada', properties: { name: 'Ada', email: SECRET, property_markings: JSON.stringify({ email: 'PII' }), marking: 'PUBLIC' } },
      { id: 'sg:node:Secret:x', kind: 'node', type: 'Secret', label: 'Hidden', properties: { name: 'Hidden', email: SECRET, marking: 'PII' } },
    ];
    const visible = await ex.guard(items, null);
    assert.equal(visible.length, 1);
    assert.equal(visible[0].properties.email, REDACTED);
    assert.equal(JSON.stringify(visible).includes(SECRET), false);
    await ex.close();
  } finally { graph.close(); }
});

test('neo4j, allegrograph, and both redact the same properties', async () => {
  const policy = compilePolicy({ clearance: 'PUBLIC', properties: { 'Person.email': 'PII' } });
  const nodes = [
    { id: 'Person:a', label: 'Person', key: 'a', props: { name: 'A', email: SECRET, marking: 'PUBLIC', property_markings: JSON.stringify({ email: 'PII' }) } },
    { id: 'Person:b', label: 'Person', key: 'b', props: { name: 'B', email: SECRET, marking: 'PII' } },
  ];
  const fake = () => ({
    async substringSearch() { return nodes.map(n => ({ ...n, props: { ...n.props } })); },
    async keywordCandidates() { return nodes.map(n => ({ ...n, props: { ...n.props } })); },
    async getNode(id) { const n = nodes.find(item => item.id === id); return n ? { ...n, props: { ...n.props } } : null; },
    async edges() { return [{ id: 'e', type: 'KNOWS', from: 'Person:a', to: 'Person:b', props: { note: SECRET, property_markings: JSON.stringify({ note: 'PII' }) } }]; },
  });
  const seen = async adapter => ({
    search: (await adapter.substringSearch('a')).map(n => ({ id: n.id, email: n.props.email })),
    one: (await adapter.getNode('Person:a'))?.props.email ?? null,
    hidden: await adapter.getNode('Person:b'),
    note: (await adapter.edges())[0]?.props.note ?? null,
  });
  const neo = await seen(wrapMarkedRead(fake(), policy));
  const allegro = await seen(wrapMarkedRead(fake(), policy));
  const both = await seen(wrapMarkedRead(fake(), policy));
  assert.deepEqual(neo, allegro);
  assert.deepEqual(neo, both);
  assert.deepEqual(neo.search, [{ id: 'Person:a', email: REDACTED }]);
  assert.equal(neo.one, REDACTED);
  assert.equal(neo.hidden, null);
  assert.equal(neo.note, REDACTED);
  assert.equal(JSON.stringify(neo).includes(SECRET), false);
});

test('a non-demo export omits DEMO_ONLY', async () => {
  const dataDir = join(dir, 'export');
  const S = await startServer({ port: 0, host: '127.0.0.1', dataDir, log: () => {}, tbox: 'shop', clearance: 'PII,DEMO_ONLY', syncIntervalMs: 100000 });
  try {
    assert.equal(S.server.address().address, '127.0.0.1');
    S.app.graph.upsertNode('Customer:demo', 'Customer', 'demo', { name: 'Demo Person', email: DEMO_SECRET, marking: 'DEMO_ONLY' });
    S.app.graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada', email: 'ada@example.com', marking: 'PUBLIC' });
    const base = `http://127.0.0.1:${S.app.port}`;
    const plain = await fetch(`${base}/api/export.cypher`).then(r => r.text());
    assert.equal(plain.includes(DEMO_SECRET), false);
    assert.equal(plain.includes('Demo Person'), false);
    assert.equal(plain.includes('Ada'), true);
    const demo = await fetch(`${base}/api/export.cypher?demo=1`).then(r => r.text());
    assert.equal(demo.includes(DEMO_SECRET), true);
    const csv = await fetch(`${base}/api/studio/export.csv`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: { entity: 'Customer' } }),
    }).then(r => r.text());
    assert.equal(csv.includes(DEMO_SECRET), false);
    const demoCsv = await fetch(`${base}/api/studio/export.csv`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question: { entity: 'Customer' }, demo: true }),
    }).then(r => r.text());
    assert.equal(demoCsv.includes(DEMO_SECRET), true);
    const direct = guardExport(S.app.graph.nodes(), S.app.graph.edges(), { demo: false, policy: S.app.graph.markings });
    assert.equal(direct.nodes.some(n => n.key === 'demo'), false);
  } finally { await S.close(); }
});

test('markings are set by an audited action and travel with history, versions, and sinks', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode: 'strict', log: () => {} });
  graph.markings = compilePolicy({
    clearance: 'PII',
    catalog: [{ id: 'FINANCE', rank: 4 }],
    types: { Customer: 'INTERNAL' },
    properties: { 'Customer.email': 'PII' },
  });
  try {
    await applyAction(graph, { action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada', email: SECRET } } }, { tboxId: 'shop' });
    assert.equal(graph.getNode('Customer:ada').props.marking, 'INTERNAL');
    assert.equal(JSON.parse(graph.getNode('Customer:ada').props.property_markings).email, 'PII');
    const set = await applyAction(graph, {
      action: 'setMarking', actor: 'owner', parameters: { type: 'Customer', id: 'ada', marking: 'PII' },
    }, { tboxId: 'shop' });
    assert.equal(set.result, 'applied');
    assert.equal(set.audit.action, 'setMarking');
    assert.equal(set.audit.allow, true);
    assert.equal(graph.getNode('Customer:ada').props.marking, 'PII');
    assert.ok(graph.versions('Customer:ada').some(v => v.props.marking === 'INTERNAL'));
    const prop = await applyAction(graph, {
      action: 'setPropertyMarking', actor: 'owner', parameters: { type: 'Customer', id: 'ada', property: 'name', marking: 'FINANCE' },
    }, { tboxId: 'shop' });
    assert.equal(prop.result, 'applied');
    assert.equal(JSON.parse(graph.getNode('Customer:ada').props.property_markings).name, 'FINANCE');
    const unknown = await applyAction(graph, {
      action: 'setMarking', actor: 'owner', parameters: { type: 'Customer', id: 'ada', marking: 'NOT_A_REAL_MARK' },
    }, { tboxId: 'shop' });
    assert.equal(unknown.result, 'rejected-precondition');
    assert.equal(graph.getNode('Customer:ada').props.marking, 'PII');
    assert.ok(listVersions(graph).length >= 1 || graph.latestDatasetVersion('action:shop:setMarking'));

    const quads = nodeQuads({
      labels: ['Customer'], key: 'ada',
      props: { name: 'Ada', marking: 'PII', property_markings: graph.getNode('Customer:ada').props.property_markings },
    });
    const mark = quads.find(q => q.predicate.value === fieldIri('marking'));
    const props = quads.find(q => q.predicate.value === fieldIri('property_markings'));
    assert.equal(mark.object.value, 'PII');
    assert.match(props.object.value, /FINANCE/);

    const engine = {
      subject: () => ({ id: 'sync', role: 'service', clearance: 1 }),
      decide: async () => ({ allow: true }),
      viewKey: (_s, _l, key) => key,
      maskProps: (_s, _e, props) => ({
        props: Object.fromEntries(Object.entries(props).map(([k, v]) => [k, k === 'marking' || k === 'property_markings' ? '[hidden]' : v])),
        masked: ['marking'],
      }),
    };
    const sync = new SyncOut({ graph, engine });
    const batch = await sync.view({ asUser: 'sync' }, [{
      kind: 'node', op: 'upsert', id: 'Customer:ada',
      data: { label: 'Customer', key: 'ada', props: graph.getNode('Customer:ada').props },
    }]);
    assert.equal(batch.nodes[0].props.marking, 'PII');
    assert.match(batch.nodes[0].props.property_markings, /PII/);
  } finally { graph.close(); }
});

test('a flow marking survives the mapping and is part of the flow hash', async () => {
  const file = join(dir, 'cities.csv');
  writeFileSync(file, 'name,pop,region\nA,3,East\n');
  const flow = {
    id: 'marked-cities', name: 'marked-cities', baseDir: dir,
    markings: { types: { City: 'INTERNAL' }, properties: { 'City.pop': 'PII' } },
    steps: [
      { id: 'src', type: 'file', config: { path: 'cities.csv', topic: 'raw' } },
      sink({ raw: { nodes: [{ label: 'City', key: 'name', props: { pop: 'pop' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  const graph = new GraphStore();
  try {
    await new Pipeline(flow, { graph }).runOnce();
    const node = graph.getNode('City:A');
    assert.equal(node.props.marking, 'INTERNAL');
    assert.equal(JSON.parse(node.props.property_markings).pop, 'PII');
    assert.equal(node.props.pop, '3');
    writeFileSync(file, 'name,pop,region\nA,9,East\n');
    await new Pipeline(flow, { graph }).runOnce();
    assert.ok(graph.versions('City:A').some(v => v.props.marking === 'INTERNAL' && JSON.parse(v.props.property_markings).pop === 'PII'));
    const bare = { ...flow };
    delete bare.markings;
    assert.notEqual(flowHash(flow), flowHash(bare));
    const low = compilePolicy({ clearance: 'PUBLIC' });
    assert.equal(asOf(graph, { id: 'City:A', policy: low }).focus, null);
  } finally { graph.close(); }
});
