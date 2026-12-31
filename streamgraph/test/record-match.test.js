// Cross-source record matching (plan item 27). RECORD_MATCH_IMPL=wrong ignores
// exact identifier evidence and makes survivorship pick the wrong source.
// test/wrong-record-match.test.js requires this file to fail in that mode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GraphStore } from '../src/graph.js';
import { attachShacl } from '../src/shacl/gate.js';
import { compilePolicy, REDACTED } from '../src/markings.js';
import { listAudit } from '../src/actions.js';
import {
  normalizeOrgName, normalizeLei, normalizeCik, normalizeRssd, normalizeFdicCert,
  normalizeAddress, geoCell, stripLegalSuffix,
} from '../src/record-match/normalize.js';
import { mapRecord, blockKeys } from '../src/record-match/schema.js';
import { scorePair } from '../src/record-match/score.js';
import { createEngine } from '../src/record-match/engine.js';
import { MatchBatcher } from '../src/record-match/batch.js';
import { labeledFixture, scoreClusters, scoreSplit } from '../src/record-match/fixture.js';
import { bayesWeight, thresholdBand } from '../src/record-match/score.js';
import { persistSources, persistMatches, sourceRecordsIntact } from '../src/record-match/persist.js';
import { queueMatches, matchQueue, decideMatch } from '../src/record-match/review.js';
import { recordMatchConfig, shouldMatchNow } from '../src/record-match/config.js';

const PRECISION_MIN = 0.9;
const RECALL_MIN = 0.85;

test('field normalization strips legal suffixes and canonicalizes identifiers', () => {
  assert.equal(stripLegalSuffix('Citibank, National Association'), 'citibank');
  assert.equal(normalizeOrgName('CITIGROUP INC.'), 'citigroup');
  assert.equal(normalizeOrgName('CITIBANK, N.A.'), 'citibank');
  assert.equal(normalizeLei('6shgi4zsslcxxqsbb395'), '6SHGI4ZSSLCXXQSBB395');
  assert.equal(normalizeCik('831001'), '0000831001');
  assert.equal(normalizeRssd('000476810'), '476810');
  assert.equal(normalizeFdicCert(7213), '7213');
  assert.equal(normalizeAddress('14 King Street'), '14 king st');
  assert.equal(geoCell(40.7128, -74.006, 2), '40.71,-74.01');
});

test('per-source mapping fills the shared organization schema', () => {
  const gleif = mapRecord({
    id: 'gleif:1', source: 'gleif', entityType: 'organization',
    lei: '6SHGI4ZSSLCXXQSBB395', legalName: 'CITIGROUP INC.',
  });
  const edgar = mapRecord({
    id: 'edgar:1', source: 'edgar', entityType: 'organization',
    name: 'CITIGROUP INC', cik: '0000831001',
  });
  assert.equal(gleif.fields.lei, '6SHGI4ZSSLCXXQSBB395');
  assert.equal(gleif.keys.nameKey, 'citigroup');
  assert.equal(edgar.fields.cik, '0000831001');
  assert.equal(edgar.keys.nameKey, 'citigroup');
});

test('blocking puts identifier and name keys on the same organization', () => {
  const a = mapRecord({ id: 'a', source: 'gleif', entityType: 'organization', name: 'Citigroup Inc.', lei: '6SHGI4ZSSLCXXQSBB395' });
  const b = mapRecord({ id: 'b', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', rssd: '1951350' });
  const keysA = new Set(blockKeys(a));
  const keysB = blockKeys(b);
  assert.ok(keysB.some(k => keysA.has(k)), 'shared blocking key');
  assert.ok(keysA.has('organization|lei|6SHGI4ZSSLCXXQSBB395'));
});

test('exact LEI CIK and RSSD matches are strong evidence', () => {
  const lei = scorePair(
    mapRecord({ id: 'g', source: 'gleif', entityType: 'organization', name: 'Holdings Alpha', lei: '6SHGI4ZSSLCXXQSBB395' }),
    mapRecord({ id: 'f', source: 'ffiec', entityType: 'organization', name: 'Unrelated Label', lei: '6SHGI4ZSSLCXXQSBB395' }),
  );
  assert.equal(lei.exactId, true);
  assert.ok(lei.compared.find(row => row.property === 'lei').weight > 10);
  assert.equal(lei.match, true);
  assert.ok(lei.probability >= 0.92, `LEI probability ${lei.probability}`);

  const cik = scorePair(
    mapRecord({ id: 'e1', source: 'edgar', entityType: 'organization', name: 'Alpha', cik: '831001' }),
    mapRecord({ id: 'e2', source: 'fibo', entityType: 'organization', name: 'Beta', cik: '0000831001' }),
  );
  assert.equal(cik.exactId, true);
  assert.ok(cik.compared.find(row => row.property === 'cik').weight > 10);
  assert.equal(cik.match, true);

  const rssd = scorePair(
    mapRecord({ id: 'd', source: 'fdic', entityType: 'organization', name: 'Bank A', rssd: '476810' }),
    mapRecord({ id: 'n', source: 'ffiec', entityType: 'organization', name: 'Bank B', rssd: '476810' }),
  );
  assert.equal(rssd.exactId, true);
  assert.ok(rssd.compared.find(row => row.property === 'rssd').weight > 10);
  assert.equal(rssd.match, true);
});

test('survivorship picks the configured source per field', () => {
  const engine = createEngine({ enabled: true });
  engine.ingest([
    { id: 'gleif:c', source: 'gleif', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', timestamp: '2026-04-20T00:00:00Z', runId: 'g1' },
    { id: 'edgar:c', source: 'edgar', entityType: 'organization', name: 'CITIGROUP INC', cik: '0000831001', timestamp: '2026-12-18T00:00:00Z', runId: 'e1' },
    { id: 'ffiec:c', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', rssd: '1951350', timestamp: '2026-12-19T00:00:00Z', runId: 'f1' },
  ]);
  const cluster = engine.listClusters().find(c => c.memberIds.length === 3);
  assert.ok(cluster, 'three Citigroup records form one cluster');
  assert.equal(cluster.golden.fields.lei.source, 'gleif');
  assert.equal(cluster.golden.fields.cik.source, 'edgar');
  assert.equal(cluster.golden.fields.rssd.source, 'ffiec');
  assert.equal(cluster.golden.fields.name.source, 'gleif');
});

test('source records stay linked with provenance and are not destroyed', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode: 'off', log: () => {} });
  try {
    const engine = createEngine({ enabled: true });
    const records = [
      { id: 'gleif:c', source: 'gleif', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', runId: 'run-g', timestamp: '2026-04-20T00:00:00Z' },
      { id: 'ffiec:c', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', rssd: '1951350', runId: 'run-f', timestamp: '2026-12-19T00:00:00Z' },
    ];
    persistSources(graph, records);
    engine.ingest(records);
    persistMatches(graph, engine);
    assert.equal(sourceRecordsIntact(graph, ['gleif:c', 'ffiec:c']), true);
    const golden = engine.listClusters().find(c => c.memberIds.length === 2).golden;
    assert.equal(graph.getNode(golden.id).label, 'GoldenRecord');
    const links = graph.edges().filter(e => e.type === 'SOURCE_OF');
    assert.equal(links.length, 2);
    assert.ok(links.every(e => e.props.runId && e.props.source && e.props.timestamp));
    assert.equal(graph.getNode('gleif:c').props.dataSource, 'gleif');
  } finally { graph.close(); }
});

test('accept reject and split are audited and rejections are not re-proposed', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode: 'off', log: () => {} });
  try {
    const engine = createEngine({ enabled: true });
    const records = [
      { id: 'gleif:c', source: 'gleif', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', runId: 'run-g', timestamp: '2026-04-20T00:00:00Z' },
      { id: 'ffiec:c', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', runId: 'run-f', timestamp: '2026-12-19T00:00:00Z' },
      { id: 'edgar:c', source: 'edgar', entityType: 'organization', name: 'CITIGROUP INC', cik: '0000831001', runId: 'run-e', timestamp: '2026-12-18T00:00:00Z' },
    ];
    persistSources(graph, records);
    engine.ingest(records);
    persistMatches(graph, engine);
    const queued = await queueMatches(graph, engine, { runId: 'match-run' });
    assert.ok(queued.proposals.length >= 1);
    const queue = matchQueue(graph, engine);
    assert.ok(queue[0].explanation.compared.length);
    assert.ok(queue[0].explanation.score > 0);
    const acceptId = queue[0].id;
    const accepted = await decideMatch(graph, engine, { decision: 'accept', proposalId: acceptId, actor: 'owner', tboxId: 'shop' });
    assert.equal(accepted.result, 'applied');
    assert.equal(accepted.audit.action, 'acceptMatch');
    assert.ok(graph.edges().some(e => e.type === 'SAME_AS'));

    const engine2 = createEngine({ enabled: true });
    persistSources(graph, records);
    engine2.ingest(records);
    await queueMatches(graph, engine2, { runId: 'match-run-2' });
    const pending = matchQueue(graph, engine2);
    const rejectRow = pending.find(row => row.status === 'pending') || pending[0];
    if (rejectRow) {
      const rejected = await decideMatch(graph, engine2, { decision: 'reject', proposalId: rejectRow.id, actor: 'owner', tboxId: 'shop' });
      assert.equal(rejected.audit.action, 'rejectMatch');
      const again = await queueMatches(graph, engine2, { runId: 'match-run-3' });
      assert.equal(again.proposals.some(p => p.id === rejectRow.id), false);
      engine2.ingest(records);
      await queueMatches(graph, engine2, { runId: 'match-run-4' });
      assert.equal(engine2.isRejected(rejectRow.leftId, rejectRow.rightId), true);
    }

    const cluster = engine.listClusters().find(c => c.memberIds.length >= 2);
    const split = await decideMatch(graph, engine, {
      decision: 'split', clusterId: cluster.id, recordId: cluster.memberIds[0], actor: 'owner', tboxId: 'shop',
    });
    assert.equal(split.audit.action, 'splitMatch');
    const audit = listAudit(graph, {});
    assert.ok(audit.some(row => row.action === 'acceptMatch' && row.actor === 'owner'));
    assert.ok(audit.some(row => row.action === 'splitMatch'));
  } finally { graph.close(); }
});

test('incremental matching only scores new records', () => {
  const engine = createEngine({ enabled: true });
  engine.ingest([
    { id: 'a', source: 'gleif', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395' },
    { id: 'b', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395' },
  ]);
  const scored = engine.metrics.pairsScored;
  const batches = engine.metrics.batches;
  engine.ingest([
    { id: 'a', source: 'gleif', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395' },
    { id: 'b', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395' },
  ]);
  assert.equal(engine.metrics.pairsScored, scored);
  assert.equal(engine.metrics.unchanged >= 2, true);
  engine.ingest([
    { id: 'c', source: 'edgar', entityType: 'organization', name: 'CITIGROUP INC', cik: '0000831001' },
  ]);
  assert.ok(engine.metrics.pairsScored > scored);
  assert.deepEqual(engine.snapshot().touched, ['c']);
  assert.equal(engine.metrics.batches, batches + 2);
});

test('kafka-style batching holds a bulk page and matches a lone record now', () => {
  assert.equal(shouldMatchNow({ buffered: 1 }), true);
  assert.equal(shouldMatchNow({ buffered: 8, maxRecords: 50000 }), false);
  assert.equal(shouldMatchNow({ buffered: 50000, maxRecords: 50000 }), true);
  const engine = createEngine({ enabled: true });
  const batcher = new MatchBatcher(engine, { maxRecords: 50, lingerMs: 5000 });
  const held = batcher.pushAll([
    { id: 'a', source: 'shop', entityType: 'person', name: 'Ada Cole', email: 'ada.cole@example.com' },
    { id: 'b', source: 'document', entityType: 'person', name: 'Ada M. Cole', email: 'ada.cole@example.com' },
  ]);
  assert.equal(held.kept, true);
  assert.equal(engine.records.size, 0);
  const flushed = batcher.flush();
  assert.equal(flushed.flushed, 2);
  assert.equal(engine.records.size, 2);
});

test('access filtering hides restricted source records fields and counts', () => {
  const engine = createEngine({ enabled: true });
  engine.ingest([
    { id: 'pub', source: 'gleif', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', marking: 'PUBLIC' },
    { id: 'hid', source: 'ffiec', entityType: 'organization', name: 'CITIGROUP INC.', lei: '6SHGI4ZSSLCXXQSBB395', marking: 'PII', rssd: '1951350' },
    { id: 'mail', source: 'edgar', entityType: 'organization', name: 'CITIGROUP INC', cik: '0000831001', marking: 'PUBLIC', propertyMarkings: JSON.stringify({ cik: 'PII' }) },
  ]);
  const policy = compilePolicy({ clearance: 'PUBLIC' });
  const view = engine.view(policy);
  const cluster = view.clusters.find(c => c.memberCount >= 1 && /citigroup/i.test(c.label));
  assert.ok(cluster);
  assert.equal(cluster.members.some(m => m.id === 'hid'), false);
  assert.equal(cluster.memberCount, cluster.members.length);
  assert.ok(cluster.memberCount < 3);
  const golden = engine.viewGolden(cluster.golden.id, policy);
  assert.equal(golden.sources.some(s => s.id === 'hid'), false);
  assert.equal(golden.sourceCount, golden.sources.length);
  if (golden.fields.cik) assert.equal(golden.fields.cik.value, REDACTED);
  const hiddenExplain = engine.viewExplain('pub', 'hid', policy);
  assert.equal(hiddenExplain, null);
});

test('agree adds weight, disagree subtracts, and missing is neutral', () => {
  assert.ok(bayesWeight(0.97, 0.00005, true) > 10);
  assert.ok(bayesWeight(0.97, 0.00005, false) < 0);
  assert.equal(bayesWeight(0.97, 0.00005, null), 0);
  const missing = scorePair(
    mapRecord({ id: 'a', source: 'gleif', entityType: 'organization', name: 'North Harbor Bank', lei: 'SYNTH00LEI000000000' }),
    mapRecord({ id: 'b', source: 'edgar', entityType: 'organization', name: 'North Harbor Bank', cik: '0000100000' }),
  );
  const lei = missing.compared.find(row => row.property === 'lei');
  const cik = missing.compared.find(row => row.property === 'cik');
  assert.equal(lei.agreed, null);
  assert.equal(lei.weight, 0);
  assert.equal(cik.weight, 0);
  const sum = missing.compared.reduce((n, row) => n + row.weight, 0);
  assert.equal(Number((missing.prior + sum).toFixed(4)), missing.weight);
  assert.ok(missing.probability < 1, `missing ids should not force probability 1, got ${missing.probability}`);

  const disagree = scorePair(
    mapRecord({ id: 'c', source: 'gleif', entityType: 'organization', name: 'Harbor Lights Inc', lei: 'SYNTHCONFLICTA000001' }),
    mapRecord({ id: 'd', source: 'edgar', entityType: 'organization', name: 'Harbor Lights Inc', lei: 'SYNTHCONFLICTB000001' }),
  );
  const leiRow = disagree.compared.find(row => row.property === 'lei');
  assert.equal(leiRow.agreed, false);
  assert.ok(leiRow.weight < 0);
  assert.ok(disagree.weight < missing.weight);
  assert.equal(disagree.match, false);
});

test('threshold bands follow the documented probability cuts', () => {
  const org = { threshold: 0.92, maybeThreshold: 0.7, autoAcceptThreshold: null };
  assert.equal(thresholdBand(0.95, org), 'match');
  assert.equal(thresholdBand(0.8, org), 'review');
  assert.equal(thresholdBand(0.4, org), 'non-match');
  assert.equal(thresholdBand(0.999, { ...org, autoAcceptThreshold: 0.995 }), 'auto-accept');
  const exact = scorePair(
    mapRecord({ id: 'g', source: 'gleif', entityType: 'organization', name: 'Holdings Alpha', lei: '6SHGI4ZSSLCXXQSBB395' }),
    mapRecord({ id: 'f', source: 'ffiec', entityType: 'organization', name: 'Unrelated Label', lei: '6SHGI4ZSSLCXXQSBB395' }),
  );
  const lei = exact.compared.find(row => row.property === 'lei');
  assert.ok(lei.weight > 10, 'strong-ID agreement is visible in the breakdown');
  assert.equal(exact.exactId, true);
  assert.ok(['match', 'auto-accept'].includes(exact.band));
});

test('labeled fixture precision and recall stay above the stated threshold', () => {
  const engine = createEngine({ enabled: true });
  const fixture = labeledFixture();
  assert.ok(fixture.records.length >= 150, `fixture has ${fixture.records.length} records`);
  engine.ingest(fixture.records);
  const metrics = scoreClusters(engine, fixture.truth);
  const dev = scoreSplit(engine, fixture, 'dev');
  const holdout = scoreSplit(engine, fixture, 'holdout');
  assert.ok(dev.records > 0 && holdout.records > 0);
  assert.ok(metrics.precision >= PRECISION_MIN, `precision ${metrics.precision} < ${PRECISION_MIN} (fp=${metrics.fp})`);
  assert.ok(metrics.recall >= RECALL_MIN, `recall ${metrics.recall} < ${RECALL_MIN} (fn=${metrics.fn})`);
  assert.ok(holdout.precision >= 0.8, `holdout precision ${holdout.precision} fp=${holdout.fp}`);
  assert.ok(holdout.recall >= 0.75, `holdout recall ${holdout.recall} fn=${holdout.fn}`);
  const citi = engine.listClusters().find(c => c.memberIds.includes('gleif:E57ODZWZ7FF32TWEFA76'));
  assert.ok(citi.memberIds.includes('fdic:7213'));
  assert.ok(citi.memberIds.includes('ffiec:476810'));
  const hold = engine.listClusters().find(c => c.memberIds.includes('gleif:6SHGI4ZSSLCXXQSBB395'));
  assert.ok(hold.memberIds.includes('edgar:0000831001'));
  assert.ok(hold.memberIds.includes('ffiec:1951350'));
  const person = engine.listClusters().find(c => c.memberIds.includes('shop:person:ada'));
  assert.ok(person.memberIds.includes('document:person:ada'));
  const place = engine.listClusters().find(c => c.memberIds.includes('geo:place:nyc'));
  assert.ok(place.memberIds.includes('osint:place:nyc'));
});

test('default matching stays off', () => {
  assert.equal(recordMatchConfig().enabled, false);
});
