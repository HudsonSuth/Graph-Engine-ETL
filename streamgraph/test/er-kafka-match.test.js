// Kafka ER matching waits for a large buffer. A redelivered unchanged record is not scored again.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ErEngine } from '../explore/er/engine.js';
import { shouldMatchNow, pushChange, MATCH_MAX_RECORDS } from '../explore/er/kafka-worker.js';

const cfg = {
  sourceId: 'er', maxBatch: 1000, maxCandidates: 10, featureValues: 3,
  entityType: 'Entity', resolvesType: 'RESOLVES_TO', possibleType: 'POSSIBLY_SAME',
  types: { Person: { threshold: 0.9, maybeThreshold: 0.6, properties: [{ name: 'name', from: ['name'] }] } },
};

test('a partial Kafka buffer is not matched yet', () => {
  assert.equal(shouldMatchNow({ buffered: 1000, maxRecords: MATCH_MAX_RECORDS }), false);
  assert.equal(shouldMatchNow({ buffered: MATCH_MAX_RECORDS, maxRecords: MATCH_MAX_RECORDS }), true);
  assert.equal(shouldMatchNow({ buffered: 1, maxRecords: MATCH_MAX_RECORDS }), true);
  assert.equal(shouldMatchNow({ buffered: 2, maxRecords: MATCH_MAX_RECORDS }), false);
});

test('every buffered id is kept, and a repeat replaces the previous change', () => {
  const inbox = new Map();
  for (const id of ['a', 'b', 'c']) assert.equal(pushChange(inbox, { op: 'upsert', item: { id, n: 1 } }).kept, true);
  assert.equal(pushChange(inbox, { op: 'upsert', item: { id: 'b', n: 2 } }).replaced, true);
  assert.deepEqual([...inbox.keys()], ['a', 'b', 'c']);
  assert.equal(inbox.get('b').item.n, 2);
});

test('a redelivered unchanged record is not sent to the matcher again', async () => {
  const matcher = {
    calls: 0,
    async configure() {},
    async remove() {},
    async upsert(_ns, records) { this.calls += records.length; return records.map(r => ({ id: r.id, matches: [] })); },
  };
  const engine = new ErEngine({ cfg, matcher, log: () => {} });
  const item = { kind: 'node', id: 'crm:1', type: 'Person', label: 'Ada', properties: { name: 'Ada' }, sources: [{ sourceId: 'crm' }] };
  await engine.apply([{ op: 'upsert', item }]);
  await engine.apply([{ op: 'upsert', item }]);
  assert.equal(matcher.calls, 1);
  assert.equal(engine.metrics.unchanged, 1);
});
