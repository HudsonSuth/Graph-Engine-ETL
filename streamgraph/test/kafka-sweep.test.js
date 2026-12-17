// Offline proof of the Kafka sink's key index. No broker: a producer double records tombstones.
// A full snapshot must emit value:null for keys that were published before and are absent now,
// then drop those keys from data/kafka-sink-index.json. SG_KAFKA_SWEEP_IMPL=wrong skips that sweep.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { SyncOut } from '../src/syncout/index.js';
import { KafkaSink } from '../src/syncout/sinks.js';
import { KafkaKeyIndex } from '../src/syncout/kafka-index.js';

function world() {
  const graph = new GraphStore(), policy = new PolicyStore();
  graph.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada', email: 'ada@x.io' });
  graph.upsertNode('Order:o1', 'Order', 'o1', { total: 10 });
  graph.upsertEdge('HAS_ORDER', 'Customer:c1', 'Order:o1', {});
  policy.register(graph.schema());
  for (const [e, f, s] of [['Customer', 'name', 'low'], ['Customer', 'email', 'high'], ['Order', 'total', 'low']]) policy.setField(e, f, s);
  return { graph, engine: new AbacEngine(policy) };
}
const sink = (id, topic) => ({ id, name: id, kind: 'kafka', settings: { topic }, asUser: 'sync-service' });
const indexOf = async (file) => JSON.parse(await readFile(file, 'utf8'));

async function harness() {
  const { graph, engine } = world();
  const dir = await mkdtemp(join(tmpdir(), 'sg-kidx-'));
  const indexFile = join(dir, 'kafka-sink-index.json');
  const messages = [];
  const producerFactory = async () => ({
    connect: async () => {},
    disconnect: async () => {},
    send: async (req) => { for (const m of req.messages) messages.push({ topic: req.topic, key: m.key, value: m.value, headers: m.headers }); },
  });
  const mk = () => new SyncOut({ graph, engine, checkpointFile: join(dir, 'cp.json'), kafkaIndexFile: indexFile, factories: { kafka: { producerFactory } } });
  return { graph, indexFile, messages, mk };
}

test('first snapshot records every key in the local index and sends no tombstone', async () => {
  const { indexFile, messages, mk } = await harness();
  const so = mk();
  await so.configure([sink('k', 'graph.out')]);
  await so.cycle();
  assert.equal(messages.filter(m => m.value == null).length, 0, 'a first snapshot has nothing older to sweep');
  assert.ok(messages.some(m => m.key === 'Customer:c1' && m.value && JSON.parse(m.value).props.email === '[hidden]'));
  const idx = await indexOf(indexFile);
  assert.equal(idx.version, 1);
  assert.equal(idx.topics['graph.out'].keys['Customer:c1'].kind, 'node');
  assert.equal(idx.topics['graph.out'].keys['Order:o1'].kind, 'node');
  assert.equal(idx.topics['graph.out'].keys['Customer:c1-[HAS_ORDER]->Order:o1'].kind, 'edge');
  await so.stop();
});

test('an incremental delete is a tombstone and drops that key from the index', async () => {
  const { graph, indexFile, messages, mk } = await harness();
  const so = mk();
  await so.configure([sink('k', 'graph.out')]);
  await so.cycle();
  messages.length = 0;
  graph.deleteNode('Order:o1');
  await so.cycle();
  const tombs = messages.filter(m => m.value == null);
  assert.ok(tombs.some(m => m.key === 'Order:o1' && m.headers.op === 'delete' && m.headers.sweep == null));
  assert.ok(tombs.some(m => m.key.includes('HAS_ORDER')));
  const keys = (await indexOf(indexFile)).topics['graph.out'].keys;
  assert.equal(keys['Order:o1'], undefined);
  assert.equal(keys['Customer:c1-[HAS_ORDER]->Order:o1'], undefined);
  assert.equal(keys['Customer:c1'].kind, 'node');
  await so.stop();
});

test('a full snapshot tombstones vanished keys and prunes them from the index', async () => {
  const { graph, indexFile, messages, mk } = await harness();
  const so = mk();
  await so.configure([sink('k', 'graph.out')]);
  await so.cycle();
  messages.length = 0;
  graph.clear();
  graph.upsertNode('Customer:c3', 'Customer', 'c3', { name: 'Cy' });
  await so.cycle();
  const tombs = messages.filter(m => m.value == null);
  for (const key of ['Customer:c1', 'Order:o1', 'Customer:c1-[HAS_ORDER]->Order:o1']) {
    const hit = tombs.find(m => m.key === key);
    assert.ok(hit, `missing tombstone for vanished key ${key}`);
    assert.equal(hit.headers.sweep, 'vanished');
    assert.equal(hit.headers.op, 'delete');
  }
  assert.equal(tombs.some(m => m.key === 'Customer:c3'), false, 'the key that is still in the graph is not tombstoned');
  assert.ok(messages.some(m => m.key === 'Customer:c3' && m.value));
  const keys = (await indexOf(indexFile)).topics['graph.out'].keys;
  assert.deepEqual(Object.keys(keys), ['Customer:c3']);
  await so.stop();
});

test('keys deleted while the process was down are tombstoned from the saved index', async () => {
  const { graph, indexFile, messages, mk } = await harness();
  let so = mk();
  await so.load();
  await so.configure([sink('k', 'graph.out')]);
  await so.cycle();
  await so.stop();
  graph.clear();
  graph.upsertNode('Customer:c9', 'Customer', 'c9', { name: 'Nia' });
  messages.length = 0;
  so = mk();
  await so.load();
  await so.configure([sink('k', 'graph.out')]);
  await so.cycle();
  const tombs = messages.filter(m => m.value == null).map(m => m.key);
  assert.ok(tombs.includes('Customer:c1'), 'Customer:c1 was published before the restart and is gone');
  assert.ok(tombs.includes('Order:o1'));
  assert.ok(tombs.some(k => k.includes('HAS_ORDER')));
  assert.equal(tombs.includes('Customer:c9'), false);
  assert.deepEqual(Object.keys((await indexOf(indexFile)).topics['graph.out'].keys), ['Customer:c9']);
  await so.stop();
});

test('two topics keep separate key indexes', async () => {
  const { indexFile, messages, mk } = await harness();
  const so = mk();
  await so.configure([sink('a', 'topic.a'), sink('b', 'topic.b')]);
  await so.cycle();
  const idx = await indexOf(indexFile);
  assert.deepEqual(Object.keys(idx.topics['topic.a'].keys).sort(), Object.keys(idx.topics['topic.b'].keys).sort());
  assert.equal(idx.topics['topic.a'].sink, 'a');
  assert.equal(idx.topics['topic.b'].sink, 'b');
  assert.ok(messages.filter(m => m.topic === 'topic.a').some(m => m.key === 'Customer:c1'));
  assert.ok(messages.filter(m => m.topic === 'topic.b').some(m => m.key === 'Customer:c1'));
  assert.equal(messages.filter(m => m.topic === 'topic.a' && m.value == null).length, 0);
  await so.stop();
});

test('sweep emits a tombstone for every indexed key the snapshot did not refresh', async () => {
  const messages = [];
  const index = new KafkaKeyIndex();
  const topic = 'graph.bulk';
  const upserts = Array.from({ length: 502 }, (_, i) => ({ key: `Widget:w${i}`, kind: 'node' }));
  await index.note(topic, { run: 1, upserts });
  await index.note(topic, { run: 5, upserts: [{ key: 'Widget:w0', kind: 'node' }] });
  const sink = new KafkaSink({ topic }, {
    keyIndex: index,
    producerFactory: async () => ({ connect: async () => {}, disconnect: async () => {}, send: async (req) => messages.push(req.messages) }),
  });
  await sink.sweep(5);
  assert.equal(messages.length, 2, 'tombstones go out in batches of 500');
  assert.equal(messages[0].length, 500);
  assert.equal(messages[1].length, 1);
  const flat = messages.flat();
  assert.ok(flat.every(m => m.value === null && m.headers.sweep === 'vanished' && m.headers.kind === 'node'));
  assert.equal(flat.some(m => m.key === 'Widget:w0'), false, 'the refreshed key stays');
  assert.equal((await index.vanished(topic, 5)).length, 0);
  assert.equal((await index.vanished(topic, 6)).map(k => k.key).join(','), 'Widget:w0');
  await sink.close();
});
