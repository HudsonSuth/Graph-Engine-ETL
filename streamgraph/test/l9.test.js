// Plan L9 (PLAN-LANGCHAIN-LANGGRAPH.md §16 A9.1–A9.3, D8/D11): remaining observability/eval
// acceptance, L3–L8 golden cases, seeded-bug diffs, and the code-review approvals demo.
// Posting is tested with a mock client only. The live path is read-only / dry-run.
// The other agent's traces, schedules and original six golden cases stay in place.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GOOD_KEY, FakeChatModel } from './fixtures/fake-chat-model.js';
import { runEvalSuite } from '../src/agents/eval.js';
import { maybeSendLangSmith } from '../src/agents/trace.js';
import {
  REVIEW_POSTER, DEFAULT_REPO, makeGithubClient, fetchPullRequest, postReview,
  reviewToolNames, makePrReadTool, makePrPostReviewTool, gradeSeededReview, bugsIn,
  withRetries, reviewFlow,
} from '../src/agents/code-review.js';
import { runCodeReview, runSeededEvals, loadFixture } from '../demo/code-review/run.mjs';
import { validateFlow } from '../src/flow.js';

process.env.FAKE_KEY = GOOD_KEY;

const KEY = 'sk-test-LANGSMITHKEY0123456789abcd';
const cases = JSON.parse(readFileSync(fileURLToPath(new URL('./fixtures/agent-eval/cases.json', import.meta.url)), 'utf8')).cases;

test('A9.1 with tracing off, no request goes to *.langchain.com', async () => {
  const fetched = [];
  const fetchImpl = async (url, init = {}) => {
    fetched.push({ url: String(url?.href || url), method: init.method || 'GET' });
    return new Response('{}', { status: 200 });
  };
  const r = await maybeSendLangSmith({
    enabled: false, apiKey: KEY, exportAllowed: true, prompt: 'hello-a91',
    trace: { id: 't1', flow: 'demo', status: 'completed', nodes: [] },
    fetchImpl,
  });
  assert.equal(r.hosted, 'off');
  assert.equal(fetched.filter(f => /\.langchain\.com/i.test(f.url)).length, 0);
  assert.equal(fetched.length, 0);
});

test('A9.2 with hosted tracing on, masked fields never appear in the trace payload', async () => {
  const fetched = [];
  const fetchImpl = async (url, init = {}) => {
    fetched.push({ url: String(url?.href || url), method: init.method || 'GET', body: init.body, headers: init.headers });
    return new Response('{}', { status: 200 });
  };
  const phrase = 'secret-prompt-must-stay-masked';
  const r = await maybeSendLangSmith({
    enabled: true, apiKey: KEY, exportAllowed: true, prompt: phrase,
    trace: { id: 't2', flow: 'demo', status: 'completed', threadId: 'a92', nodes: [{ node: 'writer' }] },
    fetchImpl,
  });
  assert.equal(r.hosted, 'sent');
  assert.equal(fetched.length, 1);
  assert.match(fetched[0].url, /\.langchain\.com/);
  const raw = fetched[0].body;
  assert.equal(raw.includes(phrase), false, raw);
  assert.equal(raw.includes(KEY), false);
  const body = JSON.parse(raw);
  assert.deepEqual(body.inputs, {});
});

test('A9.3 eval scores are reproducible with the fake model, including the original six cases', async () => {
  const model = () => new FakeChatModel({ toolCalling: true, apiKey: GOOD_KEY });
  const a = await runEvalSuite(cases, { model: model() });
  const b = await runEvalSuite(cases, { model: model() });
  assert.equal(a.fail, 0, JSON.stringify(a.results.filter(r => !r.pass), null, 2));
  assert.equal(b.fail, 0);
  assert.deepEqual(a.results.map(r => [r.id, r.pass, r.status]), b.results.map(r => [r.id, r.pass, r.status]));
  const ids = a.results.map(r => r.id);
  for (const id of ['echo', 'approve-pauses', 'tool-choice', 'retrieve-before-model', 'export-denied', 'stop-max-steps']) {
    assert.ok(ids.includes(id), id);
    assert.equal(a.results.find(r => r.id === id).pass, true, id);
  }
  for (const id of ['max-visits', 'fan-out', 'abac-retrieval', 'injection-blocked', 'handoff-cap', 'exec-gating']) {
    assert.equal(a.results.find(r => r.id === id)?.pass, true, JSON.stringify(a.results.find(r => r.id === id), null, 2));
  }
});

test('seeded-bug diffs are cited by the fake review and the grader fails a miss', async () => {
  const summary = await runSeededEvals({ fake: true, quiet: true });
  assert.equal(summary.fail, 0, JSON.stringify(summary.results, null, 2));
  assert.ok(summary.pass >= 4);
  const miss = gradeSeededReview({ diff: loadFixture('seeded/BUG-SQL-1.diff'), review: 'looks fine', expected: ['BUG-SQL-1'] });
  assert.equal(miss.pass, false);
  assert.deepEqual(miss.missing, ['BUG-SQL-1']);
});

test('the code-review tool has no merge or approve-PR capability', () => {
  assert.deepEqual(reviewToolNames(), ['pr_read', 'pr_post_review']);
  const client = makeGithubClient({ dryRun: true });
  assert.equal(typeof client.fetchPullRequest, 'function');
  assert.equal(typeof client.postReview, 'function');
  assert.equal(typeof client.mergePullRequest, 'undefined');
  assert.equal(typeof client.approvePullRequest, 'undefined');
  assert.ok(!('mergePullRequest' in client));
  assert.ok(!('approvePullRequest' in client));
  assert.equal(typeof fetchPullRequest, 'function');
  assert.equal(typeof postReview, 'function');
  assert.doesNotMatch(reviewToolNames().join(','), /merge/i);
  assert.deepEqual(validateFlow(reviewFlow()), []);
});

test('posting a review requires a human:whsutherland approval and stays dry-run', async () => {
  const posts = [];
  const fetchImpl = async (url, init = {}) => {
    posts.push({ url: String(url), method: init.method || 'GET', body: init.body });
    return new Response(JSON.stringify({ id: 1 }), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  const client = makeGithubClient({ dryRun: true, fetchImpl });
  const tool = makePrPostReviewTool({ client, getApproval: () => ({}) });
  const denied = await tool.invoke({ number: 34, body: 'draft comment' });
  assert.match(denied, /approval_required/);
  assert.equal(posts.length, 0, 'no HTTP call when approval is missing');

  const wrongActor = makePrPostReviewTool({ client, getApproval: () => ({ approved: true, approvedBy: 'subject:owner' }) });
  const refused = await wrongActor.invoke({ number: 34, body: 'draft comment' });
  assert.match(refused, /human:whsutherland/);
  assert.equal(posts.length, 0);

  const allowed = makePrPostReviewTool({
    client,
    getApproval: () => ({ approved: true, approvedBy: REVIEW_POSTER }),
  });
  const out = await allowed.invoke({ number: 34, body: 'draft comment' });
  assert.match(out, /dry-run \(not posted\)/);
  assert.equal(posts.length, 0, 'dry-run must not POST even after approval');

  const mergeAttempt = await allowed.invoke({ number: 34, body: 'x', event: 'APPROVE' });
  assert.match(mergeAttempt, /cannot approve or merge/);
  const mergeFlag = await allowed.invoke({ number: 34, body: 'x', merge: true });
  assert.match(mergeFlag, /merge is not available/);
  assert.equal(posts.length, 0);
});

test('the code-review demo runs offline with --fake and does not post', async () => {
  const posts = [];
  const fetchImpl = async (url, init = {}) => {
    posts.push({ url: String(url), method: init.method || 'GET' });
    throw new Error('demo --fake must not call GitHub');
  };
  const r = await runCodeReview({
    fake: true, quiet: true, fixture: 'seeded/all.diff',
    fetchImpl, dryRun: true, threadId: 'demo-fake-1',
  });
  assert.equal(r.status, 'interrupted', r.status);
  assert.ok(r.bugs.includes('BUG-SQL-1') && r.bugs.includes('BUG-OFFBY-2') && r.bugs.includes('BUG-AUTHZ-3'), r.bugs);
  assert.equal(r.posted.attempted, false);
  assert.equal(posts.length, 0);

  const approved = await runCodeReview({
    fake: true, quiet: true, fixture: 'seeded/BUG-SQL-1.diff',
    yes: true, approvedBy: 'subject:owner', fetchImpl, dryRun: true, threadId: 'demo-fake-2',
  });
  assert.equal(approved.status, 'completed', approved.status);
  assert.ok(approved.draft.includes('BUG-SQL-1'), approved.draft);
  assert.equal(approved.posted.attempted, false);

  const noPost = await runCodeReview({
    fake: true, quiet: true, fixture: 'seeded/BUG-SQL-1.diff', pr: 34,
    yes: true, post: true, approvedBy: 'subject:owner', fetchImpl, dryRun: true, threadId: 'demo-fake-3',
  });
  assert.equal(noPost.posted.attempted, true);
  assert.equal(noPost.posted.posted, false);
  assert.match(noPost.posted.output || '', /human:whsutherland/);
  assert.equal(posts.length, 0);
});

test('withRetries retries rate limits and parse errors, then gives up', async () => {
  let n = 0;
  const ok = await withRetries(async () => { n++; if (n < 3) { const e = new Error('rate limit'); e.status = 429; throw e; } return 'ok'; }, { retries: 4 });
  assert.equal(ok, 'ok');
  assert.equal(n, 3);
  n = 0;
  await assert.rejects(() => withRetries(async () => { n++; const e = new Error('bad JSON'); e.code = 'parse'; throw e; }, { retries: 2 }), /bad JSON/);
  assert.equal(n, 3);
});

test('live path is read-only dry-run against a real Graph-Engine-ETL PR', { timeout: 30000 }, async (t) => {
  const calls = [];
  const real = globalThis.fetch;
  const spy = async (url, init = {}) => {
    calls.push({ url: String(url), method: (init.method || 'GET').toUpperCase() });
    return real(url, init);
  };
  let pr;
  try {
    pr = await fetchPullRequest({ ...DEFAULT_REPO, number: 34, fetchImpl: spy });
  } catch (e) {
    if (e.status === 403 || e.status === 429 || /fetch failed|ENOTFOUND|network|HTTP/.test(e.message || '')) {
      t.skip(`read-only GitHub fetch unavailable: ${e.message}`);
      return;
    }
    throw e;
  }
  if (!pr?.number) { t.skip('read-only GitHub fetch returned no PR'); return; }
  assert.equal(pr.number, 34);
  assert.ok(pr.title, 'expected a title from the real PR');
  if (!pr.diff && !(pr.files && pr.files.length)) {
    t.skip('read-only GitHub fetch returned the PR without a diff or file list');
    return;
  }
  assert.ok(calls.every(c => c.method === 'GET'), JSON.stringify(calls));
  assert.ok(!calls.some(c => c.method === 'POST' || c.method === 'PUT' || c.method === 'PATCH' || c.method === 'DELETE'));

  const client = makeGithubClient({ dryRun: true, fetchImpl: spy });
  const tool = makePrPostReviewTool({
    client,
    getApproval: () => ({ approved: true, approvedBy: REVIEW_POSTER }),
  });
  const out = await tool.invoke({ number: 34, body: 'dry-run review; must not be posted' });
  assert.match(out, /dry-run \(not posted\)/);
  assert.ok(!calls.some(c => c.method !== 'GET'), 'dry-run must not write to GitHub: ' + JSON.stringify(calls.filter(c => c.method !== 'GET')));
});

test('pr_read uses GET only', async () => {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url: String(url), method: (init.method || 'GET').toUpperCase() });
    const u = String(url);
    if (u.includes('/files')) return new Response(JSON.stringify([{ filename: 'a.js', status: 'modified', patch: '+x' }]), { status: 200, headers: { 'content-type': 'application/json' } });
    if ((init.headers && String(init.headers.accept || '').includes('diff')) || (init.headers?.accept || '').includes('diff')) {
      return new Response('diff --git a/a.js b/a.js\n+x', { status: 200 });
    }
    return new Response(JSON.stringify({ number: 1, title: 'demo', html_url: 'https://example', head: { ref: 'h' }, base: { ref: 'main' }, body: '' }), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  const tool = makePrReadTool({ client: makeGithubClient({ dryRun: true, fetchImpl }) });
  const text = await tool.invoke({ number: 1, owner: 'HudsonSuth', repo: 'Graph-Engine-ETL' });
  assert.match(text, /#1 demo/);
  assert.ok(calls.every(c => c.method === 'GET'));
});
