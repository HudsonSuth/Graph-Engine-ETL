// Incremental cross-source matcher. New records are blocked and scored against
// the live index; existing pairs are left alone. Source records are never deleted.
import { recordMatchConfig } from './config.js';
import { blockKeys, mapRecord } from './schema.js';
import { explainMatch, scorePair } from './score.js';
import { buildGolden, clusterIdFor } from './golden.js';
import { presentCluster, presentExplanation, presentGolden, matchPolicy } from './access.js';
import { RECORD_MATCH_WRONG } from './wrong.js';

const pairKey = (a, b) => (a < b ? `${a}\u0000${b}` : `${b}\u0000${a}`);

function ufFind(parent, id) {
  let cur = id;
  while (parent.get(cur) !== cur) {
    parent.set(cur, parent.get(parent.get(cur)));
    cur = parent.get(cur);
  }
  return cur;
}

function ufUnion(parent, a, b) {
  const pa = ufFind(parent, a);
  const pb = ufFind(parent, b);
  if (pa !== pb) parent.set(pa, pb);
}

export class RecordMatchEngine {
  constructor(cfg = {}) {
    this.cfg = recordMatchConfig(cfg);
    this.records = new Map();
    this.blocks = new Map();
    this.pairs = new Map();
    this.rejected = new Map();
    this.accepted = new Set();
    this.cannotLink = new Set();
    this.clusters = new Map();
    this.recordCluster = new Map();
    this.touched = new Set();
    this.metrics = {
      ingested: 0, updated: 0, unchanged: 0, pairsScored: 0, batches: 0,
      clusters: 0, matches: 0, exactIdMatches: 0,
    };
  }

  get enabled() { return this.cfg.enabled === true; }

  #index(record) {
    for (const key of blockKeys(record, this.cfg)) {
      let set = this.blocks.get(key);
      if (!set) this.blocks.set(key, set = new Set());
      set.add(record.id);
    }
  }

  #unindex(record) {
    for (const key of blockKeys(record, this.cfg)) {
      const set = this.blocks.get(key);
      if (!set) continue;
      set.delete(record.id);
      if (!set.size) this.blocks.delete(key);
    }
  }

  #candidates(record) {
    const ids = new Set();
    for (const key of blockKeys(record, this.cfg)) {
      for (const id of this.blocks.get(key) || []) if (id !== record.id) ids.add(id);
    }
    return ids;
  }

  #rememberReject(a, b, hash) {
    const key = pairKey(a, b);
    const prior = this.rejected.get(key) || new Set();
    prior.add(hash || '*');
    this.rejected.set(key, prior);
    this.cannotLink.add(key);
  }

  isRejected(a, b, hash = null) {
    const set = this.rejected.get(pairKey(a, b));
    if (!set) return false;
    if (set.has('*')) return true;
    return hash ? set.has(hash) : set.size > 0;
  }

  pairHash(scored) {
    return JSON.stringify((scored.compared || []).map(row => [row.property, row.left, row.right]));
  }

  /**
   * Ingest source records. Only new or changed records are scored, and only
   * against blocking candidates. Existing source records stay in the index.
   */
  ingest(rawRecords = []) {
    this.metrics.batches++;
    const changed = [];
    for (const raw of rawRecords) {
      const mapped = mapRecord(raw, this.cfg);
      const prev = this.records.get(mapped.id);
      const sig = JSON.stringify([mapped.entityType, mapped.fields, mapped.source, mapped.runId, mapped.timestamp]);
      if (prev && prev.sig === sig) {
        this.metrics.unchanged++;
        continue;
      }
      if (prev) {
        this.#unindex(prev);
        this.metrics.updated++;
      } else {
        this.metrics.ingested++;
      }
      mapped.sig = sig;
      this.records.set(mapped.id, mapped);
      this.#index(mapped);
      changed.push(mapped);
      this.touched.add(mapped.id);
    }
    for (const record of changed) this.#scoreRecord(record);
    this.#recluster(changed.map(r => r.id));
    return this.snapshot();
  }

  #scoreRecord(record) {
    for (const otherId of this.#candidates(record)) {
      const other = this.records.get(otherId);
      if (!other || other.entityType !== record.entityType) continue;
      const key = pairKey(record.id, other.id);
      const scored = scorePair(record, other, this.cfg);
      this.metrics.pairsScored++;
      const hash = this.pairHash(scored);
      if (this.isRejected(record.id, other.id, hash) && !RECORD_MATCH_WRONG()) {
        this.pairs.set(key, { ...scored, leftId: record.id, rightId: other.id, hash, rejected: true, match: false });
        continue;
      }
      if (this.cannotLink.has(key) && !this.accepted.has(key)) {
        this.pairs.set(key, { ...scored, leftId: record.id, rightId: other.id, hash, match: false, split: true });
        continue;
      }
      if (this.accepted.has(key)) scored.match = true;
      if (scored.exactId) this.metrics.exactIdMatches++;
      this.pairs.set(key, {
        ...scored,
        leftId: record.id < other.id ? record.id : other.id,
        rightId: record.id < other.id ? other.id : record.id,
        hash,
        explanation: explainMatch(
          record.id < other.id ? record : other,
          record.id < other.id ? other : record,
          scored,
        ),
      });
    }
  }

  #recluster(changedIds = []) {
    const parent = new Map();
    for (const id of this.records.keys()) parent.set(id, id);
    for (const pair of this.pairs.values()) {
      if (!pair.match || pair.rejected) continue;
      if (this.cannotLink.has(pairKey(pair.leftId, pair.rightId)) && !this.accepted.has(pairKey(pair.leftId, pair.rightId))) continue;
      if (!this.records.has(pair.leftId) || !this.records.has(pair.rightId)) continue;
      ufUnion(parent, pair.leftId, pair.rightId);
    }
    const groups = new Map();
    for (const id of this.records.keys()) {
      const root = ufFind(parent, id);
      let list = groups.get(root);
      if (!list) groups.set(root, list = []);
      list.push(id);
    }
    const next = new Map();
    const recCluster = new Map();
    for (const memberIds of groups.values()) {
      const id = clusterIdFor(memberIds);
      const members = memberIds.map(mid => this.records.get(mid)).filter(Boolean);
      const golden = buildGolden(id, members, this.cfg);
      next.set(id, { id, entityType: members[0]?.entityType, memberIds: memberIds.slice().sort(), golden });
      for (const mid of memberIds) recCluster.set(mid, id);
    }
    this.clusters = next;
    this.recordCluster = recCluster;
    this.metrics.clusters = [...next.values()].filter(c => c.memberIds.length > 1).length;
    this.metrics.matches = [...this.pairs.values()].filter(p => p.match && !p.rejected).length;
    this.touched = new Set(changedIds);
  }

  snapshot() {
    return {
      records: this.records.size,
      clusters: this.listClusters(),
      metrics: { ...this.metrics },
      touched: [...this.touched],
    };
  }

  listClusters() {
    return [...this.clusters.values()].sort((a, b) => b.memberIds.length - a.memberIds.length || a.id.localeCompare(b.id));
  }

  getCluster(id) {
    return this.clusters.get(id) || null;
  }

  getGolden(id) {
    if (this.clusters.has(id)) return this.clusters.get(id).golden;
    for (const cluster of this.clusters.values()) if (cluster.golden.id === id) return cluster.golden;
    return null;
  }

  explain(leftId, rightId) {
    const pair = this.pairs.get(pairKey(leftId, rightId));
    if (!pair) return null;
    const left = this.records.get(pair.leftId);
    const right = this.records.get(pair.rightId);
    return pair.explanation || explainMatch(left, right, pair);
  }

  pendingMatches() {
    const out = [];
    for (const pair of this.pairs.values()) {
      if (pair.rejected) continue;
      if (!pair.match && !pair.possible) continue;
      if (this.accepted.has(pairKey(pair.leftId, pair.rightId))) continue;
      out.push(pair);
    }
    return out.sort((a, b) => b.score - a.score);
  }

  accept(leftId, rightId) {
    const key = pairKey(leftId, rightId);
    this.accepted.add(key);
    this.cannotLink.delete(key);
    const pair = this.pairs.get(key);
    if (pair) {
      pair.match = true;
      pair.rejected = false;
    } else {
      const left = this.records.get(leftId);
      const right = this.records.get(rightId);
      if (left && right) {
        const scored = scorePair(left, right, this.cfg);
        this.pairs.set(key, { ...scored, match: true, leftId, rightId, hash: this.pairHash(scored), explanation: explainMatch(left, right, scored) });
      }
    }
    this.#recluster([leftId, rightId]);
    return this.explain(leftId, rightId);
  }

  reject(leftId, rightId) {
    const key = pairKey(leftId, rightId);
    const pair = this.pairs.get(key);
    const hash = pair?.hash || '*';
    this.#rememberReject(leftId, rightId, hash);
    this.accepted.delete(key);
    if (pair) {
      pair.rejected = true;
      pair.match = false;
    }
    this.#recluster([leftId, rightId]);
    return { leftId, rightId, rejected: true, hash };
  }

  split(clusterId, recordId) {
    const cluster = this.clusters.get(clusterId);
    if (!cluster) throw new Error(`unknown cluster ${clusterId}`);
    if (!cluster.memberIds.includes(recordId)) throw new Error(`record ${recordId} is not in cluster ${clusterId}`);
    for (const other of cluster.memberIds) {
      if (other === recordId) continue;
      this.cannotLink.add(pairKey(recordId, other));
      this.accepted.delete(pairKey(recordId, other));
      const pair = this.pairs.get(pairKey(recordId, other));
      if (pair) pair.match = false;
    }
    this.#recluster([recordId, ...cluster.memberIds]);
    return { clusterId, recordId, split: true };
  }

  view(policy = null) {
    const p = matchPolicy(null, policy);
    const clusters = this.listClusters().map(cluster => presentCluster(cluster, this.records, p)).filter(Boolean);
    return { enabled: this.enabled, clusters, metrics: { clusters: clusters.length, records: clusters.reduce((n, c) => n + c.memberCount, 0) } };
  }

  viewGolden(id, policy = null) {
    return presentGolden(this.getGolden(id), this.records, matchPolicy(null, policy));
  }

  viewExplain(leftId, rightId, policy = null) {
    return presentExplanation(this.explain(leftId, rightId), this.records, matchPolicy(null, policy));
  }

  /** Splink-shaped results so the existing review queue can store the candidates. */
  splinkResults() {
    const byLeft = new Map();
    for (const pair of this.pendingMatches()) {
      let row = byLeft.get(pair.leftId);
      if (!row) byLeft.set(pair.leftId, row = { id: pair.leftId, matches: [] });
      row.matches.push({
        id: pair.rightId,
        score: pair.score,
        probability: pair.score,
        why: (pair.compared || []).map(field => ({
          property: field.property,
          a: field.left,
          b: field.right,
          left: field.left,
          right: field.right,
          weight: field.weight,
          agreed: field.agreed,
          score: field.score,
        })),
      });
    }
    return [...byLeft.values()];
  }

  sourceRecords() {
    return [...this.records.values()].map(record => ({
      id: record.id,
      values: record.fields,
      source: record.source,
      runId: record.runId,
      timestamp: record.timestamp,
    }));
  }
}

export function createEngine(cfg = {}) {
  return new RecordMatchEngine(cfg);
}
