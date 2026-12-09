// Explorer, map, and Q&A read typed objects. Markings are applied on the server.
// STREAMGRAPH_APPS=wrong returns raw graph properties and the map ignores as-of.
// test/wrong-apps.test.js requires this file to fail in that mode.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Pipeline } from '../src/flow.js';
import { startServer } from '../src/app.js';
import { compilePolicy, REDACTED } from '../src/markings.js';
import { makeGraphTools } from '../src/agents/graph-tools.js';
import { proposeSplink } from '../src/review.js';
import { sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-apps-'));
const SECRET = 'ada-marked@example.com';
const S = await startServer({ port: 0, dataDir: join(dir, 'data'), tbox: 'shop', log: null });
after(async () => { await S.close(); });
const base = `http://127.0.0.1:${S.app.port}`;
const get = async path => (await fetch(base + path)).json();
const post = async (path, body) => (await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).json();

S.app.graph.markings = compilePolicy({ clearance: 'PUBLIC', properties: { 'Customer.email': 'PII' } });

function flow(file, { id, provenance, props, key = 'id' }) {
  return {
    id, name: id, baseDir: dir, provenance,
    steps: [
      { id: 'src', type: 'file', config: { path: file, topic: 'raw' } },
      sink({ raw: { nodes: [{ label: 'Customer', key, props }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
}

writeFileSync(join(dir, 'ada.csv'), `id,name,email\nada,Ada,${SECRET}\n`);
writeFileSync(join(dir, 'bea.csv'), 'id,name\nbea,Bea\n');
const stamped = new Pipeline(flow('ada.csv', { id: 'ada-flow', provenance: true, props: { name: 'name', email: 'email' } }), { graph: S.app.graph });
await stamped.runOnce();
const quiet = new Pipeline(flow('bea.csv', { id: 'bea-flow', provenance: false, props: { name: 'name' } }), { graph: S.app.graph });
await quiet.runOnce();
const g = S.app.graph;
g.upsertNode('Airport:AAA', 'Airport', 'AAA', { name: 'Old Field', lat: 10, lon: 20, valid_from: '2020-01-01T00:00:00.000Z', valid_to: '2022-01-01T00:00:00.000Z' }, { txAt: '2020-01-01T00:00:00.000Z' });
g.upsertNode('Airport:AAA', 'Airport', 'AAA', { name: 'New Field', lat: 50, lon: 20, valid_from: '2022-01-01T00:00:00.000Z', valid_to: '2026-01-01T00:00:00.000Z' }, { txAt: '2022-01-01T00:00:00.000Z' });
g.upsertNode('Customer:cy', 'Customer', 'cy', { name: 'Cy' });
g.upsertNode('Order:o1', 'Order', 'o1', { total: 9 });
await proposeSplink(g, {
  tboxId: 'shop', linkType: 'PLACED', runId: 'splink-run-1',
  records: [{ id: 'Customer:ada', values: { name: 'Ada', email: SECRET } }, { id: 'Order:o1', values: { total: '9' } }],
  results: [{ id: 'Customer:ada', matches: [{ id: 'Order:o1', score: 0.42, why: [{ property: 'email', a: SECRET, b: SECRET, weight: 2 }, { property: 'name', a: 'Ada', b: 'Ada', weight: 1 }] }] }],
});

test('object view redacts a property above the viewer clearance', async () => {
  const body = await get('/api/studio/apps/object?type=Customer&id=ada');
  assert.equal(body.clearance, 'PUBLIC');
  assert.equal(body.object.properties.name, 'Ada');
  assert.equal(body.object.properties.email, REDACTED);
  assert.equal(JSON.stringify(body).includes(SECRET), false);
  const searched = await get('/api/studio/apps/search?q=' + encodeURIComponent(SECRET));
  assert.equal(searched.objects.length, 0);
  assert.equal(JSON.stringify(searched).includes(SECRET), false);
});

test('map as-of uses the coordinates that were valid then', async () => {
  const then = await get('/api/studio/apps/map?type=Airport&asOf=2021-06-01T00:00:00.000Z');
  assert.equal(then.points.length, 1);
  assert.equal(then.points[0].id, 'Airport:AAA');
  assert.equal(then.points[0].lat, 10);
  assert.equal(then.points[0].label, 'Old Field');
  const now = await get('/api/studio/apps/map?type=Airport');
  assert.equal(now.points[0].lat, 50);
  assert.equal(now.points[0].label, 'New Field');
  const named = await get('/api/studio/apps/map?type=Airport&property=name&value=' + encodeURIComponent('Old Field') + '&asOf=2021-06-01T00:00:00.000Z');
  assert.equal(named.points.length, 1);
  assert.equal(named.points[0].lat, 10);
});

test('an object with provenance includes the run id', async () => {
  const body = await get('/api/studio/apps/object?type=Customer&id=ada');
  assert.equal(body.object.provenance.source_run, stamped.runId);
  assert.ok(body.object.provenance.ingested_at);
  assert.equal(body.lineage.runs.some(run => run.id === stamped.runId), true);
  assert.match(body.lineage.href, /\/api\/lineage\/node\?id=Customer%3Aada/);
  const answer = await post('/api/studio/apps/answer', { text: 'Ada' });
  assert.match(answer.answer, /Customer:ada/);
  assert.match(answer.answer, new RegExp(stamped.runId));
  assert.equal(answer.citations[0].id, 'Customer:ada');
  assert.equal(answer.citations[0].run, stamped.runId);
  assert.equal(answer.answer.includes(SECRET), false);
  assert.ok(body.versions.some(row => row.contains && row.versionId));
});

test('an object with provenance off does not include a run id', async () => {
  const body = await get('/api/studio/apps/object?type=Customer&id=bea');
  assert.equal(body.object.properties.name, 'Bea');
  assert.equal(body.object.provenance.source_run, null);
  assert.deepEqual(body.object.provenance.source_runs, []);
  const answer = await post('/api/studio/apps/answer', { text: 'Bea' });
  assert.match(answer.answer, /Customer:bea/);
  assert.equal(answer.citations[0].run, null);
  assert.doesNotMatch(answer.answer, /\(run /);
});

test('the existing ask path cites the run and omits a marked property', async () => {
  const ans = await post('/api/studio/ask', { question: { entity: 'Customer', filters: [{ field: 'name', op: 'is', value: 'Ada' }] } });
  assert.equal(ans.table.some(row => row.Customer === 'Ada'), true);
  assert.equal(JSON.stringify(ans).includes(SECRET), false);
  assert.equal(ans.citations.some(row => row.id === 'Customer:ada' && row.run === stamped.runId), true);
});

test('the review queue shows probability and compared fields under the clearance', async () => {
  const queue = await get('/api/studio/apps/review');
  assert.equal(queue.proposals.length, 1);
  const row = queue.proposals[0];
  assert.equal(row.probability, 0.42);
  assert.equal(row.runId, 'splink-run-1');
  const email = row.compared.find(field => field.property === 'email');
  const name = row.compared.find(field => field.property === 'name');
  assert.equal(email.left, REDACTED);
  assert.equal(email.right, REDACTED);
  assert.equal(name.left, 'Ada');
  assert.equal(JSON.stringify(queue).includes(SECRET), false);
  const deferred = await post('/api/studio/apps/review', { decision: 'defer', proposalId: row.id });
  assert.equal(deferred.result, 'applied');
  assert.equal(deferred.audit.action, 'deferLink');
  assert.equal((await get('/api/studio/apps/review')).proposals.length, 0);
});

test('a dry run from the object view writes nothing and an apply is audited', async () => {
  const before = g.getNode('Customer:cy').props.tier;
  const preview = await post('/api/studio/apps/action', { action: 'set', dryRun: true, parameters: { type: 'Customer', id: 'cy', properties: { tier: 'gold' } } });
  assert.equal(preview.result, 'would-apply');
  assert.equal(g.getNode('Customer:cy').props.tier, before);
  const applied = await post('/api/studio/apps/action', { action: 'set', parameters: { type: 'Customer', id: 'cy', properties: { tier: 'gold' } } });
  assert.equal(applied.result, 'applied');
  assert.equal(g.getNode('Customer:cy').props.tier, 'gold');
  const body = await get('/api/studio/apps/object?type=Customer&id=cy');
  assert.equal(body.object.properties.tier, 'gold');
  assert.equal(body.audit.some(row => row.action === 'set' && row.actor === 'owner' && row.result === 'applied'), true);
});

test('the studio page shows the clearance and the object, map, and review screens', async () => {
  const session = await get('/api/studio/apps/session');
  assert.equal(session.clearance, 'PUBLIC');
  assert.equal(session.tbox, 'shop');
  const html = await (await fetch(base + '/')).text();
  const js = await (await fetch(base + '/studio.js')).text();
  assert.match(html, /id="sg-clearance"/);
  assert.match(js, /Clearance \$\{s\.clearance\}/);
  assert.match(js, /\/api\/studio\/apps\/object/);
  assert.match(js, /\/api\/studio\/apps\/map/);
  assert.match(js, /\/api\/studio\/apps\/answer/);
  assert.match(js, /\/api\/studio\/apps\/review/);
  assert.match(js, /No map tiles are loaded/);
  const tools = makeGraphTools({ graph: g, engine: { decide: async () => ({ allow: true }), subject: id => ({ id, role: 'admin', clearance: 3 }), viewNode: (_s, n) => ({ id: n.id, label: n.label, key: n.key, props: { ...(n.props || {}) } }) }, subject: { id: 'owner' } });
  const got = await tools.find(tool => tool.name === 'get_node').invoke({ id: 'Customer:ada' });
  assert.equal(got.node.properties.email, REDACTED);
  assert.equal(got.node.citation.id, 'Customer:ada');
  assert.equal(got.node.citation.run, g.getNode('Customer:ada').props.source_run);
  assert.equal(JSON.stringify(got).includes(SECRET), false);
});
