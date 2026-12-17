// Live Kafka / Redpanda tests. Offline `npm test` skips this file unless a broker is configured.
//   docker compose -f docker-compose.redpanda.yml up -d --wait
//   KAFKA_BROKERS=127.0.0.1:19092 STREAMGRAPH_KAFKA_LIVE=1 npm run test:kafka-live
// STREAMGRAPH_KAFKA_LIVE=1 fails the run when nothing is listening (CI). KAFKA_BROKERS alone
// runs the suite when that address accepts a connection, and skips when it does not.
import '../explore/kafka/kafkajs-fix.js';
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { connect as netConnect } from 'node:net';
import kafkajs from 'kafkajs';
import { Pipeline } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { SyncOut } from '../src/syncout/index.js';
import { kafkaConfig, makeKafka, ensureTopics } from '../explore/kafka/config.js';
import { ErKafkaWorker } from '../explore/er/kafka-worker.js';

const { Kafka, logLevel } = kafkajs;
const liveFlag = process.env.STREAMGRAPH_KAFKA_LIVE === '1';
const configured = liveFlag || !!process.env.KAFKA_BROKERS;
const brokers = (process.env.KAFKA_BROKERS || '127.0.0.1:19092').split(',').map(s => s.trim()).filter(Boolean);

function portOpen(hostport) {
  const [host, port] = hostport.split(':');
  return new Promise(resolve => {
    const socket = netConnect({ host, port: Number(port) || 9092 });
    socket.setTimeout(1500);
    const done = (ok) => { socket.destroy(); resolve(ok); };
    socket.on('connect', () => done(true));
    socket.on('error', () => done(false));
    socket.on('timeout', () => done(false));
  });
}
const up = configured ? await portOpen(brokers[0]) : false;
if (liveFlag && !up) {
  throw new Error(`STREAMGRAPH_KAFKA_LIVE=1 but no Kafka/Redpanda broker is reachable at ${brokers.join(',')}. Start one with: docker compose -f docker-compose.redpanda.yml up -d --wait`);
}
const why = !configured
  ? 'set KAFKA_BROKERS or STREAMGRAPH_KAFKA_LIVE=1 (docker compose -f docker-compose.redpanda.yml up -d --wait)'
  : `no broker at ${brokers.join(',')}`;
if (!up) console.log(`# kafka-live suite SKIPPED: ${why}`);
const opts = { skip: up ? false : why, timeout: 120000 };

let seq = 0;
const id = () => `sgl${process.pid.toString(36)}${(seq++).toString(36)}${Date.now().toString(36)}`;
const created = [];
function client() {
  return new Kafka({ clientId: `sg-live-${process.pid}`, brokers, connectionTimeout: 8000, logLevel: logLevel.NOTHING, retry: { retries: 8, initialRetryTime: 200 } });
}
async function ensureTopic(name, partitions = 1) {
  const admin = client().admin();
  await admin.connect();
  try { await admin.createTopics({ waitForLeaders: true, topics: [{ topic: name, numPartitions: partitions, replicationFactor: 1 }] }); created.push(name); }
  finally { await admin.disconnect(); }
}
function latest(msgs) {
  const out = new Map();
  for (const m of msgs) out.set(m.key, m.value);
  return out;
}
async function collectUntil(name, pred, timeoutMs = 25000) {
  const consumer = client().consumer({ groupId: `rd-${name}-${Date.now()}`, sessionTimeout: 15000, maxWaitTimeInMs: 200 });
  const got = [];
  let finish;
  const done = new Promise(resolve => {
    const cap = setTimeout(() => resolve(false), timeoutMs);
    finish = (ok) => { clearTimeout(cap); resolve(ok); };
  });
  await consumer.connect();
  await consumer.subscribe({ topic: name, fromBeginning: true });
  const running = consumer.run({
    eachMessage: async ({ message }) => {
      got.push({ key: message.key?.toString() ?? null, value: message.value == null ? null : message.value.toString() });
      if (pred(got)) finish(true);
    },
  });
  try { return { ok: await done, got }; }
  finally { finish?.(false); await consumer.disconnect().catch(() => {}); running.catch(() => {}); }
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function until(fn, timeoutMs, every = 50) {
  const end = Date.now() + timeoutMs; let last;
  while (Date.now() < end) { last = await fn(); if (last) return last; await sleep(every); }
  throw new Error(`timed out after ${timeoutMs} ms`);
}

after(async () => {
  if (!up || !created.length) return;
  const admin = client().admin();
  try { await admin.connect(); await admin.deleteTopics({ topics: [...new Set(created)] }); }
  catch { /* the broker already dropped them, or deletes are disabled */ }
  finally { await admin.disconnect().catch(() => {}); }
});

function shop() {
  const graph = new GraphStore(), policy = new PolicyStore();
  graph.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada', email: 'ada@x.io' });
  graph.upsertNode('Order:o1', 'Order', 'o1', { total: 10 });
  graph.upsertEdge('HAS_ORDER', 'Customer:c1', 'Order:o1', {});
  policy.register(graph.schema());
  for (const [e, f, s] of [['Customer', 'name', 'low'], ['Customer', 'email', 'high'], ['Order', 'total', 'low']]) policy.setField(e, f, s);
  return { graph, engine: new AbacEngine(policy) };
}

test('real consumer: JSON values, Debezium envelope, and tombstones', opts, async () => {
  const tag = id();
  const customers = `${tag}-customers`, orders = `${tag}-orders`;
  await ensureTopic(customers);
  await ensureTopic(orders);
  const producer = client().producer({ idempotent: true, maxInFlightRequests: 1 });
  await producer.connect();
  try {
    await producer.send({ topic: customers, acks: -1, messages: [
      { key: 'C1', value: JSON.stringify({ id: 'C1', name: 'Ada' }) },
      { key: 'C9', value: JSON.stringify({ id: 'C9', name: 'Gone' }) },
      { key: 'C9', value: null },
    ] });
    await producer.send({ topic: orders, acks: -1, messages: [
      { key: 'O1', value: JSON.stringify({ op: 'c', before: null, after: { order_id: 'O1', customer_id: 'C1', total: 10 } }) },
      { key: 'O2', value: JSON.stringify({ op: 'r', before: null, after: { order_id: 'O2', customer_id: 'C1', total: 20 } }) },
      { key: 'O1', value: JSON.stringify({ op: 'u', before: { order_id: 'O1', customer_id: 'C1', total: 10 }, after: { order_id: 'O1', customer_id: 'C2', total: 11 } }) },
      { key: 'O2', value: JSON.stringify({ op: 'd', before: { order_id: 'O2', customer_id: 'C1', total: 20 }, after: null }) },
    ] });
  } finally { await producer.disconnect(); }
  const g = new GraphStore();
  const flow = {
    steps: [
      { id: 'k', type: 'kafka', config: { brokers, topics: [customers, orders], topicMap: { [customers]: 'customers', [orders]: 'orders' }, groupId: `${tag}-src`, idleMs: 20000, fromBeginning: true } },
      { id: 'tomb', type: 'map', config: { set: { id: '$exists(_key) ? _key : id' } } },
      { id: 'sink', type: 'graph', config: { mapping: {
        customers: { nodes: [{ label: 'Customer', key: 'id', props: '*' }] },
        orders: { nodes: [{ label: 'Order', key: 'order_id', props: { total: 'total' } }], edges: [{ type: 'PLACED', from: { label: 'Customer', key: 'customer_id' }, to: { label: 'Order', key: 'order_id' } }] },
      } } },
    ],
    links: [{ from: 'k', to: 'tomb' }, { from: 'tomb', to: 'sink' }],
  };
  const p = new Pipeline(flow, { graph: g });
  await p.runOnce();
  assert.equal(g.hasNode('Order:O2'), false, 'Debezium delete removes the order');
  assert.equal(g.hasNode('Customer:C9'), false, 'a null value is a tombstone');
  assert.equal(g.getNode('Customer:C1').props.name, 'Ada');
  assert.equal(g.getNode('Order:O1').props.total, 11);
  assert.deepEqual(g.query('(c:Customer)-[:PLACED]->(o:Order)').map(r => `${r.c.key}>${r.o.key}`), ['C2>O1']);
});

test('real producer: key index sweep tombstones keys that vanished while the process was down', opts, async () => {
  const topic = `${id()}-graph`;
  await ensureTopic(topic);
  const dir = mkdtempSync(join(tmpdir(), 'sg-klive-'));
  const indexFile = join(dir, 'kafka-sink-index.json');
  const { graph, engine } = shop();
  const settings = { brokers: brokers.join(','), topic };
  const mk = () => new SyncOut({ graph, engine, checkpointFile: join(dir, 'cp.json'), kafkaIndexFile: indexFile });
  const wire = (so) => so.configure([{ id: 'k', name: 'Feed', kind: 'kafka', settings, asUser: 'sync-service' }]);
  let so = mk();
  await so.load();
  await wire(so);
  await so.cycle();
  assert.equal(so.status()[0].health, 'green', so.status()[0].lastError);
  await so.stop();
  graph.clear();
  graph.upsertNode('Customer:c3', 'Customer', 'c3', { name: 'Cy' });
  so = mk();
  await so.load();
  await wire(so);
  await so.cycle();
  assert.equal(so.status()[0].health, 'green', so.status()[0].lastError);
  await so.stop();
  const { ok, got } = await collectUntil(topic, (msgs) => {
    const m = latest(msgs);
    return m.get('Customer:c3') && m.get('Customer:c1') === null && m.get('Order:o1') === null && m.has('Customer:c1-[HAS_ORDER]->Order:o1') && m.get('Customer:c1-[HAS_ORDER]->Order:o1') === null;
  });
  assert.equal(ok, true, `topic did not show the sweep tombstones (${got.length} messages)`);
  const published = JSON.parse(latest(got).get('Customer:c3'));
  assert.equal(published.props.name, 'Cy');
  assert.equal(published.props.email, undefined, 'a customer created without an email does not gain a masked field');
  const keys = JSON.parse(readFileSync(indexFile, 'utf8')).topics[topic].keys;
  assert.deepEqual(Object.keys(keys), ['Customer:c3']);
});

test('real consumer and producer: the ER worker batches a burst into one match call', opts, async () => {
  const tag = id();
  const kc = kafkaConfig({
    brokers, clientId: tag, partitions: 1, replicationFactor: 1, logLevel: 'nothing',
    topics: { changes: `${tag}.changes`, state: `${tag}.state`, commands: `${tag}.commands`, results: `${tag}.results`, dlq: `${tag}.dlq`, agentRuns: `${tag}.runs` },
    groups: { viewPrefix: `${tag}-view`, workers: `${tag}-workers`, results: `${tag}-results` },
  });
  const kafka = makeKafka(kc, { instanceId: 'live' });
  await ensureTopics(kafka, kc);
  created.push(kc.topics.changes, kc.topics.state, kc.topics.commands, kc.topics.results, kc.topics.dlq, kc.topics.agentRuns);
  const people = Array.from({ length: 8 }, (_, i) => ({
    key: `crm:p${i}`,
    value: JSON.stringify({ op: 'node.upsert', sourceId: 'crm', payload: { id: `crm:p${i}`, type: 'Person', label: `Person ${i}`, properties: { name: `Person ${i}` } } }),
  }));
  const producer = kafka.producer({ idempotent: true, maxInFlightRequests: 1 });
  await producer.connect();
  try { await producer.send({ topic: kc.topics.changes, messages: people, acks: -1 }); }
  finally { await producer.disconnect(); }
  const calls = [];
  const logs = [];
  const er = {
    config: { sourceId: 'er', resolvesType: 'RESOLVES_TO', kafka: { groupId: `${tag}-er`, matchMaxRecords: 50000, matchLingerMs: 150 } },
    maybeTrain: async () => false,
    engine: {
      records: new Map(),
      cfg: { maxBatch: 1 },
      isRecordType: (t) => t === 'Person',
      seed() {},
      forget() {},
      async apply(changes) {
        calls.push(changes.length);
        return { events: changes.filter(c => c.op === 'upsert' && c.item?.id).map(c => ({ op: 'node.upsert', payload: { id: `ent:${c.item.id}`, type: 'Entity', label: c.item.label || c.item.id, properties: { records: 1 } } })) };
      },
    },
  };
  const worker = new ErKafkaWorker({ ex: {}, er, config: { kafka: kc }, log: (m) => logs.push(String(m)) });
  try {
    await worker.start();
    await until(() => calls.reduce((a, b) => a + b, 0) >= 8, 30000);
    assert.ok(calls.some(n => n >= 2), `a burst must be one Splink apply, not one call per record (calls=${calls.join(',')}; ${logs.join(' | ')})`);
    assert.ok(calls.length < 8, `expected fewer match calls than records, got ${calls.join(',')}`);
    const { ok, got } = await collectUntil(kc.topics.changes, (msgs) => msgs.filter(m => m.value && m.value.includes('"Entity"')).length >= 8, 20000);
    assert.equal(ok, true, `derived entities were not published (${got.length} messages, calls=${calls.join(',')})`);
    assert.equal(worker.stats().matchCalls >= 1, true);
  } finally { await worker.close().catch(() => {}); }
});
