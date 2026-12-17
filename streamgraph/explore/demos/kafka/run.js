// Live streaming demo. Produces a short harbor story onto a Redpanda/Kafka broker and
// StreamGraph Explore consumes it, so the graph fills in while the page is open.
//
//   docker compose -f docker-compose.redpanda.yml up -d --wait
//   npm run demo:kafka
//   KAFKA_BROKERS=127.0.0.1:9092 npm run demo:kafka
//
// The shop pipeline in kafka mode is still `npm run demo:kafka:shop`.
import { connect as netConnect } from 'node:net';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startCombined } from '../../combined.js';
import { loadConfig } from '../../server/app.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../..');
const brokers = process.env.KAFKA_BROKERS || '127.0.0.1:19092';
const port = Number(process.env.PORT || 8094);
const pauseMs = Number(process.env.KAFKA_DEMO_PAUSE_MS || 700);

function portOpen(hostport) {
  const [host, p] = hostport.split(':');
  return new Promise(resolve => {
    const socket = netConnect({ host, port: Number(p) || 9092 });
    socket.setTimeout(1500);
    const done = (ok) => { socket.destroy(); resolve(ok); };
    socket.on('connect', () => done(true));
    socket.on('error', () => done(false));
    socket.on('timeout', () => done(false));
  });
}

const STORY = [
  ['node.upsert', { id: 'port:norfolk', type: 'Port', label: 'Norfolk', properties: { unlocode: 'USORF', lat: 36.85, lon: -76.29 } }],
  ['node.upsert', { id: 'port:savannah', type: 'Port', label: 'Savannah', properties: { unlocode: 'USSAV', lat: 32.08, lon: -81.09 } }],
  ['node.upsert', { id: 'vessel:nordic', type: 'Vessel', label: 'NORDIC LIGHT', properties: { flag: 'NO', mmsi: '257100001', status: 'inbound' } }],
  ['node.upsert', { id: 'vessel:queen', type: 'Vessel', label: 'HARBOR QUEEN', properties: { flag: 'LR', mmsi: '636000111', status: 'alongside' } }],
  ['node.upsert', { id: 'vessel:pilot', type: 'Vessel', label: 'RIVER PILOT', properties: { flag: 'US', mmsi: '366000222', status: 'inbound' } }],
  ['link.upsert', { id: 'call:nordic-norfolk', type: 'CALLED_AT', fromId: 'vessel:nordic', toId: 'port:norfolk', properties: { eta: '2026-12-17T08:00:00Z' } }],
  ['link.upsert', { id: 'call:queen-norfolk', type: 'CALLED_AT', fromId: 'vessel:queen', toId: 'port:norfolk', properties: { eta: '2026-12-17T06:30:00Z' } }],
  ['link.upsert', { id: 'call:pilot-savannah', type: 'CALLED_AT', fromId: 'vessel:pilot', toId: 'port:savannah', properties: { eta: '2026-12-17T11:00:00Z' } }],
  ['node.upsert', { id: 'vessel:nordic', type: 'Vessel', label: 'NORDIC LIGHT', properties: { flag: 'NO', mmsi: '257100001', status: 'alongside' } }],
  ['node.upsert', { id: 'vessel:queen', type: 'Vessel', label: 'HARBOR QUEEN', properties: { flag: 'LR', mmsi: '636000111', status: 'outbound' } }],
  ['link.remove', { id: 'call:queen-norfolk' }],
  ['node.remove', { id: 'vessel:pilot' }],
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

if (!(await portOpen(brokers.split(',')[0].trim()))) {
  console.error(`No Kafka/Redpanda broker is reachable at ${brokers}.`);
  console.error('Start the local one, then run this again:');
  console.error('  docker compose -f docker-compose.redpanda.yml up -d --wait');
  console.error('  npm run demo:kafka');
  process.exit(1);
}

const base = loadConfig();
const config = {
  ...base,
  mode: 'kafka',
  streams: [...new Set([...(base.streams || []), 'harbor'])],
  processor: { ...(base.processor || {}), enabled: false },
  kafka: { ...(base.kafka || {}), brokers, logLevel: 'warn' },
};
const running = await startCombined({
  port,
  dataDir: join(ROOT, 'data/kafka-live-demo'),
  graphFile: ':memory:',
  demo: false,
  runAtBoot: false,
  log: console.log,
  config,
});
const feed = running.ex.producer('harbor');
console.log(`[kafka-demo] publishing ${STORY.length} harbor events to ${brokers}, one every ${pauseMs} ms`);
for (const [op, payload] of STORY) {
  feed.push(op, payload);
  await feed.flush();
  console.log(`[kafka-demo] ${op} ${payload.id}`);
  await sleep(pauseMs);
}
console.log(`[kafka-demo] stream finished. Explore is still serving http://127.0.0.1:${running.port}/explore`);
let stopping = false;
const stop = (sig) => {
  if (stopping) return process.exit(1);
  stopping = true;
  console.log(`[kafka-demo] ${sig}: stopping`);
  Promise.race([running.close(), sleep(15000)]).finally(() => process.exit(0));
};
for (const sig of ['SIGINT', 'SIGTERM', 'SIGBREAK', 'SIGHUP']) try { process.on(sig, () => stop(sig)); } catch { /* Windows has no SIGHUP */ }
