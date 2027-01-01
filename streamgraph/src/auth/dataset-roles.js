// Per-dataset roles: viewer, editor, admin. The built-in owner is a superuser.
// Dataset roles sit on top of ABAC and markings: the most restrictive decision wins.
// A user with no role on a dataset is denied. DATASET_ROLE_IMPL=wrong ignores dataset
// roles and allows every dataset. test/wrong-dataset-roles.test.js requires that to fail.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const DATASET_ROLES = ['viewer', 'editor', 'admin'];
export const WORKSPACE_DATASET = 'workspace';
const RANK = { viewer: 1, editor: 2, admin: 3, owner: 4 };

export function datasetRoleWrong(env = process.env) {
  return env.DATASET_ROLE_IMPL === 'wrong';
}

export function datasetRolesClaim(env = process.env) {
  return String(env.OIDC_DATASET_ROLES_CLAIM || 'dataset_roles').trim() || 'dataset_roles';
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

function normalizeRole(value) {
  const s = String(value || '').trim().toLowerCase();
  if (s === 'owner') return 'owner';
  return DATASET_ROLES.includes(s) ? s : '';
}

function stronger(a, b) {
  return (RANK[a] || 0) >= (RANK[b] || 0) ? a : b;
}

/** Parse an OIDC claim into { datasetId: role }. Accepts an object, a list of "id:role", or a JSON string. */
export function parseDatasetRolesClaim(raw) {
  const out = {};
  if (raw == null || raw === '') return out;
  let value = raw;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try { value = JSON.parse(trimmed); } catch { value = trimmed.split(/[,\s]+/).filter(Boolean); }
    } else {
      value = trimmed.split(/[,\s]+/).filter(Boolean);
    }
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      if (item && typeof item === 'object') {
        const id = String(item.dataset || item.id || item.name || '').trim();
        const role = normalizeRole(item.role);
        if (id && role) out[id] = stronger(out[id], role);
      } else {
        const s = String(item || '');
        const i = s.lastIndexOf(':');
        if (i <= 0) continue;
        const id = s.slice(0, i).trim();
        const role = normalizeRole(s.slice(i + 1));
        if (id && role) out[id] = stronger(out[id], role);
      }
    }
    return out;
  }
  if (value && typeof value === 'object') {
    for (const [id, role] of Object.entries(value)) {
      const n = normalizeRole(role);
      if (id && n) out[String(id)] = stronger(out[String(id)], n);
    }
  }
  return out;
}

export function mapDatasetRolesFromClaims(claims, env = process.env) {
  return parseDatasetRolesClaim(pathGet(claims, datasetRolesClaim(env)));
}

function emptyStore() {
  return { users: {} };
}

function readJson(file) {
  if (!existsSync(file)) return null;
  try { return JSON.parse(readFileSync(file, 'utf8')); }
  catch { return null; }
}

function mergeUserRoles(target, userId, grants) {
  if (!userId || !grants || typeof grants !== 'object') return;
  const cur = { ...(target.users[userId] || {}) };
  for (const [dataset, role] of Object.entries(grants)) {
    const n = normalizeRole(role);
    if (dataset && n) cur[dataset] = stronger(cur[dataset], n);
  }
  target.users[userId] = cur;
}

const BUILTIN_GRANTS = {
  analyst: { '*': 'viewer', workspace: 'viewer' },
  'sync-service': { '*': 'viewer', workspace: 'viewer' },
};

export function loadDatasetRoleStore(dataDir) {
  const store = emptyStore();
  const primary = readJson(join(dataDir, 'dataset-roles.json'));
  const access = readJson(join(dataDir, 'access-rules.json'));
  for (const [userId, grants] of Object.entries(BUILTIN_GRANTS)) mergeUserRoles(store, userId, grants);
  const fromAccess = access?.datasetRoles || access?.datasets || null;
  for (const src of [fromAccess, primary]) {
    const users = src?.users && typeof src.users === 'object' ? src.users : src;
    if (!users || typeof users !== 'object' || Array.isArray(users)) continue;
    for (const [userId, grants] of Object.entries(users)) {
      if (userId === 'users') continue;
      mergeUserRoles(store, userId, grants);
    }
  }
  return store;
}

export function saveDatasetRoleStore(dataDir, store) {
  mkdirSync(dataDir, { recursive: true });
  const file = join(dataDir, 'dataset-roles.json');
  writeFileSync(file, JSON.stringify({ users: store.users || {} }, null, 2));
  return file;
}

export function isOwnerSuperuser(user) {
  if (!user) return false;
  if (user.id === 'owner') return true;
  if (user.role === 'owner') return true;
  return false;
}

export function datasetsOfNode(node) {
  const props = node?.props || node?.properties || {};
  const ids = Object.keys(props).filter(k => k.startsWith('_src_')).map(k => k.slice(5)).filter(Boolean);
  if (typeof props.dataset === 'string' && props.dataset) ids.push(props.dataset);
  if (typeof node?.dataset === 'string' && node.dataset) ids.push(node.dataset);
  if (typeof node?.source === 'string' && node.source) ids.push(node.source);
  const uniq = [...new Set(ids)];
  return uniq.length ? uniq : [WORKSPACE_DATASET];
}

export function roleOnDataset(user, dataset, store, claimRoles = {}) {
  if (datasetRoleWrong()) return 'owner'; // DELIBERATELY WRONG: every dataset is open
  if (isOwnerSuperuser(user)) return 'owner';
  if (!user?.id) return '';
  const fromFile = store?.users?.[user.id]?.[dataset] || store?.users?.[user.id]?.['*'] || '';
  const fromClaim = claimRoles[dataset] || claimRoles['*'] || user.datasetRoles?.[dataset] || user.datasetRoles?.['*'] || '';
  return stronger(normalizeRole(fromFile), normalizeRole(fromClaim));
}

export function allowsDataset(user, dataset, need, store, claimRoles) {
  const have = roleOnDataset(user, dataset, store, claimRoles);
  return (RANK[have] || 0) >= (RANK[need] || 99);
}

export function allowsNode(user, node, need, store, claimRoles) {
  if (datasetRoleWrong()) return true; // DELIBERATELY WRONG
  if (isOwnerSuperuser(user)) return true;
  const datasets = datasetsOfNode(node);
  return datasets.every(id => allowsDataset(user, id, need, store, claimRoles));
}

export function filterNodesByDataset(user, nodes, need, store, claimRoles) {
  if (datasetRoleWrong() || isOwnerSuperuser(user)) return nodes;
  return (nodes || []).filter(n => allowsNode(user, n, need, store, claimRoles));
}

export function filterEdgesByDataset(user, edges, nodes, need, store, claimRoles) {
  if (datasetRoleWrong() || isOwnerSuperuser(user)) return edges;
  const visible = new Set((nodes || []).map(n => n.id));
  return (edges || []).filter(e => visible.has(e.from) && visible.has(e.to));
}

export function assertDatasetAccess(user, dataset, need, store, claimRoles) {
  if (allowsDataset(user, dataset, need, store, claimRoles)) return;
  const err = new Error(`You have no ${need} role on dataset "${dataset}".`);
  err.status = 403;
  err.friendly = true;
  throw err;
}

export function createDatasetRoles({ dataDir, env = process.env } = {}) {
  let store = loadDatasetRoleStore(dataDir);
  const reload = () => { store = loadDatasetRoleStore(dataDir); return store; };
  return {
    env,
    reload,
    snapshot: () => store,
    list() {
      reload();
      return { users: store.users, roles: DATASET_ROLES, owner: 'owner' };
    },
    assign({ userId, dataset, role }) {
      if (!userId || !/^[\w.-]{1,40}$/.test(userId)) throw Object.assign(new Error('User ids use letters, numbers, dots and dashes.'), { friendly: true, status: 400 });
      if (!dataset || !/^[\w.*:-]{1,80}$/.test(dataset)) throw Object.assign(new Error('Pick a dataset.'), { friendly: true, status: 400 });
      const n = normalizeRole(role);
      if (!n || n === 'owner') throw Object.assign(new Error('A dataset role is viewer, editor, or admin.'), { friendly: true, status: 400 });
      reload();
      store.users[userId] = { ...(store.users[userId] || {}), [dataset]: n };
      saveDatasetRoleStore(dataDir, store);
      return this.list();
    },
    revoke({ userId, dataset }) {
      reload();
      if (store.users[userId]) {
        delete store.users[userId][dataset];
        if (!Object.keys(store.users[userId]).length) delete store.users[userId];
        saveDatasetRoleStore(dataDir, store);
      }
      return this.list();
    },
    roleOn: (user, dataset, claimRoles) => roleOnDataset(user, dataset, store, claimRoles),
    allows: (user, dataset, need, claimRoles) => allowsDataset(user, dataset, need, store, claimRoles),
    allowsNode: (user, node, need, claimRoles) => allowsNode(user, node, need, store, claimRoles),
    filterNodes: (user, nodes, need, claimRoles) => filterNodesByDataset(user, nodes, need, store, claimRoles),
    filterEdges: (user, edges, nodes, need, claimRoles) => filterEdgesByDataset(user, edges, nodes, need, store, claimRoles),
    assert: (user, dataset, need, claimRoles) => assertDatasetAccess(user, dataset, need, store, claimRoles),
  };
}
