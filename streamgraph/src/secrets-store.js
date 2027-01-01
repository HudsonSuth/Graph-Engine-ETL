// Encrypted secrets store. AES-256-GCM via node:crypto, per-file random salt.
// The key comes from STREAMGRAPH_SECRETS_KEY (raw 32-byte hex/base64, or a passphrase
// stretched with scrypt) or STREAMGRAPH_SECRETS_PASSPHRASE (always scrypt).
// SECRETS_IMPL=wrong writes plaintext secrets.json. test/wrong-secrets.test.js requires that to fail.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { chmodSync, existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SECRETS_FILE = 'secrets.enc';
export const PLAINTEXT_FILE = 'secrets.json';
const MAGIC = 'SGSEC1';

export function secretsWrong(env = process.env) {
  return env.SECRETS_IMPL === 'wrong';
}

export class SecretsError extends Error {
  constructor(message) {
    super(message);
    this.friendly = true;
    this.status = 500;
    this.code = 'SECRETS_KEY';
  }
}

function decodeKeyMaterial(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  if (/^[0-9a-fA-F]{64}$/.test(s)) return { kind: 'raw', key: Buffer.from(s, 'hex') };
  try {
    const buf = Buffer.from(s, 'base64');
    if (buf.length === 32 && buf.toString('base64').replace(/=+$/, '') === s.replace(/=+$/, '')) return { kind: 'raw', key: buf };
  } catch { /* passphrase */ }
  return { kind: 'passphrase', passphrase: s };
}

export function resolveSecretsKey(env = process.env) {
  const fromKey = decodeKeyMaterial(env.STREAMGRAPH_SECRETS_KEY);
  if (fromKey) return fromKey;
  const pass = String(env.STREAMGRAPH_SECRETS_PASSPHRASE || '').trim();
  if (pass) return { kind: 'passphrase', passphrase: pass };
  return null;
}

export function requireSecretsKey(env = process.env) {
  const resolved = resolveSecretsKey(env);
  if (!resolved) {
    throw new SecretsError('STREAMGRAPH_SECRETS_KEY (or STREAMGRAPH_SECRETS_PASSPHRASE) is not set. Secrets stay encrypted and the store will not open without a key.');
  }
  return resolved;
}

function deriveKey(material, salt) {
  if (material.kind === 'raw') return material.key;
  return scryptSync(material.passphrase, salt, 32, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
}

function encryptJson(obj, material) {
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const key = deriveKey(material, salt);
  const cipher = createCipheriv('aes-256-gcm', key, iv);
  const plain = Buffer.from(JSON.stringify(obj), 'utf8');
  const ct = Buffer.concat([cipher.update(plain), cipher.final()]);
  const tag = cipher.getAuthTag();
  const body = {
    v: 1,
    alg: 'aes-256-gcm',
    kdf: material.kind === 'raw' ? 'raw' : 'scrypt',
    salt: salt.toString('base64'),
    iv: iv.toString('base64'),
    tag: tag.toString('base64'),
    data: ct.toString('base64'),
  };
  return `${MAGIC}\n${JSON.stringify(body)}\n`;
}

function decryptFile(text, material) {
  const raw = String(text || '');
  if (!raw.startsWith(MAGIC)) throw new SecretsError('Secrets file is not an encrypted StreamGraph store.');
  let body;
  try { body = JSON.parse(raw.slice(MAGIC.length).trim()); }
  catch { throw new SecretsError('Secrets file is damaged.'); }
  if (body?.v !== 1 || body.alg !== 'aes-256-gcm') throw new SecretsError('Secrets file version is not supported.');
  const salt = Buffer.from(body.salt, 'base64');
  const iv = Buffer.from(body.iv, 'base64');
  const tag = Buffer.from(body.tag, 'base64');
  const data = Buffer.from(body.data, 'base64');
  const key = deriveKey(material, salt);
  try {
    const decipher = createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(tag);
    const plain = Buffer.concat([decipher.update(data), decipher.final()]);
    const obj = JSON.parse(plain.toString('utf8'));
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('bad');
    return obj;
  } catch {
    throw new SecretsError('Secrets could not be decrypted. Check STREAMGRAPH_SECRETS_KEY.');
  }
}

function looksLikePlaintextSecrets(text) {
  try {
    const obj = JSON.parse(text);
    return obj && typeof obj === 'object' && !Array.isArray(obj) && !String(text).startsWith(MAGIC);
  } catch {
    return false;
  }
}

function writeAtomic(file, contents) {
  writeFileSync(file, contents, { mode: 0o600 });
  try { chmodSync(file, 0o600); } catch { /* Windows has no chmod */ }
}

export function migratePlaintextSecrets(dataDir, material) {
  const plain = join(dataDir, PLAINTEXT_FILE);
  const enc = join(dataDir, SECRETS_FILE);
  if (!existsSync(plain)) return { migrated: false };
  const text = readFileSync(plain, 'utf8');
  if (!looksLikePlaintextSecrets(text)) return { migrated: false };
  if (secretsWrong()) return { migrated: false };
  const obj = JSON.parse(text);
  mkdirSync(dataDir, { recursive: true });
  writeAtomic(enc, encryptJson(obj, material));
  const bak = `${plain}.migrated`;
  try { renameSync(plain, bak); }
  catch { try { unlinkSync(plain); } catch { /* keep going: ciphertext is already written */ } }
  return { migrated: true, backup: existsSync(bak) ? bak : null };
}

export function openSecretsStore({ dataDir, env = process.env } = {}) {
  mkdirSync(dataDir, { recursive: true });
  if (secretsWrong(env)) {
    // DELIBERATELY WRONG: plaintext secrets.json, no key required.
    const file = join(dataDir, PLAINTEXT_FILE);
    let data = {};
    if (existsSync(file)) {
      try { data = JSON.parse(readFileSync(file, 'utf8')) || {}; } catch { data = {}; }
    }
    const persist = () => writeAtomic(file, JSON.stringify(data));
    persist();
    return makeApi({ dataDir, file, encrypted: false, get data() { return data; }, set data(v) { data = v; }, persist, env });
  }

  const material = requireSecretsKey(env);
  migratePlaintextSecrets(dataDir, material);
  const file = join(dataDir, SECRETS_FILE);
  let data = {};
  if (existsSync(file)) data = decryptFile(readFileSync(file, 'utf8'), material);
  const persist = () => writeAtomic(file, encryptJson(data, material));
  if (!existsSync(file)) persist();
  return makeApi({ dataDir, file, encrypted: true, get data() { return data; }, set data(v) { data = v; }, persist, env, material });
}

function makeApi(state) {
  return {
    file: state.file,
    encrypted: state.encrypted,
    readAll() { return { ...state.data }; },
    get(id) { return state.data[id]; },
    names() { return Object.keys(state.data).sort(); },
    set(id, value) {
      if (!id || !/^[\w.-]{1,80}$/.test(id)) throw new SecretsError('Secret names use letters, numbers, dots, dashes and underscores.');
      if (typeof value !== 'string') throw new SecretsError('A secret value must be a string.');
      state.data[id] = value;
      state.persist();
    },
    delete(id) {
      delete state.data[id];
      state.persist();
    },
    replaceAll(next) {
      state.data = next && typeof next === 'object' && !Array.isArray(next) ? { ...next } : {};
      state.persist();
    },
    rotate(nextEnv = state.env) {
      if (secretsWrong(state.env)) throw new SecretsError('Key rotation needs the encrypted store.');
      const next = requireSecretsKey(nextEnv);
      const snapshot = { ...state.data };
      const file = join(state.dataDir, SECRETS_FILE);
      writeAtomic(file, encryptJson(snapshot, next));
      state.material = next;
      state.persist = () => writeAtomic(file, encryptJson(state.data, state.material));
    },
    ciphertext() {
      return existsSync(state.file) ? readFileSync(state.file) : Buffer.alloc(0);
    },
  };
}

export function ciphertextContains(buf, secret) {
  if (!secret) return false;
  const hay = Buffer.isBuffer(buf) ? buf : Buffer.from(String(buf));
  const needle = Buffer.from(String(secret));
  if (needle.length === 0 || hay.length < needle.length) return false;
  return hay.includes(needle);
}

export function keysEqual(a, b) {
  const aa = Buffer.from(a);
  const bb = Buffer.from(b);
  return aa.length === bb.length && timingSafeEqual(aa, bb);
}
