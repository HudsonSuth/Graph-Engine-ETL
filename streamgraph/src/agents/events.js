// Agent run events (plan §6.3 and §12, phase L3). Every event goes to the studio's SSE stream
// (agent.node.start|end|error, agent.interrupt, agent.run.*), and, when Kafka mode is on for agents
// (models.json agents.kafka.enabled), to the `agent.runs` topic keyed by thread id.
// Events carry ids, timing, model name, locality and actor only: no prompts, outputs or keys. Each one is checked
// against explore/kafka/schemas/agent-run-events.v1.json; an invalid one is not published and goes to graph.dlq
// with the reason, the same DLQ message shape the graph publisher uses.
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { brokenL3 } from './l3-wrong.js';

export const AGENT_RUN_SCHEMA = JSON.parse(readFileSync(new URL('../../explore/kafka/schemas/agent-run-events.v1.json', import.meta.url), 'utf8'));
const ajv = new Ajv({ allErrors: false, strict: false });
addFormats(ajv);
const check = ajv.compile(AGENT_RUN_SCHEMA);

export const SSE_NAMES = {
  'node.started': 'agent.node.start', 'node.finished': 'agent.node.end', 'node.failed': 'agent.node.error',
  'interrupt.raised': 'agent.interrupt', 'interrupt.resolved': 'agent.interrupt.resolved',
  'run.started': 'agent.run.start', 'run.finished': 'agent.run.end', 'run.stopped': 'agent.run.stopped',
  'run.cancelled': 'agent.run.cancelled', 'budget.exceeded': 'agent.cost', 'tool.blocked': 'agent.tool.blocked',
};
const FIELDS = ['node', 'nodeType', 'status', 'limit', 'code', 'ms', 'tool'];

/** -> { ok: true } | { ok: false, reason } */
export function validateAgentRunEvent(e) {
  if (!e || typeof e !== 'object') return { ok: false, reason: 'not a JSON object' };
  return check(e) ? { ok: true } : { ok: false, reason: `agent-run-event: ${(check.errors || []).map(x => `${x.instancePath || '/'} ${x.message}`).join('; ')}` };
}

export function dlqMessage(reason, value, extra = {}) {
  return {
    key: extra.eventId || null,
    value: JSON.stringify({ stage: 'produce', reason, at: new Date().toISOString(), instance: extra.instance || null, ...extra, value }),
    headers: { 'content-type': 'application/json', 'x-dlq-reason': String(reason).slice(0, 500), 'x-dlq-stage': 'produce' },
  };
}

/**
 * One emitter per run (or resume). `sink` is `{ send({ topic, messages }) }` (a kafkajs producer or a test double);
 * without one, events only go to SSE. Publishing never changes the run: a send failure is counted and dropped.
 */
export function makeRunEvents({ broadcast, sink, topics = {}, threadId, runId = null, flow = null, model = null, locality = null, actor = null, sourceId = 'agents', instance = null, onError } = {}) {
  const topic = topics.agentRuns || 'agent.runs', dlq = topics.dlq || 'graph.dlq';
  let seq = 0;
  const stats = { emitted: 0, published: 0, dlq: 0, errors: 0 };
  const pending = [];
  const emit = (type, fields = {}) => {
    const e = { schemaVersion: 1, eventId: randomUUID(), type, sourceId, seq: ++seq, eventTime: new Date().toISOString(), threadId, runId, flow, model, locality, actor };
    for (const k of FIELDS) if (fields[k] !== undefined) e[k] = fields[k];
    for (const [k, v] of Object.entries(fields)) if (!FIELDS.includes(k) && !(k in e)) e[k] = v; // unknown fields make the event invalid on purpose
    stats.emitted++;
    const v = validateAgentRunEvent(e);
    if (v.ok) { try { broadcast?.(SSE_NAMES[type] || `agent.${type}`, e); } catch { /* a closed SSE client must not stop the run */ } }
    if (!sink) return e;
    const publishable = v.ok || brokenL3(); // DELIBERATELY WRONG when broken: invalid events are published, not sent to the DLQ
    const job = publishable
      ? sink.send({ topic, messages: [{ key: threadId, value: JSON.stringify(e), headers: { 'content-type': 'application/json', 'schema.id': 'agent-run-event/v1', 'schema.version': '1' } }] }).then(() => { stats.published++; })
      : sink.send({ topic: dlq, messages: [dlqMessage(v.reason, e, { eventId: e.eventId, instance })] }).then(() => { stats.dlq++; });
    pending.push(job.catch(err => { stats.errors++; onError?.(err); }));
    return e;
  };
  return { emit, stats, flush: () => Promise.all(pending.splice(0)) };
}

/** The Kafka producer for agent events, or null when agents.kafka is off. Lazily connected, shared per app. */
export async function agentKafkaSink(app, cfg) {
  if (app.agentEventsSink !== undefined) return app.agentEventsSink; // tests (and an embedding app) pass their own
  const k = cfg?.agents?.kafka;
  if (!k?.enabled) return null;
  if (app.agentKafka) return app.agentKafka;
  const { kafkaConfig, makeKafka, producerOpts } = await import('../../explore/kafka/config.js');
  const c = kafkaConfig({ brokers: process.env.KAFKA_BROKERS || k.brokers || undefined, clientId: 'streamgraph-agents' });
  const producer = makeKafka(c).producer(producerOpts());
  const ready = producer.connect();
  app.agentKafka = { topics: c.topics, send: async (m) => { await ready; return producer.send({ ...m, acks: -1 }); }, close: () => producer.disconnect() };
  ready.catch(() => {});
  return app.agentKafka;
}
