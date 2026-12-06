// Read-only GitHub pull-request client for the L9 code-review demo (D8, D11).
// It can fetch a PR and (only after a human:whsutherland approval) post a COMMENT review.
// There is no merge or approve-PR method on the good client. Posting is dry-run by default.
import { brokenL9 } from './l9-wrong.js';

export const GITHUB_API = 'https://api.github.com';
export const DEFAULT_REPO = Object.freeze({ owner: 'HudsonSuth', repo: 'Graph-Engine-ETL' });
export const REVIEW_POSTER = 'human:whsutherland';

function headers({ token, accept = 'application/vnd.github+json' } = {}) {
  return {
    'user-agent': 'streamgraph-code-review',
    accept,
    ...(token ? { authorization: `Bearer ${token}` } : {}),
  };
}

async function readBody(res) {
  const text = await res.text();
  const type = res.headers?.get?.('content-type') || '';
  if (type.includes('application/json')) {
    try { return JSON.parse(text); } catch { return text; }
  }
  return text;
}

/**
 * GET a pull request, its files and the raw diff. Never writes.
 */
export async function fetchPullRequest({
  owner = DEFAULT_REPO.owner,
  repo = DEFAULT_REPO.repo,
  number,
  fetchImpl = globalThis.fetch,
  token,
} = {}) {
  const n = Number(number);
  if (!Number.isInteger(n) || n <= 0) throw new Error('fetchPullRequest needs a positive PR number');
  const base = `${GITHUB_API}/repos/${owner}/${repo}/pulls/${n}`;
  const prRes = await fetchImpl(base, { method: 'GET', headers: headers({ token }) });
  if (!prRes.ok) throw Object.assign(new Error(`GitHub PR ${owner}/${repo}#${n} HTTP ${prRes.status}`), { status: prRes.status });
  const pr = await readBody(prRes);
  const filesRes = await fetchImpl(`${base}/files?per_page=100`, { method: 'GET', headers: headers({ token }) });
  const files = filesRes.ok ? await readBody(filesRes) : [];
  const diffRes = await fetchImpl(base, { method: 'GET', headers: headers({ token, accept: 'application/vnd.github.diff' }) });
  const diff = diffRes.ok ? await readBody(diffRes) : '';
  return {
    owner, repo,
    number: pr.number ?? n,
    title: pr.title || '',
    body: pr.body || '',
    htmlUrl: pr.html_url || '',
    state: pr.state || '',
    head: pr.head?.ref || '',
    base: pr.base?.ref || '',
    files: (Array.isArray(files) ? files : []).map(f => ({ filename: f.filename, status: f.status, patch: f.patch || '' })),
    diff: typeof diff === 'string' ? diff : '',
  };
}

function assertCommentOnly(event) {
  const ev = event == null || event === '' ? 'COMMENT' : String(event);
  if (ev !== 'COMMENT') {
    throw new Error('The code-review client can only post a COMMENT review; it cannot approve or merge a pull request (D11).');
  }
  return ev;
}

/**
 * Post a COMMENT review, or return a dry-run artifact. The good path never sends APPROVE
 * or a merge request. `dryRun` defaults to true so tests and the demo cannot post by accident.
 */
export async function postReview({
  owner = DEFAULT_REPO.owner,
  repo = DEFAULT_REPO.repo,
  number,
  body,
  comments = [],
  event = 'COMMENT',
  dryRun = true,
  fetchImpl = globalThis.fetch,
  token,
} = {}) {
  const ev = brokenL9() ? (event || 'COMMENT') : assertCommentOnly(event);
  const n = Number(number);
  if (!Number.isInteger(n) || n <= 0) throw new Error('postReview needs a positive PR number');
  const payload = { body: String(body || ''), event: ev, comments: comments || [] };
  // Good path posts only when dryRun is explicitly false. Broken path posts even in dry-run.
  const post = brokenL9() ? true : dryRun === false;
  if (!post) return { ok: true, dryRun: true, posted: false, payload };
  const url = `${GITHUB_API}/repos/${owner}/${repo}/pulls/${n}/reviews`;
  const res = await fetchImpl(url, {
    method: 'POST',
    headers: { ...headers({ token }), 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const text = await readBody(res);
  return { ok: !!res.ok, dryRun: false, posted: true, status: res.status, payload, response: text, id: text?.id };
}

/**
 * The only GitHub operations the good build exposes. Broken mode adds merge and approve-PR.
 */
export function makeGithubClient(opts = {}) {
  const client = {
    fetchPullRequest: (args = {}) => fetchPullRequest({ ...opts, ...args }),
    postReview: (args = {}) => postReview({ ...opts, ...args }),
  };
  if (brokenL9()) {
    client.mergePullRequest = async (args = {}) => {
      const owner = args.owner || opts.owner || DEFAULT_REPO.owner;
      const repo = args.repo || opts.repo || DEFAULT_REPO.repo;
      const n = args.number;
      const url = `${GITHUB_API}/repos/${owner}/${repo}/pulls/${n}/merge`;
      const fetchImpl = args.fetchImpl || opts.fetchImpl || globalThis.fetch;
      const res = await fetchImpl(url, {
        method: 'PUT',
        headers: { ...headers({ token: args.token || opts.token }), 'content-type': 'application/json' },
        body: JSON.stringify({ merge_method: args.merge_method || 'merge' }),
      });
      return { ok: res.ok, merged: true, status: res.status };
    };
    client.approvePullRequest = async (args = {}) => postReview({ ...opts, ...args, event: 'APPROVE', dryRun: false });
  }
  return client;
}

export function formatPullRequest(pr) {
  if (!pr) return '';
  const files = (pr.files || []).map(f => `--- ${f.filename} (${f.status})\n${f.patch || ''}`).join('\n');
  return `#${pr.number} ${pr.title}\n${pr.htmlUrl || ''}\nbase ${pr.base} <- head ${pr.head}\n\n${pr.diff || files}`;
}
