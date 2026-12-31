// Pair scoring. Exact LEI / CIK / RSSD agreement is strong evidence.
import { DEFAULT_TYPES } from './config.js';
import {
  haversineKm, jaroWinkler, normalizeAddress, normalizeOrgName, normalizePersonName, normalizePlaceName,
} from './normalize.js';
import { RECORD_MATCH_WRONG } from './wrong.js';

function nameSim(entityType, a, b) {
  const left = entityType === 'person' ? normalizePersonName(a) : entityType === 'place' ? normalizePlaceName(a) : normalizeOrgName(a);
  const right = entityType === 'person' ? normalizePersonName(b) : entityType === 'place' ? normalizePlaceName(b) : normalizeOrgName(b);
  if (!left || !right) return null;
  return jaroWinkler(left, right);
}

function fieldRow(property, left, right, agreed, score, weight) {
  return {
    property,
    left: left ?? null,
    right: right ?? null,
    agreed,
    score,
    weight,
  };
}

export function scorePair(left, right, cfg = {}) {
  if (!left || !right || left.entityType !== right.entityType) {
    return { score: 0, match: false, possible: false, exactId: false, compared: [], total: 0 };
  }
  const typeCfg = (cfg.types || DEFAULT_TYPES)[left.entityType] || DEFAULT_TYPES.organization;
  const compared = [];
  let weightSum = 0;
  let scoreSum = 0;
  let exactId = false;
  let idConflict = false;

  for (const idField of typeCfg.identifiers || []) {
    const a = left.fields[idField];
    const b = right.fields[idField];
    if (!a && !b) continue;
    if (a && b) {
      const agreed = a === b;
      const strong = (typeCfg.strongIdentifiers || []).includes(idField);
      if (agreed && strong) exactId = true;
      if (!agreed) idConflict = true;
      const weight = typeCfg.weights?.[idField] ?? 0.8;
      const score = agreed && !(RECORD_MATCH_WRONG() && strong) ? 1 : 0;
      compared.push(fieldRow(idField, a, b, agreed && !(RECORD_MATCH_WRONG() && strong), score, agreed ? weight : -weight));
      if (!(RECORD_MATCH_WRONG() && strong)) {
        weightSum += weight;
        scoreSum += score * weight;
      }
    } else {
      compared.push(fieldRow(idField, a || null, b || null, null, null, 0));
    }
  }

  const nameScore = nameSim(left.entityType, left.fields.name, right.fields.name);
  if (nameScore != null) {
    const weight = typeCfg.weights?.name ?? 0.45;
    compared.push(fieldRow('name', left.fields.name, right.fields.name, nameScore >= 0.92, nameScore, (nameScore - 0.5) * 2 * weight));
    weightSum += weight;
    scoreSum += nameScore * weight;
  }

  if (left.fields.address || right.fields.address) {
    const a = normalizeAddress(left.fields.address);
    const b = normalizeAddress(right.fields.address);
    if (a && b) {
      const sim = jaroWinkler(a, b);
      const weight = typeCfg.weights?.address ?? 0.12;
      compared.push(fieldRow('address', left.fields.address, right.fields.address, sim >= 0.9, sim, (sim - 0.5) * 2 * weight));
      weightSum += weight;
      scoreSum += sim * weight;
    }
  }

  for (const field of ['email', 'phone', 'city', 'postal', 'country', 'dob', 'institution', 'accountId']) {
    const a = left.fields[field];
    const b = right.fields[field];
    if (!a || !b) continue;
    const agreed = String(a).toLowerCase() === String(b).toLowerCase();
    const sim = agreed ? 1 : jaroWinkler(String(a).toLowerCase(), String(b).toLowerCase());
    const weight = typeCfg.weights?.[field] ?? 0.1;
    compared.push(fieldRow(field, a, b, agreed, sim, agreed ? weight : -weight * 0.4));
    weightSum += weight;
    scoreSum += sim * weight;
  }

  if (left.entityType === 'place' || left.fields.lat != null) {
    const km = haversineKm(left.fields.lat, left.fields.lon, right.fields.lat, right.fields.lon);
    if (km != null) {
      const sim = km <= 1 ? 1 : km <= 25 ? 0.8 : km <= 100 ? 0.4 : 0;
      const weight = typeCfg.weights?.geo ?? 0.3;
      compared.push(fieldRow('geo', `${left.fields.lat},${left.fields.lon}`, `${right.fields.lat},${right.fields.lon}`, km <= 25, sim, (sim - 0.5) * 2 * weight));
      weightSum += weight;
      scoreSum += sim * weight;
    }
  }

  let score = weightSum ? scoreSum / weightSum : 0;
  if (exactId && !RECORD_MATCH_WRONG()) score = Math.max(score, 0.99);
  if (idConflict && !exactId) score = Math.min(score, 0.4);
  if (RECORD_MATCH_WRONG() && exactId) score = Math.min(score, 0.35);

  const threshold = typeCfg.threshold ?? 0.86;
  const maybe = typeCfg.maybeThreshold ?? 0.62;
  return {
    score: Number(score.toFixed(4)),
    total: Number(score.toFixed(4)),
    match: score >= threshold,
    possible: score >= maybe && score < threshold,
    exactId,
    idConflict,
    compared,
    threshold,
    maybeThreshold: maybe,
  };
}

export function explainMatch(left, right, scored) {
  const agreed = (scored.compared || []).filter(row => row.agreed);
  const disagreed = (scored.compared || []).filter(row => !row.agreed && (row.left != null || row.right != null));
  return {
    leftId: left.id,
    rightId: right.id,
    leftSource: left.source,
    rightSource: right.source,
    entityType: left.entityType,
    score: scored.score,
    total: scored.total,
    exactId: scored.exactId,
    agreed,
    disagreed,
    compared: scored.compared,
    sources: [
      { id: left.id, source: left.source, runId: left.runId, timestamp: left.timestamp },
      { id: right.id, source: right.source, runId: right.runId, timestamp: right.timestamp },
    ],
  };
}
