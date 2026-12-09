// Splink candidates are pending proposals until a reviewer accepts them.
// Accept, reject, and defer are audited actions. STREAMGRAPH_REVIEW=wrong writes the
// candidates as edges and skips the audit. test/wrong-review.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../src/graph.js';
import { applyAction, listAudit } from '../src/actions.js';
import { attachShacl } from '../src/shacl/gate.js';
import { compilePolicy, REDACTED } from '../src/markings.js';
import { decide, listQueue, proposeSplink } from '../src/review.js';
import { startServer } from '../src/app.js';
import { AbacEngine } from '../src/abac/engine.js';
import { PolicyStore } from '../src/abac/policy.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-review-'));
const EMAIL = 'review-secret@example.com';

async function shop(mode = 'strict') {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode, log: () => {} });
  return graph;
}

async function ends(graph) {
  await applyAction(graph, { action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada', email: EMAIL } } }, { tboxId: 'shop' });
  await applyAction(graph, { action: 'create', actor: 'owner', parameters: { type: 'Order', key: 'o1', properties: { total: 9 } } }, { tboxId: 'shop' });
}

function splink(score = 0.42, email = EMAIL) {
  return {
    linkType: 'PLACED',
    runId: 'splink-run-1',
    records: [
      { id: 'Customer:ada', values: { name: 'Ada', email } },
      { id: 'Order:o1', values: { total: '9' } },
    ],
    results: [{
      id: 'Customer:ada',
      matches: [{ id: 'Order:o1', score, why: [{ property: 'email', a: email, b: email, weight: 2 }, { property: 'name', a: 'Ada', b: 'Ada', weight: 1 }] }],
    }],
  };
}

test('splink candidates stay pending proposals and are not accepted edges', async () => {
  const graph = await shop('strict');
  try {
    await ends(graph);
    const before = graph.edges().length;
    const result = await proposeSplink(graph, { ...splink(), tboxId: 'shop' });
    assert.equal(graph.edges().length, before);
    assert.equal(result.proposals.length, 1);
    const row = result.proposals[0];
    assert.equal(row.status, 'pending');
    assert.equal(row.probability, 0.42);
    assert.equal(row.runId, 'splink-run-1');
    assert.equal(row.compared.some(field => field.property === 'email'), true);
    assert.equal(graph.getProposal(row.id).status, 'pending');
    const again = await proposeSplink(graph, { ...splink(), tboxId: 'shop' });
    assert.equal(again.proposals.length, 0);
    assert.equal(again.skipped[0].reason, 'pending');
    assert.equal(graph.edges().length, before);
  } finally { graph.close(); }
});

test('accept and reject write an audit row', async () => {
  const graph = await shop('strict');
  try {
    await ends(graph);
    const proposed = await proposeSplink(graph, { ...splink(), tboxId: 'shop' });
    assert.ok(proposed.proposals[0], 'proposal stored');
    const id = proposed.proposals[0].id;
    const accepted = await decide(graph, { decision: 'accept', proposalId: id, actor: 'owner', tboxId: 'shop' });
    assert.equal(accepted.result, 'applied');
    assert.equal(accepted.audit.action, 'acceptLink');
    assert.equal(accepted.audit.actor, 'owner');
    assert.equal(accepted.audit.allow, true);
    const edge = graph.edges().find(e => e.type === 'PLACED' && e.from === 'Customer:ada' && e.to === 'Order:o1');
    assert.ok(edge);
    assert.equal(edge.props.proposal_id, id);
    assert.equal(edge.props.reviewer, 'owner');
    assert.equal(edge.props.match_run, 'splink-run-1');
    assert.equal(edge.props.source_run, accepted.runId);
    assert.equal(graph.getProposal(id).status, 'accepted');

    const second = await shop('strict');
    await ends(second);
    const other = await proposeSplink(second, { ...splink(0.2), tboxId: 'shop' });
    const rejected = await decide(second, { decision: 'reject', proposalId: other.proposals[0].id, actor: 'owner', tboxId: 'shop' });
    assert.equal(rejected.result, 'applied');
    assert.equal(rejected.audit.action, 'rejectLink');
    assert.equal(rejected.audit.allow, true);
    assert.equal(second.edges().some(e => e.type === 'PLACED'), false);
    const skipped = await proposeSplink(second, { ...splink(0.2), tboxId: 'shop' });
    assert.equal(skipped.proposals.length, 0);
    assert.equal(skipped.skipped[0].reason, 'rejected');
    const changed = await proposeSplink(second, { ...splink(0.2, 'other@example.com'), tboxId: 'shop' });
    assert.equal(changed.proposals.length, 1);
    assert.equal(changed.proposals[0].status, 'pending');
    const row = listAudit(second).find(item => item.action === 'rejectLink');
    assert.equal(row.actor, 'owner');
    second.close();
  } finally { graph.close(); }
});

test('defer keeps the proposal in the queue and auto-accept stays off unless configured', async () => {
  const graph = await shop('strict');
  try {
    await ends(graph);
    const high = await proposeSplink(graph, { ...splink(0.99), tboxId: 'shop' });
    assert.equal(high.proposals[0].status, 'pending');
    assert.equal(high.autoAccepted.length, 0);
    assert.equal(graph.edges().some(e => e.props?.proposal_id), false);
    const deferred = await decide(graph, { decision: 'defer', proposalId: high.proposals[0].id, actor: 'owner', tboxId: 'shop' });
    assert.equal(deferred.result, 'applied');
    assert.equal(deferred.audit.action, 'deferLink');
    assert.equal(listQueue(graph).some(row => row.id === high.proposals[0].id && row.status === 'deferred'), true);
    assert.equal(graph.edges().some(e => e.type === 'PLACED'), false);

    graph.review = { autoAccept: 0.95 };
    await decide(graph, { decision: 'reject', proposalId: high.proposals[0].id, actor: 'owner', tboxId: 'shop' });
    const auto = await proposeSplink(graph, { ...splink(0.99, 'other@example.com'), tboxId: 'shop', autoAccept: 0.95 });
    assert.equal(auto.autoAccepted[0].result, 'applied');
    assert.equal(auto.autoAccepted[0].actor, 'auto');
    assert.equal(auto.autoAccepted[0].audit.actor, 'auto');
    assert.ok(graph.edges().some(e => e.props.reviewer === 'auto' && e.props.proposal_id));
  } finally { graph.close(); }
});

test('a reviewer cannot see properties above their clearance', async () => {
  const graph = await shop('strict');
  graph.markings = compilePolicy({ clearance: 'PUBLIC', properties: { 'Customer.email': 'PII' } });
  try {
    await ends(graph);
    await proposeSplink(graph, { ...splink(), tboxId: 'shop' });
    const queue = listQueue(graph);
    assert.equal(queue.length, 1);
    const email = queue[0].compared.find(field => field.property === 'email');
    assert.equal(email.left, REDACTED);
    assert.equal(email.right, REDACTED);
    assert.equal(queue[0].compared.find(field => field.property === 'name').left, 'Ada');
    assert.equal(JSON.stringify(queue).includes(EMAIL), false);
    const opened = listQueue(graph, { policy: compilePolicy({ clearance: 'PII', properties: { 'Customer.email': 'PII' } }) });
    assert.equal(opened[0].compared.find(field => field.property === 'email').left, EMAIL);
  } finally { graph.close(); }
});

test('a denied actor does not accept the link', async () => {
  const graph = await shop('strict');
  const engine = new AbacEngine(new PolicyStore());
  try {
    await ends(graph);
    const proposed = await proposeSplink(graph, { ...splink(), tboxId: 'shop' });
    const denied = await decide(graph, { decision: 'accept', proposalId: proposed.proposals[0].id, actor: 'analyst', tboxId: 'shop', engine });
    assert.equal(denied.result, 'denied');
    assert.equal(denied.allow, false);
    assert.equal(denied.audit.allow, false);
    assert.equal(graph.edges().some(e => e.type === 'PLACED'), false);
    assert.equal(graph.getProposal(proposed.proposals[0].id).status, 'pending');
  } finally { graph.close(); }
});

test('review routes stay on the loopback server', async () => {
  const dataDir = join(dir, 'http');
  const S = await startServer({ port: 0, host: '127.0.0.1', dataDir, log: () => {}, tbox: 'shop', syncIntervalMs: 100000 });
  try {
    assert.equal(S.server.address().address, '127.0.0.1');
    const base = `http://127.0.0.1:${S.app.port}`;
    await fetch(`${base}/api/actions/apply`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'create', actor: 'owner', parameters: { type: 'Customer', key: 'ada', properties: { name: 'Ada' } } }) });
    await fetch(`${base}/api/actions/apply`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'create', actor: 'owner', parameters: { type: 'Order', key: 'o1', properties: { total: 4 } } }) });
    const proposed = await fetch(`${base}/api/review/propose`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify(splink(0.5, 'ada@example.com')),
    }).then(r => r.json());
    assert.equal(proposed.proposals.length, 1);
    const queue = await fetch(`${base}/api/review/queue`).then(r => r.json());
    assert.equal(queue.proposals[0].status, 'pending');
    const accepted = await fetch(`${base}/api/review/accept`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ proposalId: queue.proposals[0].id, actor: 'owner' }),
    }).then(r => r.json());
    assert.equal(accepted.result, 'applied');
    assert.equal(accepted.audit.actor, 'owner');
  } finally { await S.close(); }
});

test('the review CLI reads a graph file and does not listen', async () => {
  const file = join(dir, 'review.db');
  const graph = new GraphStore(file);
  await attachShacl(graph, { tbox: 'shop', mode: 'warn', log: () => {} });
  await ends(graph);
  const proposed = await proposeSplink(graph, { ...splink(), tboxId: 'shop' });
  const id = proposed.proposals[0].id;
  graph.close();
  const cli = fileURLToPath(new URL('../src/review-cli.js', import.meta.url));
  const queue = spawnSync(process.execPath, [cli, '--graph', file, '--clearance', 'PII', 'queue'], { encoding: 'utf8' });
  assert.equal(queue.status, 0, queue.stderr);
  assert.equal(JSON.parse(queue.stdout).proposals[0].id, id);
  const accepted = spawnSync(process.execPath, [cli, '--graph', file, '--tbox', 'shop', '--actor', 'owner', '--mode', 'warn', 'accept', id], { encoding: 'utf8' });
  assert.equal(accepted.status, 0, accepted.stderr);
  assert.equal(JSON.parse(accepted.stdout).result, 'applied');
});
