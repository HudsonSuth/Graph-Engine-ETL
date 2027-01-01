// OIDC authorization code + PKCE against a local mock issuer. No network, no Keycloak process.
// SG_OIDC_IMPL=wrong (see src/auth/oidc.js) skips signature and claim checks. test/wrong-oidc.test.js requires this file to fail in that mode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createHash, createSign, generateKeyPairSync, randomBytes } from 'node:crypto';
import { mkdtemp } from 'node:fs/promises';
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from '../src/app.js';
import { startCombined } from '../explore/combined.js';
import { claimsConfig, mapClaims, verifyIdToken } from '../src/auth.js';
import { ruleMatches } from '../src/abac/engine.js';

const OIDC_KEYS = ['OIDC_ISSUER', 'OIDC_CLIENT_ID', 'OIDC_CLIENT_SECRET', 'OIDC_REDIRECT_URI', 'OIDC_SESSION_SECRET', 'OIDC_SCOPES', 'OIDC_CLEARANCE_CLAIM', 'OIDC_TAGS_CLAIM', 'OIDC_COMPARTMENTS_CLAIM', 'OIDC_ROLES_CLAIM', 'OIDC_ADMIN_ROLES', 'OIDC_ANALYST_ROLES', 'OIDC_SERVICE_ROLES', 'OIDC_DEFAULT_ROLE', 'OIDC_COOKIE_SECURE', 'OIDC_TRUST_PROXY', 'OIDC_SESSION_TTL', 'OIDC_CLOCK_SKEW'];
const SECRET = 'test-session-secret-test-session-secret';

let chain = Promise.resolve();
function serial(fn) {
  const run = chain.then(fn, fn);
  chain = run.then(() => {}, () => {});
  return run;
}

function snapshot() {
  const prev = {};
  for (const k of OIDC_KEYS) prev[k] = process.env[k];
  return prev;
}
function restore(prev) {
  for (const [k, v] of Object.entries(prev)) {
    if (v == null) delete process.env[k];
    else process.env[k] = v;
  }
}
function oidcPatch(issuer, extra = {}) {
  return {
    OIDC_ISSUER: issuer, OIDC_CLIENT_ID: 'streamgraph', OIDC_CLIENT_SECRET: null, OIDC_REDIRECT_URI: null,
    OIDC_SESSION_SECRET: SECRET, OIDC_DEFAULT_ROLE: null, OIDC_CLEARANCE_CLAIM: 'clearance', OIDC_TAGS_CLAIM: 'tags',
    OIDC_COMPARTMENTS_CLAIM: 'compartments', OIDC_ROLES_CLAIM: null,
    OIDC_ADMIN_ROLES: 'admin,owner,realm-admin,streamgraph-admin',
    OIDC_ANALYST_ROLES: 'analyst,streamgraph-analyst', OIDC_SERVICE_ROLES: 'service,streamgraph-service',
    OIDC_COOKIE_SECURE: null, OIDC_TRUST_PROXY: null, ...extra,
  };
}
function applyPatch(patch) {
  for (const [k, v] of Object.entries(patch)) {
    if (v == null) delete process.env[k];
    else process.env[k] = v;
  }
}

function jarFrom(res, jar) {
  const rows = typeof res.headers.getSetCookie === 'function' ? res.headers.getSetCookie() : [];
  for (const row of rows) {
    const [pair, ...attrs] = row.split(';').map(s => s.trim());
    const i = pair.indexOf('=');
    const name = pair.slice(0, i);
    const meta = attrs.join(';');
    if (/max-age=0/i.test(meta)) delete jar[name];
    else jar[name] = { value: pair.slice(i + 1), meta };
  }
  return jar;
}
function cookieHeader(jar) {
  return Object.entries(jar).map(([k, v]) => `${k}=${v.value}`).join('; ');
}
async function hit(base, path, { jar, method, body, headers = {} } = {}) {
  const verb = method || (body !== undefined ? 'POST' : 'GET');
  const res = await fetch(base + path, {
    method: verb, redirect: 'manual',
    headers: { ...(jar && Object.keys(jar).length ? { cookie: cookieHeader(jar) } : {}), ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...headers },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (jar) jarFrom(res, jar);
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* plain text */ }
  return { status: res.status, text, json, location: res.headers.get('location') };
}
function sessionOf(jar) {
  const raw = jar.sg_session?.value || '';
  const body = raw.slice(0, raw.lastIndexOf('.'));
  return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
}

function startIssuer() {
  const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'rsa-1', alg: 'RS256', use: 'sig' };
  const codes = new Map();
  const box = { url: '', last: null };
  const enc = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const sign = payload => {
    const data = `${enc({ alg: 'RS256', typ: 'JWT', kid: 'rsa-1' })}.${enc(payload)}`;
    const sig = createSign('RSA-SHA256').update(data).sign(privateKey);
    return `${data}.${Buffer.from(sig).toString('base64url')}`;
  };
  const server = http.createServer(async (req, res) => {
    const base = box.url;
    const url = new URL(req.url, base || 'http://127.0.0.1');
    if (url.pathname === '/.well-known/openid-configuration') {
      const doc = { issuer: base, authorization_endpoint: `${base}/protocol/openid-connect/auth`, token_endpoint: `${base}/protocol/openid-connect/token`, jwks_uri: `${base}/protocol/openid-connect/certs`, end_session_endpoint: `${base}/protocol/openid-connect/logout`, response_types_supported: ['code'], id_token_signing_alg_values_supported: ['RS256'], code_challenge_methods_supported: ['S256'] };
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify(doc));
    }
    if (url.pathname === '/protocol/openid-connect/certs') {
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ keys: [jwk] }));
    }
    if (url.pathname === '/protocol/openid-connect/token' && req.method === 'POST') {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const raw = Buffer.concat(chunks).toString();
      const form = new URLSearchParams(raw);
      const authz = req.headers.authorization || '';
      box.last = { verifier: form.get('code_verifier'), client_id: form.get('client_id'), redirect_uri: form.get('redirect_uri'), body: raw, basic: authz.startsWith('Basic ') ? Buffer.from(authz.slice(6), 'base64').toString() : '' };
      const rec = codes.get(form.get('code') || '');
      const challenge = createHash('sha256').update(form.get('code_verifier') || '').digest('base64url');
      if (!rec || (rec.challenge && challenge !== rec.challenge)) {
        res.writeHead(400, { 'content-type': 'application/json' });
        return res.end(JSON.stringify({ error: 'invalid_grant' }));
      }
      const now = Math.floor(Date.now() / 1000);
      const payload = { ...rec.claims, iss: base, aud: form.get('client_id') || 'streamgraph', nonce: rec.nonce, iat: now, exp: rec.exp ?? now + 300 };
      let token = rec.tamper === 'none'
        ? `${enc({ alg: 'none', typ: 'JWT' })}.${enc(payload)}.`
        : sign(payload);
      if (rec.tamper === 'signature') {
        const [h, p, sig] = token.split('.');
        const i = Math.max(0, Math.floor(sig.length / 2));
        const ch = sig[i] === 'a' ? 'b' : 'a';
        token = `${h}.${p}.${sig.slice(0, i)}${ch}${sig.slice(i + 1)}`;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ id_token: token, token_type: 'Bearer', expires_in: 300, access_token: 'access-token-value' }));
    }
    res.writeHead(404, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'not found' }));
  });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => {
      box.url = `http://127.0.0.1:${server.address().port}`;
      resolve({
        url: box.url,
        get last() { return box.last; },
        issue(opts) { const code = randomBytes(16).toString('hex'); codes.set(code, opts); return code; },
        close: () => new Promise(r => server.close(r)),
      });
    });
  });
}

async function withApp(patch, fn) {
  const prev = snapshot();
  applyPatch(patch);
  const dir = await mkdtemp(join(tmpdir(), 'sg-oidc-'));
  writeFileSync(join(dir, 'dataset-roles.json'), JSON.stringify({ users: { ada: { '*': 'viewer' }, lee: { '*': 'viewer' }, 'sam-admin': { '*': 'admin' } } }));
  let started;
  try {
    started = await startServer({ port: 0, dataDir: dir, log: () => {}, syncIntervalMs: 1e8 });
    await fn({ ...started, base: `http://127.0.0.1:${started.app.port}` });
  } finally {
    if (started) await started.close();
    restore(prev);
  }
}

async function signIn(base, issuer, claims, jar = {}, opts = {}) {
  const login = await hit(base, '/auth/login', { jar });
  assert.equal(login.status, 302, login.text);
  const loc = new URL(login.location);
  const challenge = loc.searchParams.get('code_challenge');
  const state = loc.searchParams.get('state');
  const nonce = loc.searchParams.get('nonce');
  const code = issuer.issue({ challenge, nonce: opts.nonce ?? nonce, claims, tamper: opts.tamper, exp: opts.exp });
  const cb = await hit(base, `/auth/callback?${new URLSearchParams({ code, state: opts.state ?? state })}`, { jar });
  return { login, loc, cb, jar, challenge, state, nonce };
}

const analyst = {
  sub: 'ada', preferred_username: 'Ada', email: 'ada@example.com', roles: ['analyst'],
  realm_access: { roles: ['analyst', 'offline_access'] },
  resource_access: { streamgraph: { roles: ['streamgraph-analyst'] } },
  clearance: '1', tags: ['shift-a'], compartments: ['DEMO_ONLY'],
};

test('an invalid clearance claim maps to 0 and an unknown role is not admin', () => {
  const user = mapClaims({ sub: 'x', realm_access: { roles: ['offline_access'] }, clearance: 'high' }, claimsConfig({ OIDC_CLIENT_ID: 'streamgraph' }));
  assert.equal(user.clearance, 0);
  assert.equal(user.role, '');
  assert.notEqual(user.role, 'admin');
  assert.notEqual(user.id, 'owner');
});

test('a compartment on the subject is required only when the rule names one', () => {
  const rule = { enabled: true, subjects: { roles: ['analyst'], compartments: ['NOFORN'] }, actions: ['read'], resources: { entities: ['*'] } };
  const ctx = compartments => ({ subject: { id: 'a', role: 'analyst', clearance: 1, compartments }, action: 'read', entity: 'Customer', res: { tags: [], classification: 0 }, env: {} });
  assert.equal(ruleMatches(rule, ctx([])), false);
  assert.equal(ruleMatches(rule, ctx(['NOFORN'])), true);
  const open = { enabled: true, subjects: { roles: ['analyst'] }, actions: ['read'], resources: { entities: ['*'] } };
  assert.equal(ruleMatches(open, ctx([])), true);
});

test('ES256 signature is checked and a tampered signature is rejected', () => {
  const { publicKey, privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'ec1', alg: 'ES256', use: 'sig' };
  const now = Math.floor(Date.now() / 1000);
  const enc = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const header = { alg: 'ES256', typ: 'JWT', kid: 'ec1' };
  const payload = { iss: 'http://issuer.example', aud: 'streamgraph', sub: 'a', nonce: 'n', iat: now, exp: now + 60 };
  const data = `${enc(header)}.${enc(payload)}`;
  const sig = createSign('SHA256').update(data).sign({ key: privateKey, dsaEncoding: 'ieee-p1363' });
  const token = `${data}.${Buffer.from(sig).toString('base64url')}`;
  const opts = { issuer: 'http://issuer.example', clientId: 'streamgraph', nonce: 'n', keys: [jwk] };
  assert.equal(verifyIdToken(token, opts).sub, 'a');
  // The last base64url character can be only padding bits, so flipping it sometimes leaves the signature bytes unchanged.
  const bad = Buffer.from(sig);
  bad[0] ^= 0xff;
  const flipped = `${data}.${bad.toString('base64url')}`;
  assert.notDeepEqual(Buffer.from(flipped.split('.')[2], 'base64url'), sig);
  assert.throws(() => verifyIdToken(flipped, opts), /signature/);
});

test('studio and explore headers expose sign-in status without tokens', () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  for (const rel of ['public/index.html', 'public/advanced.html', 'explore/public/index.html', 'explore/public/studio.html']) {
    const html = readFileSync(join(root, rel), 'utf8');
    assert.match(html, /id="sg-auth"/);
    assert.match(html, /auth-bar\.js/);
  }
  const js = readFileSync(join(root, 'public/auth-bar.js'), 'utf8');
  assert.match(js, /\/api\/auth\/me/);
  assert.match(js, /Sign out/);
  assert.doesNotMatch(js, /id_token|access_token|client_secret|OIDC_SESSION_SECRET/);
});

test('login redirect uses authorization code and PKCE S256', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const jar = {};
      const login = await hit(base, '/auth/login', { jar });
      assert.equal(login.status, 302);
      const loc = new URL(login.location);
      assert.equal(loc.origin, issuer.url);
      assert.equal(loc.pathname, '/protocol/openid-connect/auth');
      assert.equal(loc.searchParams.get('response_type'), 'code');
      assert.equal(loc.searchParams.get('code_challenge_method'), 'S256');
      assert.equal(loc.searchParams.get('client_id'), 'streamgraph');
      assert.match(loc.searchParams.get('scope'), /\bopenid\b/);
      const tx = JSON.parse(Buffer.from(jar.sg_oidc_tx.value.slice(0, jar.sg_oidc_tx.value.lastIndexOf('.')), 'base64url').toString());
      assert.equal(tx.state, loc.searchParams.get('state'));
      assert.equal(tx.nonce, loc.searchParams.get('nonce'));
      assert.equal(createHash('sha256').update(tx.verifier).digest('base64url'), loc.searchParams.get('code_challenge'));
      assert.match(jar.sg_oidc_tx.meta, /HttpOnly/);
      assert.match(jar.sg_oidc_tx.meta, /SameSite=Lax/);
    });
  } finally { await issuer.close(); }
}));

test('callback sets a session cookie and maps roles, clearance, and compartments', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const { cb, jar, challenge } = await signIn(base, issuer, analyst);
      assert.equal(cb.status, 302, cb.text);
      assert.equal(cb.location, '/');
      assert.match(jar.sg_session.meta, /HttpOnly/);
      assert.match(jar.sg_session.meta, /SameSite=Lax/);
      assert.doesNotMatch(jar.sg_session.meta, /\bSecure\b/);
      assert.equal(jar.sg_oidc_tx, undefined);
      const session = sessionOf(jar);
      assert.equal(session.role, 'analyst');
      assert.equal(session.clearance, 1);
      assert.deepEqual(session.roles, ['analyst', 'offline_access', 'streamgraph-analyst']);
      assert.deepEqual(session.tags, ['shift-a']);
      assert.deepEqual(session.compartments, ['DEMO_ONLY']);
      assert.equal(session.id_token, undefined);
      assert.equal(session.access_token, undefined);
      assert.equal(session.verifier, undefined);
      assert.ok(!jar.sg_session.value.includes('access-token-value'));
      assert.equal(createHash('sha256').update(issuer.last.verifier).digest('base64url'), challenge);
      const me = await hit(base, '/api/auth/me', { jar });
      assert.equal(me.status, 200);
      assert.equal(me.json.oidc, true);
      assert.equal(me.json.user.name, 'Ada');
      assert.equal(me.json.user.role, 'analyst');
      assert.equal(me.json.user.clearance, 1);
      assert.equal(me.json.user.email, 'ada@example.com');
      assert.doesNotMatch(me.text, /id_token|access_token|code_verifier|client_secret/);
      const page = await hit(base, '/', { jar });
      assert.equal(page.status, 200);
      assert.match(page.text, /id="sg-auth"/);
      const flipped = jar.sg_session.value.slice(0, -1) + (jar.sg_session.value.endsWith('A') ? 'B' : 'A');
      const bad = await hit(base, '/api/graph', { headers: { cookie: `sg_session=${flipped}` } });
      assert.equal(bad.status, 401);
    });
  } finally { await issuer.close(); }
}));

test('tampered ID token is rejected', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const { cb } = await signIn(base, issuer, analyst, {}, { tamper: 'signature' });
      assert.equal(cb.status, 401);
      assert.match(cb.text, /signature/i);
      assert.doesNotMatch(cb.text, /access-token-value/);
    });
  } finally { await issuer.close(); }
}));

test('expired ID token is rejected', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const { cb } = await signIn(base, issuer, analyst, {}, { exp: Math.floor(Date.now() / 1000) - 3600 });
      assert.equal(cb.status, 401);
      assert.match(cb.text, /expired/i);
    });
  } finally { await issuer.close(); }
}));

test('an ID token with alg none is rejected', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const { cb } = await signIn(base, issuer, analyst, {}, { tamper: 'none' });
      assert.equal(cb.status, 401);
      assert.match(cb.text, /algorithm/i);
    });
  } finally { await issuer.close(); }
}));

test('callback rejects an ID token with the wrong nonce', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const { cb } = await signIn(base, issuer, analyst, {}, { nonce: 'wrong-nonce' });
      assert.equal(cb.status, 401);
      assert.match(cb.text, /nonce/i);
    });
  } finally { await issuer.close(); }
}));

test('callback rejects a state that does not match the cookie', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const { cb } = await signIn(base, issuer, analyst, {}, { state: 'not-the-state' });
      assert.equal(cb.status, 401);
      assert.match(cb.text, /state/i);
      assert.equal(issuer.last, null);
    });
  } finally { await issuer.close(); }
}));

test('low-clearance user cannot see restricted nodes or fields', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ app, studio, base }) => {
      app.graph.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada Lovelace', email: 'ada@x.io' });
      app.graph.upsertNode('Secret:s1', 'Secret', 's1', { detail: 'hidden-plan' });
      app.onTick();
      studio.policy.setEntity('Customer', { tags: [], classification: 0 });
      studio.policy.setField('Customer', 'name', 'low');
      studio.policy.setField('Customer', 'email', 'high');
      studio.policy.setEntity('Secret', { tags: ['pii'], classification: 3 });
      const jar = {};
      const { cb } = await signIn(base, issuer, { sub: 'lee', preferred_username: 'Lee', realm_access: { roles: ['analyst'] }, clearance: 1 }, jar);
      assert.equal(cb.status, 302, cb.text);
      const g = await hit(base, '/api/graph', { jar });
      assert.equal(g.status, 200, g.text);
      const customer = g.json.nodes.find(n => n.label === 'Customer');
      assert.equal(customer.props.name, 'Ada Lovelace');
      assert.equal(customer.props.email, '[hidden]');
      assert.equal(g.json.nodes.some(n => n.label === 'Secret'), false);
      assert.doesNotMatch(g.text, /ada@x\.io|hidden-plan/);
      const spoof = await hit(base, '/api/graph', { jar, headers: { 'x-user': 'owner', 'x-sg-as': 'owner' } });
      assert.equal(spoof.status, 403);
      assert.match(spoof.text, /admins/i);
      assert.doesNotMatch(spoof.text, /ada@x\.io|hidden-plan/);
    });
  } finally { await issuer.close(); }
}));

test('unauthenticated API calls fail closed with 401', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const api = await hit(base, '/api/graph');
      assert.equal(api.status, 401);
      assert.match(api.text, /Sign in required/);
      const me = await hit(base, '/api/auth/me');
      assert.equal(me.status, 200);
      assert.equal(me.json.oidc, true);
      assert.equal(me.json.user, null);
      const health = await hit(base, '/api/healthz');
      assert.equal(health.status, 200);
      assert.equal(health.json.ok, true);
      const page = await hit(base, '/');
      assert.equal(page.status, 302);
      assert.match(page.location, /\/auth\/login/);
      const adv = await hit(base, '/advanced');
      assert.equal(adv.status, 302);
    });
  } finally { await issuer.close(); }
}));

test('logout clears the session cookie', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const jar = {};
      const { cb } = await signIn(base, issuer, analyst, jar);
      assert.equal(cb.status, 302, cb.text);
      const out = await hit(base, '/auth/logout', { jar });
      assert.equal(out.status, 302);
      assert.match(out.location, /\/auth\/login/);
      assert.equal(jar.sg_session, undefined);
      const api = await hit(base, '/api/studio/home', { jar });
      assert.equal(api.status, 401);
    });
  } finally { await issuer.close(); }
}));

test('a confidential client authenticates to the token endpoint with HTTP Basic', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url, { OIDC_CLIENT_SECRET: 's3cret' }), async ({ base }) => {
      const jar = {};
      const { cb } = await signIn(base, issuer, analyst, jar);
      assert.equal(cb.status, 302, cb.text);
      assert.equal(issuer.last.basic, 'streamgraph:s3cret');
      assert.equal(new URLSearchParams(issuer.last.body).get('client_secret'), null);
      assert.equal(sessionOf(jar).client_secret, undefined);
    });
  } finally { await issuer.close(); }
}));

test('an access rule cannot lock the owner out of admin', () => serial(async () => {
  const issuer = await startIssuer();
  try {
    await withApp(oidcPatch(issuer.url), async ({ base }) => {
      const jar = {};
      const { cb } = await signIn(base, issuer, { sub: 'sam-admin', preferred_username: 'Sam', realm_access: { roles: ['admin'] }, clearance: 3 }, jar);
      assert.equal(cb.status, 302, cb.text);
      const denied = await hit(base, '/api/studio/access/rule', { jar, body: { rule: { name: 'Nobody manages', effect: 'deny', subjects: { roles: ['*'] }, actions: ['admin'], resources: { entities: ['*'] } } } });
      assert.equal(denied.status, 400);
      assert.match(denied.text, /owner/);
      const flow = await hit(base, '/api/flow', { jar });
      assert.equal(flow.status, 200);
      const access = await hit(base, '/api/studio/access', { jar });
      assert.equal(access.json.rules.some(r => r.name === 'Nobody manages'), false);
      assert.match(access.json.note, /OIDC/);
    });
  } finally { await issuer.close(); }
}));

test('localhost owner mode when OIDC is disabled', () => serial(async () => {
  await withApp({ OIDC_ISSUER: null, OIDC_CLIENT_ID: null, OIDC_SESSION_SECRET: null }, async ({ app, studio, base }) => {
    app.graph.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada Lovelace', email: 'ada@x.io' });
    app.onTick();
    studio.policy.setEntity('Customer', { tags: [], classification: 0 });
    studio.policy.setField('Customer', 'name', 'low');
    studio.policy.setField('Customer', 'email', 'high');
    const me = await hit(base, '/api/auth/me');
    assert.equal(me.json.oidc, false);
    assert.equal(me.json.mode, 'localhost-owner');
    assert.equal(me.json.user.id, 'owner');
    assert.equal(me.json.user.role, 'admin');
    assert.equal(me.json.user.clearance, 3);
    const page = await hit(base, '/');
    assert.equal(page.status, 200);
    assert.match(page.text, /id="sg-auth"/);
    const login = await hit(base, '/auth/login');
    assert.equal(login.status, 404);
    const owner = await hit(base, '/api/graph');
    assert.equal(owner.status, 200);
    assert.equal(owner.json.nodes[0].props.email, 'ada@x.io');
    const ignored = await hit(base, '/api/graph', { headers: { 'x-user': 'analyst' } });
    assert.equal(ignored.json.nodes[0].props.email, 'ada@x.io');
    const asAnalyst = await hit(base, '/api/graph', { headers: { 'x-sg-as': 'analyst' } });
    assert.equal(asAnalyst.status, 200);
    assert.equal(asAnalyst.json.nodes[0].props.email, '[hidden]');
    const access = await hit(base, '/api/studio/access');
    assert.match(access.json.note, /local Owner/);
  });
}));

test('explore redirects to sign-in until there is a session', () => serial(async () => {
  const issuer = await startIssuer();
  const prev = snapshot();
  applyPatch(oidcPatch(issuer.url));
  const dir = await mkdtemp(join(tmpdir(), 'sg-oidc-ex-'));
  let running;
  try {
    running = await startCombined({ port: 0, dataDir: dir, log: () => {} });
    const base = `http://127.0.0.1:${running.port}`;
    const page = await hit(base, '/explore');
    assert.equal(page.status, 302);
    assert.match(page.location, /\/auth\/login/);
    const health = await hit(base, '/api/healthz');
    assert.equal(health.json.ok, true);
    const api = await hit(base, '/api/explore/views');
    assert.equal(api.status, 401);
    const jar = {};
    const { cb } = await signIn(base, issuer, analyst, jar);
    assert.equal(cb.status, 302, cb.text);
    const open = await hit(base, '/explore', { jar });
    assert.equal(open.status, 200);
    assert.match(open.text, /id="sg-auth"/);
  } finally {
    if (running) await running.close();
    await issuer.close();
    restore(prev);
  }
}));
