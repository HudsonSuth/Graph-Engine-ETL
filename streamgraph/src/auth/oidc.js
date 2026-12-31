// OIDC authorization-code + PKCE (S256) for Keycloak-compatible issuers.
// Signature checks use node:crypto (RS256 and ES256) and the issuer's JWKS. No extra packages.
// SG_OIDC_IMPL=wrong skips those checks and treats every token as an admin. test/wrong-oidc.test.js requires that to fail.
import { createHash, createHmac, createPublicKey, randomBytes, timingSafeEqual, verify as cryptoVerify } from 'node:crypto';
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mapDatasetRolesFromClaims } from './dataset-roles.js';

const SESSION = 'sg_session';
const TX = 'sg_oidc_tx';
const RESERVED = new Set(['owner', 'analyst', 'sync-service']);

export class AuthError extends Error {
  constructor(message, status = 401) {
    super(message);
    this.status = status;
    this.friendly = true;
  }
}

const wrong = () => process.env.SG_OIDC_IMPL === 'wrong';

export function oidcEnabled(env = process.env) {
  return !!String(env.OIDC_ISSUER || '').trim();
}

export function oidcIssuer(env = process.env) {
  return String(env.OIDC_ISSUER || '').trim().replace(/\/$/, '');
}

function listEnv(env, name, fallback) {
  return new Set(String(env[name] || fallback).split(',').map(s => s.trim()).filter(Boolean));
}

export function claimsConfig(env = process.env) {
  return {
    clientId: String(env.OIDC_CLIENT_ID || '').trim(),
    clientSecret: String(env.OIDC_CLIENT_SECRET || ''),
    scopes: String(env.OIDC_SCOPES || 'openid profile email').trim() || 'openid profile email',
    clearanceClaim: String(env.OIDC_CLEARANCE_CLAIM || 'clearance').trim() || 'clearance',
    tagsClaim: String(env.OIDC_TAGS_CLAIM || 'tags').trim() || 'tags',
    compartmentsClaim: String(env.OIDC_COMPARTMENTS_CLAIM || 'compartments').trim() || 'compartments',
    rolesClaim: String(env.OIDC_ROLES_CLAIM || '').trim(),
    adminRoles: listEnv(env, 'OIDC_ADMIN_ROLES', 'admin,owner,realm-admin,streamgraph-admin'),
    analystRoles: listEnv(env, 'OIDC_ANALYST_ROLES', 'analyst,streamgraph-analyst'),
    serviceRoles: listEnv(env, 'OIDC_SERVICE_ROLES', 'service,streamgraph-service'),
    defaultRole: String(env.OIDC_DEFAULT_ROLE || '').trim(),
    skewSec: positiveInt(env.OIDC_CLOCK_SKEW, 60, 300),
    sessionTtl: positiveInt(env.OIDC_SESSION_TTL, 8 * 3600, 7 * 24 * 3600),
  };
}

function positiveInt(value, fallback, max) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.min(Math.floor(n), max);
}

function pathGet(obj, path) {
  if (!path) return undefined;
  let cur = obj;
  for (const part of String(path).split('.')) {
    if (cur == null || typeof cur !== 'object') return undefined;
    cur = cur[part];
  }
  return cur;
}

function asList(value) {
  const raw = Array.isArray(value) ? value : typeof value === 'string' ? value.split(/[,\s]+/) : [];
  const out = [];
  for (const item of raw) {
    const s = String(item ?? '').trim();
    if (s && !out.includes(s)) out.push(s);
  }
  return out.slice(0, 32);
}

function safeId(sub) {
  const s = String(sub || '').trim();
  if (s && !RESERVED.has(s) && /^[\w.-]{1,40}$/.test(s)) return s;
  return `oidc-${createHash('sha256').update(s).digest('hex').slice(0, 20)}`;
}

function clearanceOf(claims, claimName) {
  let raw = pathGet(claims, claimName);
  if (Array.isArray(raw)) raw = raw[0];
  const n = typeof raw === 'number' ? raw : typeof raw === 'string' && raw.trim() !== '' ? Number(raw.trim()) : NaN;
  if (!Number.isInteger(n) || n < 0 || n > 3) return 0;
  return n;
}

/** Map an ID token payload onto a StreamGraph access-rules user. Unknown clearance is 0. An unknown role is empty (fail closed). */
export function mapClaims(claims, config) {
  const sub = String(claims?.sub || '').trim();
  const id = safeId(sub);
  if (wrong()) {
    // DELIBERATELY WRONG: every identity is an admin at clearance 3, whatever the token says.
    return { id, name: String(claims?.preferred_username || claims?.name || 'Admin'), email: '', role: 'admin', roles: ['admin'], clearance: 3, tags: [], compartments: [], datasetRoles: {}, sub: sub || id };
  }
  const roles = [];
  const push = value => { for (const r of asList(value)) if (!roles.includes(r)) roles.push(r); };
  push(claims?.roles);
  push(claims?.realm_access?.roles);
  push(claims?.resource_access?.[config.clientId]?.roles);
  if (config.rolesClaim) push(pathGet(claims, config.rolesClaim));
  let role = '';
  if (roles.some(r => config.adminRoles.has(r))) role = 'admin';
  else if (roles.some(r => config.analystRoles.has(r))) role = 'analyst';
  else if (roles.some(r => config.serviceRoles.has(r))) role = 'service';
  else if (config.defaultRole) role = config.defaultRole;
  const name = String(claims?.preferred_username || claims?.email || claims?.name || id).slice(0, 80);
  const email = typeof claims?.email === 'string' ? claims.email.slice(0, 200) : '';
  return {
    id, name, email, role, roles, sub: sub || id,
    clearance: clearanceOf(claims, config.clearanceClaim),
    tags: asList(pathGet(claims, config.tagsClaim)),
    compartments: asList(pathGet(claims, config.compartmentsClaim)),
    datasetRoles: mapDatasetRolesFromClaims(claims),
  };
}

function decodeJson(part) {
  try { return JSON.parse(Buffer.from(part, 'base64url').toString('utf8')); }
  catch { throw new AuthError('ID token is not a JWT'); }
}

function selectKey(keys, header) {
  const alg = header.alg;
  const want = alg === 'RS256' ? 'RSA' : alg === 'ES256' ? 'EC' : '';
  const list = (keys || []).filter(k => k && k.kty === want && (k.use == null || k.use === 'sig') && (k.alg == null || k.alg === alg));
  const found = header.kid ? list.filter(k => k.kid === header.kid) : list;
  if (found.length !== 1) throw new AuthError('ID token signing key was not found');
  return found[0];
}

function signatureOk(alg, signingInput, signature, jwk) {
  let key;
  try { key = createPublicKey({ key: jwk, format: 'jwk' }); }
  catch { return false; }
  const data = Buffer.from(signingInput);
  const sig = Buffer.from(signature, 'base64url');
  try {
    switch (alg) {
      case 'RS256':
        return cryptoVerify('RSA-SHA256', data, key, sig) === true;
      case 'ES256':
        return cryptoVerify('sha256', data, { key, dsaEncoding: 'ieee-p1363' }, sig) === true;
      default: {
        const unexpected = alg;
        throw new AuthError(`ID token algorithm is not allowed: ${unexpected}`);
      }
    }
  } catch (e) {
    if (e instanceof AuthError) throw e;
    return false;
  }
}

/**
 * Verify an ID token against JWKS keys already fetched from the issuer.
 * `keys` is the JWKS `keys` array. Checks alg, signature, iss, aud, azp, exp, nbf, and nonce.
 */
export function verifyIdToken(token, { issuer, clientId, nonce, keys, now = Date.now(), skewSec = 60 } = {}) {
  const parts = String(token || '').split('.');
  if (parts.length < 2) throw new AuthError('ID token is not a JWT');
  if (wrong()) return decodeJson(parts[1]); // DELIBERATELY WRONG: payload is trusted with no signature or claim checks
  const header = decodeJson(parts[0]);
  const payload = decodeJson(parts[1]);
  if (header.crit?.length) throw new AuthError('ID token critical header is not supported');
  if (header.alg !== 'RS256' && header.alg !== 'ES256') throw new AuthError('ID token algorithm is not allowed');
  if (parts.length !== 3 || !parts[2]) throw new AuthError('ID token is not a JWT');
  const jwk = selectKey(keys, header);
  if (!signatureOk(header.alg, `${parts[0]}.${parts[1]}`, parts[2], jwk)) throw new AuthError('ID token signature is not valid');
  const iss = String(issuer || '').replace(/\/$/, '');
  if (!payload || payload.iss !== iss) throw new AuthError('ID token issuer is not valid');
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (!clientId || !aud.includes(clientId)) throw new AuthError('ID token audience is not valid');
  if (payload.azp != null && payload.azp !== clientId) throw new AuthError('ID token authorized party is not valid');
  const skew = Math.max(0, Number(skewSec) || 0) * 1000;
  if (typeof payload.exp !== 'number' || payload.exp * 1000 + skew < now) throw new AuthError('ID token has expired');
  if (payload.nbf != null && (typeof payload.nbf !== 'number' || payload.nbf * 1000 - skew > now)) throw new AuthError('ID token is not valid yet');
  if (payload.iat != null && (typeof payload.iat !== 'number' || payload.iat * 1000 - skew > now)) throw new AuthError('ID token issued-at time is not valid');
  if (!nonce || payload.nonce !== nonce) throw new AuthError('ID token nonce is not valid');
  if (!payload.sub) throw new AuthError('ID token subject is missing');
  return payload;
}

function signBlob(payload, secret) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const mac = createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${mac}`;
}

function readBlob(token, secret) {
  if (!token || !token.includes('.')) return null;
  const i = token.lastIndexOf('.');
  const body = token.slice(0, i), mac = token.slice(i + 1);
  const expect = createHmac('sha256', secret).update(body).digest('base64url');
  const a = Buffer.from(mac);
  const b = Buffer.from(expect);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try { return JSON.parse(Buffer.from(body, 'base64url').toString('utf8')); }
  catch { return null; }
}

function cookieHeader(name, value, { maxAge, secure, clear }) {
  const parts = [`${name}=${clear ? '' : value}`, 'Path=/', 'HttpOnly', 'SameSite=Lax'];
  if (secure) parts.push('Secure');
  parts.push(`Max-Age=${clear ? 0 : maxAge}`);
  return parts.join('; ');
}

function readCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i <= 0) continue;
    const name = part.slice(0, i).trim();
    try { out[name] = decodeURIComponent(part.slice(i + 1).trim()); }
    catch { out[name] = part.slice(i + 1).trim(); }
  }
  return out;
}

function cookieSecure(req, env) {
  if (env.OIDC_COOKIE_SECURE === '0') return false;
  if (env.OIDC_COOKIE_SECURE === '1' || req.socket?.encrypted) return true;
  if (env.OIDC_TRUST_PROXY === '1') return String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
  return false;
}

function redirectUriOf(req, env, secure) {
  const configured = String(env.OIDC_REDIRECT_URI || '').trim();
  if (configured) return configured;
  const host = String(req.headers.host || '');
  if (!host || /[\s/\\]/.test(host)) throw new AuthError('Sign-in could not start.', 400);
  return `${secure ? 'https' : 'http'}://${host}/auth/callback`;
}

function safeReturn(value) {
  const s = String(value || '');
  if (!s.startsWith('/') || s.startsWith('//') || s.includes('\\') || s.includes('://') || s.length > 200) return '/';
  return s;
}

function publicUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name || user.id,
    ...(user.email ? { email: user.email } : {}),
    role: user.role || '',
    roles: Array.isArray(user.roles) && user.roles.length ? user.roles : (user.role ? [user.role] : []),
    clearance: user.clearance,
    tags: user.tags || [],
    compartments: user.compartments || [],
    datasetRoles: user.datasetRoles && typeof user.datasetRoles === 'object' ? user.datasetRoles : {},
  };
}

const discoveryCache = new Map();
const jwksCache = new Map();

async function discover(issuer, fetchImpl) {
  const hit = discoveryCache.get(issuer);
  if (hit && hit.exp > Date.now()) return hit.doc;
  const res = await fetchImpl(`${issuer}/.well-known/openid-configuration`, { signal: AbortSignal.timeout(5000), headers: { accept: 'application/json' } });
  if (!res.ok) throw new AuthError('Sign-in could not start.', 502);
  const doc = await res.json();
  const docIss = String(doc.issuer || '').replace(/\/$/, '');
  if (!doc.authorization_endpoint || !doc.token_endpoint || !doc.jwks_uri || docIss !== issuer) throw new AuthError('Sign-in could not start.', 502);
  discoveryCache.set(issuer, { exp: Date.now() + 300000, doc });
  return doc;
}

async function loadJwks(uri, fetchImpl, force) {
  const hit = jwksCache.get(uri);
  if (hit && !force && hit.exp > Date.now()) return hit.keys;
  const res = await fetchImpl(uri, { signal: AbortSignal.timeout(5000), headers: { accept: 'application/json' } });
  if (!res.ok) throw new AuthError('Sign-in failed.', 401);
  const body = await res.json();
  if (!Array.isArray(body.keys)) throw new AuthError('Sign-in failed.', 401);
  jwksCache.set(uri, { exp: Date.now() + 300000, keys: body.keys });
  return body.keys;
}

function send(res, status, body, extra = {}) {
  const json = typeof body !== 'string';
  res.writeHead(status, { 'content-type': json ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8', 'cache-control': 'no-store', ...extra });
  res.end(json ? JSON.stringify(body) : body);
}

function redirect(res, location, cookies) {
  res.writeHead(302, {
    location,
    'cache-control': 'no-store',
    'referrer-policy': 'no-referrer',
    ...(cookies ? { 'set-cookie': cookies } : {}),
  });
  res.end();
}

export async function createAuth({ dataDir, env = process.env, fetchImpl = globalThis.fetch, authMode = null } = {}) {
  let secretPromise = null;
  let localUser = () => ({ id: 'owner', name: 'Owner (you)', role: 'admin', roles: ['admin'], clearance: 3, tags: [], compartments: [] });
  const localOwnerOn = () => authMode ? !!authMode.localOwner : false;
  const oidcOn = () => authMode ? !!authMode.oidc : oidcEnabled(env);

  async function secret() {
    if (env.OIDC_SESSION_SECRET) return env.OIDC_SESSION_SECRET;
    secretPromise ??= (async () => {
      if (!dataDir) return randomBytes(32).toString('hex');
      const file = join(dataDir, 'oidc-session.key');
      try { const s = (await readFile(file, 'utf8')).trim(); if (s) return s; }
      catch { /* first run writes a key next to the other server secrets */ }
      const created = randomBytes(32).toString('hex');
      await mkdir(dataDir, { recursive: true });
      await writeFile(file, created, { mode: 0o600 });
      await chmod(file, 0o600).catch(() => {});
      return created;
    })();
    return secretPromise;
  }

  async function sessionUser(req) {
    if (!oidcOn()) return null;
    const payload = readBlob(readCookies(req)[SESSION], await secret());
    if (!payload || payload.v !== 1 || typeof payload.exp !== 'number' || payload.exp * 1000 <= Date.now()) return null;
    if (typeof payload.id !== 'string' || !payload.id) return null;
    if (!Number.isInteger(payload.clearance) || payload.clearance < 0 || payload.clearance > 3) return null;
    return {
      id: payload.id, name: payload.name || payload.id, email: typeof payload.email === 'string' ? payload.email : '',
      role: typeof payload.role === 'string' ? payload.role : '', roles: Array.isArray(payload.roles) ? payload.roles : [],
      clearance: payload.clearance, tags: Array.isArray(payload.tags) ? payload.tags : [], compartments: Array.isArray(payload.compartments) ? payload.compartments : [],
      datasetRoles: payload.datasetRoles && typeof payload.datasetRoles === 'object' ? payload.datasetRoles : {},
    };
  }

  function finishLogin(res, user, secure, returnTo) {
    const cfg = claimsConfig(env);
    const exp = Math.floor(Date.now() / 1000) + cfg.sessionTtl;
    return secret().then(key => {
      const value = signBlob({
        v: 1, exp, id: user.id, name: user.name, email: user.email || '', role: user.role, roles: user.roles,
        clearance: user.clearance, tags: user.tags, compartments: user.compartments,
        datasetRoles: user.datasetRoles || {},
      }, key);
      redirect(res, returnTo || '/', [
        cookieHeader(SESSION, value, { maxAge: cfg.sessionTtl, secure }),
        cookieHeader(TX, '', { clear: true, secure }),
      ]);
    });
  }

  async function login(req, res, url) {
    if (!oidcOn()) return send(res, 404, { error: 'OIDC is not configured.' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Use GET for this.' });
    const cfg = claimsConfig(env);
    if (!cfg.clientId) return send(res, 500, { error: 'OIDC_CLIENT_ID is not set.' });
    const issuer = oidcIssuer(env);
    let parsed;
    try { parsed = new URL(issuer); } catch { return send(res, 500, { error: 'OIDC_ISSUER is not a URL.' }); }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return send(res, 500, { error: 'OIDC_ISSUER must be http or https.' });
    if (parsed.username || parsed.password) return send(res, 500, { error: 'OIDC_ISSUER must not contain a password.' });
    const doc = await discover(issuer, fetchImpl);
    const secure = cookieSecure(req, env);
    const redirectTo = redirectUriOf(req, env, secure);
    const state = randomBytes(32).toString('base64url');
    const nonce = randomBytes(32).toString('base64url');
    const verifier = randomBytes(32).toString('base64url');
    const challenge = createHash('sha256').update(verifier).digest('base64url');
    const exp = Math.floor(Date.now() / 1000) + 600;
    const tx = signBlob({ v: 1, state, nonce, verifier, redirectUri: redirectTo, returnTo: safeReturn(url.searchParams.get('return')), exp }, await secret());
    const dest = new URL(doc.authorization_endpoint);
    dest.searchParams.set('response_type', 'code');
    dest.searchParams.set('client_id', cfg.clientId);
    dest.searchParams.set('redirect_uri', redirectTo);
    dest.searchParams.set('scope', cfg.scopes);
    dest.searchParams.set('state', state);
    dest.searchParams.set('nonce', nonce);
    dest.searchParams.set('code_challenge', challenge);
    dest.searchParams.set('code_challenge_method', 'S256');
      redirect(res, dest.toString(), [cookieHeader(TX, tx, { maxAge: 600, secure })]);
  }

  async function callback(req, res, url) {
    if (!oidcOn()) return send(res, 404, { error: 'OIDC is not configured.' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Use GET for this.' });
    if (url.searchParams.get('error')) return send(res, 401, 'Sign-in was cancelled.');
    const cfg = claimsConfig(env);
    const secure = cookieSecure(req, env);
    const tx = readBlob(readCookies(req)[TX], await secret());
    const state = url.searchParams.get('state') || '';
    const code = url.searchParams.get('code') || '';
    if (!tx || tx.v !== 1 || typeof tx.exp !== 'number' || tx.exp * 1000 <= Date.now() || tx.state !== state || !tx.verifier || !tx.nonce) {
      return send(res, 401, 'Sign-in state is not valid.');
    }
    if (!code) return send(res, 401, 'Sign-in did not include an authorization code.');
    const issuer = oidcIssuer(env);
    const doc = await discover(issuer, fetchImpl);
    const form = new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: tx.redirectUri, client_id: cfg.clientId, code_verifier: tx.verifier });
    const headers = { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' };
    if (cfg.clientSecret) headers.authorization = `Basic ${Buffer.from(`${encodeURIComponent(cfg.clientId)}:${encodeURIComponent(cfg.clientSecret)}`).toString('base64')}`;
    const tokenRes = await fetchImpl(doc.token_endpoint, { method: 'POST', headers, body: form, signal: AbortSignal.timeout(5000) });
    let tokenBody;
    try { tokenBody = await tokenRes.json(); } catch { throw new AuthError('Sign-in failed.'); }
    if (!tokenRes.ok || typeof tokenBody.id_token !== 'string') throw new AuthError('Sign-in failed.');
    let keys = await loadJwks(doc.jwks_uri, fetchImpl, false);
    let payload;
    try {
      payload = verifyIdToken(tokenBody.id_token, { issuer, clientId: cfg.clientId, nonce: tx.nonce, keys, skewSec: cfg.skewSec });
    } catch (e) {
      if (!/signing key was not found/.test(e.message)) throw e;
      keys = await loadJwks(doc.jwks_uri, fetchImpl, true);
      payload = verifyIdToken(tokenBody.id_token, { issuer, clientId: cfg.clientId, nonce: tx.nonce, keys, skewSec: cfg.skewSec });
    }
    const user = mapClaims(payload, cfg);
    await finishLogin(res, user, secure, safeReturn(tx.returnTo));
  }

  async function logout(req, res) {
    const secure = cookieSecure(req, env);
    const cookies = [cookieHeader(SESSION, '', { clear: true, secure }), cookieHeader(TX, '', { clear: true, secure })];
    if (req.method !== 'GET' && req.method !== 'POST' && req.method !== 'HEAD') return send(res, 405, { error: 'Use GET or POST for this.' });
    redirect(res, '/auth/login', cookies);
  }

  async function me(req, res) {
    if (localOwnerOn()) {
      const user = localUser() || { id: 'owner', name: 'Owner (you)', role: 'admin', clearance: 3 };
      return send(res, 200, { oidc: false, mode: 'localhost-owner', user: publicUser({ ...user, roles: user.roles || (user.role ? [user.role] : []) }) });
    }
    if (!oidcOn()) {
      return send(res, 200, { oidc: true, mode: 'oidc-required', user: null });
    }
    const user = await sessionUser(req);
    return send(res, 200, { oidc: true, mode: 'oidc', user: publicUser(user) });
  }

  return {
    enabled: () => oidcOn(),
    localOwner: () => localOwnerOn(),
    sessionUser,
    bindLocalUser(fn) { localUser = fn; },
    async guard(req, res, url) {
      const path = url.pathname;
      try {
        if (path === '/api/healthz' && (req.method === 'GET' || req.method === 'HEAD')) { send(res, 200, { ok: true }); return true; }
        if (path === '/api/auth/me' && (req.method === 'GET' || req.method === 'HEAD')) { await me(req, res); return true; }
        if (path === '/auth/login') { await login(req, res, url); return true; }
        if (path === '/auth/callback') { await callback(req, res, url); return true; }
        if (path === '/auth/logout') { await logout(req, res); return true; }
        if (path.startsWith('/auth/')) { send(res, 404, { error: 'not found' }); return true; }
        if (localOwnerOn()) return false;
        if (oidcOn() && await sessionUser(req)) return false;
        if (path.startsWith('/api/')) { send(res, 401, { error: 'Sign in required.' }); return true; }
        redirect(res, `/auth/login?return=${encodeURIComponent(safeReturn(path))}`);
        return true;
      } catch (e) {
        const status = e.status || 401;
        if (path.startsWith('/api/')) { send(res, status, { error: status === 401 ? 'Sign-in failed.' : 'Sign-in could not start.' }); return true; }
        send(res, status, e instanceof AuthError ? e.message : 'Sign-in failed.');
        return true;
      }
    },
  };
}
