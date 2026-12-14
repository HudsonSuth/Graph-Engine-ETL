#!/usr/bin/env node
// Code-review demo (plan L9, D8/D11): read a Graph-Engine-ETL PR (or a seeded diff),
// run parallel reviewer lenses with retries, pause for a human approval of the draft,
// and post a COMMENT review only after human:whsutherland approves. Never merges.
// Posting is dry-run by default. Tests use a mock client and must not post to GitHub.
//
//   npm run demo:code-review -- --fake
//   npm run demo:code-review -- --fake --fixture seeded/all.diff
//   npm run demo:code-review -- --fake --pr 34 --dry-run
//   npm run demo:code-review -- --fake --yes          (approve the draft as the CLI subject; does not post)
//   options: --model --ollama-model --ollama-url --data --quiet --owner --repo
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback } from '../../src/llm/config.js';
import { messageText } from '../../src/agents/compiler.js';
import {
  reviewFlow, withBugCitations, runCodeReviewFlow, collectDraft, gradeSeededReview,
  makeGithubClient, makePrPostReviewTool, DEFAULT_REPO, REVIEW_POSTER, withRetries,
} from '../../src/agents/code-review.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];

export function loadFixture(rel = 'seeded/all.diff') {
  const p = rel.startsWith('/') ? rel : join(HERE, rel);
  return readFileSync(p, 'utf8');
}

export async function runCodeReview(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const owner = o.owner || DEFAULT_REPO.owner;
  const repo = o.repo || DEFAULT_REPO.repo;
  const dryRun = o.dryRun !== false; // default true
  const client = o.client || makeGithubClient({ dryRun, fetchImpl: o.fetchImpl, token: o.token, owner, repo });
  let input, source;
  if (o.diff) {
    input = String(o.diff); source = 'inline';
  } else if (o.fixture || !o.pr) {
    const rel = o.fixture || 'seeded/all.diff';
    input = loadFixture(rel); source = rel;
  } else {
    const pr = await client.fetchPullRequest({ owner, repo, number: o.pr });
    input = `Pull request ${owner}/${repo}#${pr.number}: ${pr.title}\n${pr.htmlUrl}\n\n${pr.diff || ''}`;
    source = `${owner}/${repo}#${pr.number}`;
  }

  const flow = o.flow || JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-code-review'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const subject = engine.subject(o.as || 'owner');
  let model, note = '';
  if (o.fake) {
    const { FakeChatModel, GOOD_KEY } = await import('../../test/fixtures/fake-chat-model.js');
    model = withBugCitations(new FakeChatModel({ apiKey: GOOD_KEY }));
    note = 'fake model (deterministic, no paid calls)';
  } else {
    const env = { ...process.env };
    const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: () => {} });
    const cfg = h.models();
    let modelName = o.model;
    if (!modelName) {
      const url = o.ollamaUrl || cfg.models['local-llama']?.baseURL || OLLAMA_URL;
      let tag = o.ollamaModel;
      if (!tag) {
        let tags;
        try {
          const r = await withRetries(async () => fetch(new URL('/api/tags', url), { signal: AbortSignal.timeout(5000) }));
          tags = (await r.json()).models?.map(m => m.name) || [];
        } catch { throw Object.assign(new Error(`default model unreachable: Ollama did not answer at ${url}. Start it (ollama serve), pass --ollama-url, or use --fake.`), { code: 'unreachable' }); }
        const chat = tags.filter(t => !/embed/i.test(t));
        tag = [cfg.models['local-llama']?.model, ...PREFERRED].find(t => t && chat.includes(t)) || chat[0];
        if (!tag) throw new Error(`Ollama at ${url} has no chat models. Pull one first, for example: ollama pull qwen3:8b`);
      }
      const prev = cfg.models['local-llama'] || {};
      cfg.models['local-llama'] = { ...prev, provider: 'ollama', model: tag, baseURL: url, transport: prev.transport || 'inproc' };
      if (isLoopback(url)) cfg.models['local-llama'].locality = 'local'; else delete cfg.models['local-llama'].locality;
      modelName = 'local-llama'; note = `Ollama ${tag} at ${url}`;
    }
    model = await h.getChatModel(modelName, { subject, flow, node: { id: 'reviewer' } });
  }

  const approve = (o.yes || o.approve) ? 'yes' : undefined;
  // The CLI never stamps itself as human:whsutherland.
  const approvedBy = o.approvedBy || undefined;
  if (note) log(note);
  log(`code review: ${source} · dry-run ${dryRun} · post ${!!o.post}`);
  const { result } = await runCodeReviewFlow({
    flow, model, input, subject, threadId: o.threadId || `review-${Date.now()}`,
    approve, approvedBy,
  });
  const draft = collectDraft(result, input);
  const grade = gradeSeededReview({ diff: input, review: `${draft.text}\n${input}` });
  log(`status: ${result.status}`);
  if (draft.text) log(draft.text);
  if (result.status === 'interrupted') log('paused for review approval; re-run with --yes to accept the draft (does not post).');

  let posted = { attempted: false, posted: false, dryRun: true, error: null };
  if (o.post) {
    posted.attempted = true;
    const tool = makePrPostReviewTool({
      client,
      getApproval: () => ({ approved: !!approve, approvedBy: approvedBy || (approve ? `subject:${subject.id}` : null) }),
    });
    const number = o.pr || 0;
    if (!number) {
      posted.error = 'post needs --pr';
      log(posted.error);
    } else {
      const out = await tool.invoke({ owner, repo, number, body: draft.text || input.slice(0, 2000) });
      posted.output = out;
      posted.dryRun = /dry-run/.test(String(out)) || dryRun;
      posted.posted = /^posted review/.test(String(out));
      log(out);
    }
  }
  return {
    status: result.status,
    source,
    draft: draft.text,
    bugs: draft.bugs.length ? draft.bugs : grade.got,
    grade,
    interrupts: result.interrupts,
    posted,
    result,
  };
}

export async function runSeededEvals({ dir = HERE, fake = true, quiet = true } = {}) {
  const lines = readFileSync(join(dir, 'eval.jsonl'), 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
  const cases = lines.map(l => JSON.parse(l));
  const results = [];
  for (const kase of cases) {
    const diff = loadFixture(kase.diff);
    const r = await runCodeReview({ fake, diff, fixture: null, quiet, yes: true, approvedBy: 'subject:owner', threadId: `eval-${kase.id}` });
    const grade = gradeSeededReview({ diff, review: `${r.draft}\n${diff}`, expected: kase.expect?.bugs });
    // The draft must cite the bugs (withBugCitations). Using diff alone would make the grader a tautology.
    const cited = gradeSeededReview({ diff, review: r.draft, expected: kase.expect?.bugs });
    results.push({ id: kase.id, pass: cited.pass, ...cited, status: r.status });
  }
  const pass = results.filter(x => x.pass).length;
  return { pass, fail: results.length - pass, results };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isMain) {
  const { values } = parseArgs({
    options: {
      fake: { type: 'boolean' }, yes: { type: 'boolean' }, approve: { type: 'boolean' },
      post: { type: 'boolean' }, 'dry-run': { type: 'boolean', default: true },
      pr: { type: 'string' }, fixture: { type: 'string' }, owner: { type: 'string' }, repo: { type: 'string' },
      model: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' },
      data: { type: 'string' }, quiet: { type: 'boolean' }, 'approved-by': { type: 'string' },
    },
  });
  runCodeReview({
    fake: values.fake, yes: values.yes || values.approve, post: values.post,
    dryRun: values['dry-run'] !== false, pr: values.pr ? Number(values.pr) : undefined,
    fixture: values.fixture, owner: values.owner, repo: values.repo,
    model: values.model, ollamaModel: values['ollama-model'], ollamaUrl: values['ollama-url'],
    data: values.data, quiet: values.quiet, approvedBy: values['approved-by'],
  }).then(r => process.exit(r.status === 'completed' || r.status === 'interrupted' ? 0 : 1))
    .catch(e => { console.error(e.message || e); process.exit(e.code === 'unreachable' ? 2 : 1); });
}
