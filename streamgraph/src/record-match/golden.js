// Golden records: one merged master per cluster. Source records stay linked.
import { createHash } from 'node:crypto';
import { DEFAULT_SURVIVORSHIP } from './config.js';
import { completeness } from './normalize.js';
import { RECORD_MATCH_WRONG } from './wrong.js';

function sourceRank(rule, source) {
  const list = rule?.sources || [];
  const i = list.indexOf(source);
  if (i < 0) return list.length + 1;
  return RECORD_MATCH_WRONG() ? list.length - i : i;
}

function timeOf(record) {
  const t = Date.parse(record.timestamp || '') || 0;
  return t;
}

function pickValue(field, members, survivorship) {
  const rule = survivorship[field] || survivorship.default || DEFAULT_SURVIVORSHIP.default;
  const candidates = members
    .filter(record => record.fields[field] != null && record.fields[field] !== '')
    .map(record => ({
      record,
      value: record.fields[field],
      rank: sourceRank(rule, record.source),
      recency: timeOf(record),
      complete: completeness(record.fields[field]),
    }));
  if (!candidates.length) return null;
  const strategy = rule.strategy || 'priority';
  candidates.sort((a, b) => {
    if (strategy === 'recency') {
      if (b.recency !== a.recency) return b.recency - a.recency;
      return a.rank - b.rank;
    }
    if (strategy === 'completeness') {
      if (b.complete !== a.complete) return b.complete - a.complete;
      return a.rank - b.rank;
    }
    if (a.rank !== b.rank) return a.rank - b.rank;
    if (b.recency !== a.recency) return b.recency - a.recency;
    return b.complete - a.complete;
  });
  const winner = candidates[0];
  return {
    value: winner.value,
    source: winner.record.source,
    recordId: winner.record.id,
    runId: winner.record.runId,
    timestamp: winner.record.timestamp,
    strategy,
  };
}

export function goldenId(clusterId) {
  return `rm:golden:${clusterId}`;
}

export function clusterIdFor(memberIds) {
  const key = [...memberIds].map(String).sort().join('|');
  return createHash('sha1').update(key).digest('hex').slice(0, 12);
}

export function buildGolden(clusterId, members, cfg = {}) {
  const survivorship = cfg.survivorship || DEFAULT_SURVIVORSHIP;
  const fields = {};
  const names = new Set();
  for (const record of members) for (const key of Object.keys(record.fields)) names.add(key);
  for (const field of names) {
    const picked = pickValue(field, members, survivorship);
    if (picked) fields[field] = picked;
  }
  const sources = members.map(record => ({
    id: record.id,
    source: record.source,
    runId: record.runId,
    timestamp: record.timestamp,
    label: record.label,
  }));
  return {
    id: goldenId(clusterId),
    clusterId,
    entityType: members[0]?.entityType || null,
    label: fields.name?.value || members[0]?.label || clusterId,
    fields,
    sources,
    sourceCount: sources.length,
    recordIds: members.map(r => r.id),
  };
}
