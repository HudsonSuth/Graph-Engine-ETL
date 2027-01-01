import './local-defaults.js';
// Drafts are a copy-on-write overlay. Live stays unchanged until approval.
// DRAFT_MERGE_IMPL=wrong writes edits to live and skips conflicts.
// test/wrong-drafts.test.js requires this file to fail in that mode.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStore } from '../src/graph.js';
import { compilePolicy, REDACTED } from '../src/markings.js';
import {
  approveDraft, createDraft, detectConflicts, draftDiff, draftGraphView, editDraft,
  overlayStore, rejectDraft, resolveConflict, submitDraft,
} from '../src/drafts.js';
import { startServer } from '../src/app.js';
import { attachShacl } from '../src/shacl/gate.js';
import { runPatternQuery } from '../src/pattern-query/index.js';

const analyst = { id: 'analyst', role: 'analyst' };
const owner = { id: 'owner', role: 'admin' };
const viewer = { id: 'viewer', role: 'viewer' };

async function shopGraph() {
  const graph = new GraphStore();
  graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada', email: 'ada-secret@example.com', city: 'London' });
  graph.upsertNode('Customer:bea', 'Customer', 'bea', { name: 'Bea', city: 'York' });
  graph.upsertNode('Order:o1', 'Order', 'o1', { total: 9 });
  return graph;
}

test('draft isolation: live is unchanged until approved', async () => {
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'city-fix', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { city: 'Leeds' } }, { actor: 'analyst', subject: analyst });
  assert.equal(graph.getNode('Customer:ada').props.city, 'London');
  const overlay = overlayStore(graph, draft.id);
  assert.equal(overlay.getNode('Customer:ada').props.city, 'Leeds');
  assert.equal(graph.query('(c:Customer {city:"Leeds"})').length, 0);
  assert.equal(overlay.query('(c:Customer {city:"Leeds"})').length, 1);
  const cypher = await runPatternQuery(overlay, 'MATCH (c:Customer) WHERE c.city = "Leeds" RETURN c');
  assert.equal(cypher.rowCount, 1);
  const liveCypher = await runPatternQuery(graph, 'MATCH (c:Customer) WHERE c.city = "Leeds" RETURN c');
  assert.equal(liveCypher.rowCount, 0);
  const view = draftGraphView(graph, draft.id, { view: 'draft' });
  assert.equal(view.nodes.find(n => n.id === 'Customer:ada').draft, 'changed');
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  assert.equal(graph.getNode('Customer:ada').props.city, 'London');
  graph.close();
});

test('atomic apply writes the change set and provenance to the change log', async () => {
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'apply-all', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { city: 'Leeds' } }, { actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'upsert', label: 'Customer', key: 'cy', properties: { name: 'Cy' } }, { actor: 'analyst', subject: analyst });
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  const before = graph.maxSeq();
  const result = await approveDraft(graph, draft.id, { actor: 'owner', subject: owner, comment: 'looks right' });
  assert.equal(result.draft.status, 'approved');
  assert.equal(graph.getNode('Customer:ada').props.city, 'Leeds');
  assert.equal(graph.getNode('Customer:cy').props.name, 'Cy');
  const logged = graph.changesAfter(before);
  assert.ok(logged.length >= 2);
  assert.equal(logged[0].data.approval.draftedBy, 'analyst');
  assert.equal(logged[0].data.approval.approvedBy, 'owner');
  assert.equal(logged[0].data.approval.comment, 'looks right');
  graph.close();
});

test('partial approve applies only the selected changes', async () => {
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'partial', actor: 'analyst', subject: analyst });
  const a = await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { city: 'Leeds' } }, { actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:bea', properties: { city: 'Hull' } }, { actor: 'analyst', subject: analyst });
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  const result = await approveDraft(graph, draft.id, { actor: 'owner', subject: owner, changeIds: [a.op.seq], comment: 'ada only' });
  assert.equal(result.remaining, 1);
  assert.equal(graph.getNode('Customer:ada').props.city, 'Leeds');
  assert.equal(graph.getNode('Customer:bea').props.city, 'York');
  graph.close();
});

test('reject leaves live untouched', async () => {
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'nope', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'delete', id: 'Customer:bea' }, { actor: 'analyst', subject: analyst });
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  const result = await rejectDraft(graph, draft.id, { actor: 'owner', subject: owner, comment: 'keep Bea' });
  assert.equal(result.draft.status, 'rejected');
  assert.ok(graph.getNode('Customer:bea'));
  graph.close();
});

test('conflict detection blocks approval until rebase', async () => {
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'conflict', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { city: 'Leeds' } }, { actor: 'analyst', subject: analyst });
  graph.upsertNode('Customer:ada', 'Customer', 'ada', { city: 'Bath' });
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  const conflicts = detectConflicts(graph, draft.id);
  assert.ok(conflicts.some(c => !c.resolved && c.entityId === 'Customer:ada'));
  await assert.rejects(() => approveDraft(graph, draft.id, { actor: 'owner', subject: owner, comment: 'go' }), /conflict/i);
  assert.equal(graph.getNode('Customer:ada').props.city, 'Bath');
  const open = conflicts.find(c => !c.resolved);
  await resolveConflict(graph, draft.id, { conflictId: open.id, choice: 'mine', actor: 'owner', subject: owner });
  const approved = await approveDraft(graph, draft.id, { actor: 'owner', subject: owner, comment: 'rebased' });
  assert.equal(approved.draft.status, 'approved');
  assert.equal(graph.getNode('Customer:ada').props.city, 'Leeds');
  graph.close();
});

test('separation of duties: a drafter cannot approve their own draft', async () => {
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'own', actor: 'owner', subject: owner });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { city: 'Leeds' } }, { actor: 'owner', subject: owner });
  await submitDraft(graph, draft.id, { actor: 'owner', subject: owner });
  await assert.rejects(() => approveDraft(graph, draft.id, { actor: 'owner', subject: owner, comment: 'self' }), /own draft/);
  assert.equal(graph.getNode('Customer:ada').props.city, 'London');
  graph.close();
});

test('viewers cannot create drafts and analysts cannot approve', async () => {
  const graph = await shopGraph();
  await assert.rejects(() => createDraft(graph, { name: 'no', actor: 'viewer', subject: viewer }), /editors/);
  const draft = await createDraft(graph, { name: 'yes', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { city: 'Leeds' } }, { actor: 'analyst', subject: analyst });
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  await assert.rejects(() => approveDraft(graph, draft.id, { actor: 'analyst', subject: analyst, comment: 'no' }), /approvers/);
  graph.close();
});

test('masking in diffs hides marked objects and redacts marked properties', async () => {
  const graph = await shopGraph();
  graph.markings = compilePolicy({ clearance: 'PUBLIC', properties: { 'Customer.email': 'PII' }, types: { Order: 'PII' } });
  const draft = await createDraft(graph, { name: 'mask', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Customer:ada', properties: { email: 'new-secret@example.com', city: 'Leeds' } }, { actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'node', op: 'set', id: 'Order:o1', properties: { total: 12 } }, { actor: 'analyst', subject: analyst });
  const diff = draftDiff(graph, draft.id);
  const ada = diff.changed.find(row => row.id === 'Customer:ada');
  assert.ok(ada);
  const email = ada.properties.find(p => p.property === 'email');
  assert.equal(email.from, REDACTED);
  assert.equal(email.to, REDACTED);
  assert.equal(diff.changed.some(row => row.id === 'Order:o1'), false);
  const view = draftGraphView(graph, draft.id);
  assert.equal(view.nodes.some(n => n.id === 'Order:o1'), false);
  assert.equal(view.nodes.find(n => n.id === 'Customer:ada').props.email, REDACTED);
  graph.close();
});

test('merge and split stay in the draft until approval', async () => {
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const graph = await shopGraph();
  const draft = await createDraft(graph, { name: 'match', actor: 'analyst', subject: analyst });
  await editDraft(graph, draft.id, { kind: 'merge', op: 'upsert', survivorId: 'Customer:ada', absorbedId: 'Customer:bea', linkType: 'SAME_AS' }, { actor: 'analyst', subject: analyst });
  assert.equal(graph.edges().some(e => e.type === 'SAME_AS'), false);
  assert.equal(overlayStore(graph, draft.id).edges().some(e => e.type === 'SAME_AS'), true);
  await submitDraft(graph, draft.id, { actor: 'analyst', subject: analyst });
  await approveDraft(graph, draft.id, { actor: 'owner', subject: owner, comment: 'same person' });
  assert.equal(graph.edges().some(e => e.type === 'SAME_AS'), true);
  graph.close();
});

const dir = mkdtempSync(join(tmpdir(), 'sg-drafts-'));
const S = await startServer({ port: 0, dataDir: join(dir, 'data'), tbox: 'shop', log: null });
after(async () => { await S.close(); });

test('HTTP draft routes keep live unchanged and honor test-as roles', async () => {
  await attachShacl(S.app.graph, { tbox: 'shop', mode: 'off', log: () => {} });
  S.app.graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada', email: 'ada@example.com' });
  const base = `http://127.0.0.1:${S.app.port}`;
  const post = async (path, body, as) => {
    const r = await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json', ...(as ? { 'x-sg-as': as } : {}) }, body: JSON.stringify(body) });
    return { status: r.status, body: await r.json() };
  };
  const deniedCreate = await post('/api/studio/drafts', { name: 'viewer-cannot' }, 'analyst');
  assert.equal(deniedCreate.status, 403);
  const assigned = await post('/api/studio/access/datasets', { userId: 'analyst', dataset: '*', role: 'editor' });
  assert.equal(assigned.status, 200);
  const created = await post('/api/studio/drafts', { name: 'http-draft' }, 'analyst');
  assert.equal(created.status, 200);
  const id = created.body.draft.id;
  const edited = await post('/api/studio/drafts/edit', { draftId: id, kind: 'node', op: 'set', id: 'Customer:ada', properties: { name: 'Ada Lovelace' } }, 'analyst');
  assert.equal(edited.status, 200);
  assert.equal(S.app.graph.getNode('Customer:ada').props.name, 'Ada');
  const overlay = await (await fetch(`${base}/api/studio/apps/object?type=Customer&id=ada&draft=${id}`)).json();
  assert.equal(overlay.object.properties.name, 'Ada Lovelace');
  const liveQuery = await post('/api/query', { cypher: 'MATCH (c:Customer) WHERE c.name = "Ada Lovelace" RETURN c' });
  assert.equal(liveQuery.body.rowCount, 0);
  const draftQuery = await post('/api/query', { cypher: 'MATCH (c:Customer) WHERE c.name = "Ada Lovelace" RETURN c', draft: id });
  assert.equal(draftQuery.body.rowCount, 1);
  const draftAsk = await post('/api/studio/ask', { question: { entity: 'Customer', filters: [{ field: 'name', op: 'is', value: 'Ada Lovelace' }] }, draft: id });
  assert.equal(draftAsk.status, 200);
  assert.equal(draftAsk.body.count, 1);
  const liveAsk = await post('/api/studio/ask', { question: { entity: 'Customer', filters: [{ field: 'name', op: 'is', value: 'Ada Lovelace' }] } });
  assert.equal(liveAsk.body.count, 0);
  await post('/api/studio/drafts/submit', { draftId: id }, 'analyst');
  process.env.STREAMGRAPH_DRAFT_SELF_APPROVE = '0';
  const denied = await post('/api/studio/drafts/approve', { draftId: id, comment: 'no' }, 'analyst');
  assert.equal(denied.status, 403);
  const approved = await post('/api/studio/drafts/approve', { draftId: id, comment: 'ok' });
  assert.equal(approved.status, 200);
  assert.equal(S.app.graph.getNode('Customer:ada').props.name, 'Ada Lovelace');
});
