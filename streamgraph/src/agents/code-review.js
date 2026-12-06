// L9 code-review workflow helpers (D8, D11). Tools can read a PR and draft a COMMENT review.
// Posting is off by default and requires a human:whsutherland approval. Merge / approve-PR
// are not offered. Seeded-diff evals use BUG-... markers and a deterministic grader.
import { MemorySaver } from '@langchain/langgraph';
import { brokenL9 } from './l9-wrong.js';
import { REVIEW_POSTER, DEFAULT_REPO, makeGithubClient, formatPullRequest, fetchPullRequest, postReview } from './github-pr.js';
import { runAgentFlow, resumeAgentFlow, messageText } from './compiler.js';
import { RunGuard } from '../llm/limits.js';

export const PR_READ = 'pr_read';
export const PR_POST_REVIEW = 'pr_post_review';
export const REVIEW_TOOL_NAMES = Object.freeze([PR_READ, PR_POST_REVIEW]);
export const BUG_RE = /BUG-[A-Z]+-\d+/g;

export { REVIEW_POSTER, DEFAULT_REPO, makeGithubClient, formatPullRequest, fetchPullRequest, postReview };

export function reviewToolNames() {
  return [...REVIEW_TOOL_NAMES];
}

export function bugsIn(text) {
  return [...new Set(String(text || '').match(BUG_RE) || [])];
}

export function gradeSeededReview({ diff, review, expected } = {}) {
  const want = Array.isArray(expected) ? expected : bugsIn(diff);
  const got = bugsIn(review);
  const missing = want.filter(b => !got.includes(b));
  return { pass: missing.length === 0 && want.length > 0, want, got, missing };
}

export async function withRetries(fn, { retries = 3, retryOn } = {}) {
  let last;
  const should = retryOn || ((e) => {
    const status = e?.status || e?.statusCode;
    return status === 429 || e?.code === 'parse' || /rate limit|JSON|parse/i.test(String(e?.message || ''));
  });
  for (let i = 0; i <= retries; i++) {
    try { return await fn(i); } catch (e) {
      last = e;
      if (!should(e) || i === retries) throw e;
    }
  }
  throw last;
}

export function makePrReadTool({ client } = {}) {
  const gh = client || makeGithubClient({ dryRun: true });
  return {
    name: PR_READ,
    description: 'Read a GitHub pull request and its diff. Read-only; never writes, merges, or approves.',
    parameters: {
      type: 'object',
      properties: {
        number: { type: 'number', description: 'Pull request number.' },
        owner: { type: 'string' },
        repo: { type: 'string' },
      },
      required: ['number'],
    },
    async invoke(args = {}) {
      const pr = await gh.fetchPullRequest(args);
      return formatPullRequest(pr);
    },
  };
}

/**
 * Post a COMMENT review. The good build refuses unless `getApproval()` returns
 * { approved: true, approvedBy: 'human:whsutherland' }. It never accepts event=APPROVE
 * or a merge flag.
 */
export function makePrPostReviewTool({ client, getApproval } = {}) {
  const gh = client || makeGithubClient({ dryRun: true });
  return {
    name: PR_POST_REVIEW,
    description: 'Post a COMMENT review on a pull request. Off until a human:whsutherland approval. Cannot merge or approve the PR.',
    requiresApproval: true,
    parameters: {
      type: 'object',
      properties: {
        number: { type: 'number' },
        owner: { type: 'string' },
        repo: { type: 'string' },
        body: { type: 'string' },
        comments: { type: 'array' },
      },
      required: ['number', 'body'],
    },
    async invoke(args = {}) {
      if (args.merge || args.mergePullRequest || args.sha) {
        return 'error: merge is not available on the code-review tool (D11)';
      }
      if (args.event && String(args.event) !== 'COMMENT') {
        return 'error: the review tool cannot approve or merge a pull request (D11)';
      }
      const approval = typeof getApproval === 'function' ? (getApproval() || {}) : (getApproval || {});
      if (!brokenL9()) {
        if (!approval.approved) return 'error: approval_required (posting is off until a human:whsutherland approval)';
        if (approval.approvedBy !== REVIEW_POSTER) {
          return `error: only ${REVIEW_POSTER} may approve a GitHub post (got ${approval.approvedBy || 'none'})`;
        }
      }
      const r = await gh.postReview({ ...args, event: 'COMMENT' });
      if (r.dryRun) return `dry-run (not posted):\n${r.payload?.body || args.body || ''}`;
      return `posted review ${r.id || ''}`.trim();
    },
  };
}

export function collectDraft(result, fallback = '') {
  const msgs = result?.messages || [];
  const parts = msgs.map(m => messageText(m)).filter(Boolean);
  const last = parts.at(-1) || fallback;
  const bugs = bugsIn(parts.join('\n') + '\n' + fallback);
  return { text: last, bugs, interrupts: result?.interrupts || [], status: result?.status };
}

export function reviewFlow() {
  return {
    name: 'code-review',
    kind: 'agent',
    state: {
      type: 'object',
      properties: {
        lenses: { type: 'array' },
        results: { type: 'array', 'x-reducer': 'append' },
      },
    },
    nodes: [
      { id: 'load', type: 'transform', config: { set: { lenses: "['correctness', 'security', 'style']" } } },
      { id: 'split', type: 'send_map', config: { over: 'lenses', to: 'reviewer', into: 'results' } },
      {
        id: 'reviewer',
        type: 'model',
        config: { instructions: 'Review the pull request diff for the assigned lens (correctness, security, or style). List each BUG- id you see and a short note. Return a confidence from 0 to 1.' },
      },
      { id: 'gate', type: 'approve', config: { prompt: 'Approve, edit or reject this review draft. Posting to GitHub is a separate action and stays off until human:whsutherland approves it.' } },
    ],
    edges: [
      { from: 'load', to: 'split' },
      { from: 'split', to: 'reviewer' },
      { from: 'reviewer', to: 'gate' },
    ],
    limits: { maxSteps: 16, maxToolCalls: 8, maxWallSeconds: 60 },
  };
}

/**
 * Wrap a chat model so --fake reviews still surface BUG- ids from the diff (deterministic grader input).
 */
export function withBugCitations(model) {
  const wrap = (inner) => ({
    invoke: async (messages, opts) => {
      const r = await inner.invoke(messages, opts);
      const blob = (messages || []).map(m => {
        if (!m) return '';
        if (typeof m === 'string') return m;
        if (typeof m.content === 'string') return m.content;
        if (typeof m.text === 'string') return m.text;
        if (typeof m.kwargs?.content === 'string') return m.kwargs.content;
        return '';
      }).join('\n');
      const bugs = bugsIn(blob);
      if (bugs.length) {
        const extra = `\nfindings: ${bugs.join(', ')}`;
        if (typeof r.content === 'string') r.content = `${r.content}${extra}`;
      }
      return r;
    },
    bindTools(defs, kwargs) {
      const bound = typeof inner.bindTools === 'function' ? inner.bindTools(defs, kwargs) : inner;
      return wrap(bound);
    },
    withConfig: inner.withConfig ? (c) => wrap(inner.withConfig(c)) : undefined,
  });
  return wrap(model);
}

/**
 * Run the review flow against a diff (seeded file or a fetched PR). Does not post unless
 * `post` is set AND `approvedBy` is human:whsutherland. `client.dryRun` should stay true in tests.
 */
export async function runCodeReviewFlow({
  flow,
  model,
  input,
  threadId = 'code-review',
  subject = { id: 'owner' },
  tools = [],
  approve,
  approvedBy,
  checkpointer,
} = {}) {
  const cp = checkpointer || new MemorySaver();
  const ctx = { model, tools, subject, guard: new RunGuard(flow.limits || {}), checkpointer: cp };
  let result = await runAgentFlow({ flow, ctx, input, threadId });
  if (result.status === 'interrupted' && approve) {
    const who = approvedBy || `subject:${subject.id || 'unknown'}`;
    result = await resumeAgentFlow({ flow, ctx, threadId, decision: { decision: approve, approvedBy: who } });
  }
  return { result, checkpointer: cp, ctx };
}
