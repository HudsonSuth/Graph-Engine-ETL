// Fellegi-Sunter pair scoring. Each compared field adds log2(m/u) when it
// agrees and log2((1-m)/(1-u)) when it disagrees. A missing value adds 0.
// The total is the prior plus those field weights. Probability is
// 1 / (1 + 2^-weight). Exact strong-ID agreement is a large visible weight,
// not a hidden cap at probability 1.
import { DEFAULT_TYPES } from './config.js';
import {
  haversineKm, jaroWinkler, normalizeAddress, normalizeOrgName, normalizePersonName, normalizePlaceName,
} from './normalize.js';
import { RECORD_MATCH_SCORE_WRONG, RECORD_MATCH_WRONG } from './wrong.js';

export function log2(x) {
  return Math.log(x) / Math.LN2;
}

export function bayesWeight(m, u, agreed) {
  if (agreed == null) return 0;
  const mm = Math.min(0.999999, Math.max(0.000001, m));
  const uu = Math.min(0.999999, Math.max(0.000001, u));
  return agreed ? log2(mm / uu) : log2((1 - mm) / (1 - uu));
}

export function matchProbability(weight) {
  if (weight >= 40) return 1;
  if (weight <= -40) return 0;
  return 1 / (1 + 2 ** (-weight));
}

export function thresholdBand(probability, typeCfg = {}) {
  const matchAt = typeCfg.threshold ?? 0.92;
  const reviewAt = typeCfg.maybeThreshold ?? 0.7;
  const autoAt = typeCfg.autoAcceptThreshold;
  if (Number.isFinite(autoAt) && probability >= autoAt) return 'auto-accept';
  if (probability >= matchAt) return 'match';
  if (probability >= reviewAt) return 'review';
  return 'non-match';
}

function nameSim(entityType, a, b) {
  const left = entityType === 'person' ? normalizePersonName(a) : entityType === 'place' ? normalizePlaceName(a) : normalizeOrgName(a);
  const right = entityType === 'person' ? normalizePersonName(b) : entityType === 'place' ? normalizePlaceName(b) : normalizeOrgName(b);
  if (!left || !right) return null;
  return { left, right, sim: jaroWinkler(left, right) };
}

function fieldRow(property, left, right, agreed, level, weight, m, u) {
  return {
    property,
    left: left ?? null,
    right: right ?? null,
    agreed,
    level,
    score: agreed == null ? 0 : agreed ? 1 : 0,
    weight: Number(weight.toFixed(4)),
    m: m ?? null,
    u: u ?? null,
  };
}

function paramsFor(typeCfg, field) {
  return typeCfg.fs?.[field] || { m: 0.9, u: 0.05 };
}

function compareExact(property, left, right, typeCfg) {
  const a = left == null || left === '' ? null : left;
  const b = right == null || right === '' ? null : right;
  if (a == null && b == null) return null;
  const p = paramsFor(typeCfg, property);
  if (a == null || b == null) return fieldRow(property, a, b, null, 'missing', 0, p.m, p.u);
  const agreed = String(a) === String(b);
  return fieldRow(property, a, b, agreed, agreed ? 'agree' : 'disagree', bayesWeight(p.m, p.u, agreed), p.m, p.u);
}

function compareName(entityType, left, right, typeCfg) {
  const named = nameSim(entityType, left.fields.name, right.fields.name);
  const p = typeCfg.fs?.name || { m: 0.92, u: 0.02, closeM: 0.8, closeU: 0.08, close: 0.88 };
  if (!named) return fieldRow('name', left.fields.name ?? null, right.fields.name ?? null, null, 'missing', 0, p.m, p.u);
  if (named.left === named.right) return fieldRow('name', left.fields.name, right.fields.name, true, 'exact', bayesWeight(p.m, p.u, true), p.m, p.u);
  if (named.sim >= (p.close ?? 0.88)) {
    return fieldRow('name', left.fields.name, right.fields.name, true, 'close', bayesWeight(p.closeM ?? 0.8, p.closeU ?? 0.08, true), p.closeM, p.closeU);
  }
  return fieldRow('name', left.fields.name, right.fields.name, false, 'disagree', bayesWeight(p.m, p.u, false), p.m, p.u);
}

function compareText(property, left, right, typeCfg, { fold = v => String(v).toLowerCase() } = {}) {
  const a = left == null || left === '' ? null : left;
  const b = right == null || right === '' ? null : right;
  if (a == null && b == null) return null;
  const p = paramsFor(typeCfg, property);
  if (a == null || b == null) return fieldRow(property, a, b, null, 'missing', 0, p.m, p.u);
  const agreed = fold(a) === fold(b);
  return fieldRow(property, a, b, agreed, agreed ? 'agree' : 'disagree', bayesWeight(p.m, p.u, agreed), p.m, p.u);
}

export function scorePair(left, right, cfg = {}) {
  if (!left || !right || left.entityType !== right.entityType) {
    return { score: 0, probability: 0, weight: 0, match: false, possible: false, exactId: false, compared: [], total: 0, band: 'non-match' };
  }
  const typeCfg = (cfg.types || DEFAULT_TYPES)[left.entityType] || DEFAULT_TYPES.organization;
  const compared = [];
  let exactId = false;
  let idConflict = false;

  for (const idField of typeCfg.identifiers || []) {
    const row = compareExact(idField, left.fields[idField], right.fields[idField], typeCfg);
    if (!row) continue;
    const strong = (typeCfg.strongIdentifiers || []).includes(idField);
    if (row.agreed === true && strong && !RECORD_MATCH_WRONG()) exactId = true;
    if (row.agreed === false) idConflict = true;
    if (RECORD_MATCH_WRONG() && strong && row.agreed === true) {
      compared.push({ ...row, agreed: false, level: 'ignored', weight: 0, score: 0 });
    } else {
      compared.push(row);
    }
  }

  compared.push(compareName(left.entityType, left, right, typeCfg));

  if (left.fields.address || right.fields.address) {
    const row = compareText('address', left.fields.address, right.fields.address, typeCfg, { fold: normalizeAddress });
    if (row) compared.push(row);
  }

  const textFields = left.entityType === 'place'
    ? ['city', 'postal', 'country', 'region']
    : ['email', 'phone', 'city', 'postal', 'country', 'dob', 'institution', 'accountId'];
  for (const field of textFields) {
    if (!(field in (typeCfg.fs || {})) && left.fields[field] == null && right.fields[field] == null) continue;
    if (left.fields[field] == null && right.fields[field] == null) continue;
    const row = compareText(field, left.fields[field], right.fields[field], typeCfg);
    if (row) compared.push(row);
  }

  if (left.entityType === 'place' || left.fields.lat != null || right.fields.lat != null) {
    const km = haversineKm(left.fields.lat, left.fields.lon, right.fields.lat, right.fields.lon);
    const p = typeCfg.fs?.geo || { m: 0.9, u: 0.02 };
    if (km == null) {
      if (left.fields.lat != null || right.fields.lat != null) {
        compared.push(fieldRow('geo', left.fields.lat != null ? `${left.fields.lat},${left.fields.lon}` : null, right.fields.lat != null ? `${right.fields.lat},${right.fields.lon}` : null, null, 'missing', 0, p.m, p.u));
      }
    } else {
      const agreed = km <= 25;
      compared.push(fieldRow('geo', `${left.fields.lat},${left.fields.lon}`, `${right.fields.lat},${right.fields.lon}`, agreed, agreed ? 'agree' : 'disagree', bayesWeight(p.m, p.u, agreed), p.m, p.u));
    }
  }

  const prior = typeCfg.prior ?? -6.5;
  let fieldWeight = 0;
  for (const row of compared) {
    if (RECORD_MATCH_SCORE_WRONG()) {
      // Wrong total: agreeing fields only. Missing and disagreeing rows add nothing.
      if (row.agreed === true) fieldWeight += Math.max(0, row.weight);
    } else {
      fieldWeight += row.weight || 0;
    }
  }
  const weight = prior + fieldWeight;
  const probability = matchProbability(weight);
  let band = thresholdBand(probability, typeCfg);
  // A strong identifier disagreement stays visible and cannot auto-cluster the pair.
  if (idConflict && (band === 'match' || band === 'auto-accept')) band = 'review';
  const match = band === 'match' || band === 'auto-accept';
  const possible = band === 'review';

  return {
    score: Number(probability.toFixed(4)),
    probability: Number(probability.toFixed(4)),
    weight: Number(weight.toFixed(4)),
    prior,
    fieldWeight: Number(fieldWeight.toFixed(4)),
    total: Number(probability.toFixed(4)),
    match,
    possible,
    exactId,
    idConflict,
    compared,
    threshold: typeCfg.threshold ?? 0.92,
    maybeThreshold: typeCfg.maybeThreshold ?? 0.7,
    autoAcceptThreshold: typeCfg.autoAcceptThreshold ?? null,
    band,
  };
}

export function explainMatch(left, right, scored) {
  const agreed = (scored.compared || []).filter(row => row.agreed === true);
  const disagreed = (scored.compared || []).filter(row => row.agreed === false);
  const missing = (scored.compared || []).filter(row => row.agreed == null);
  return {
    leftId: left.id,
    rightId: right.id,
    leftSource: left.source,
    rightSource: right.source,
    entityType: left.entityType,
    score: scored.probability ?? scored.score,
    probability: scored.probability ?? scored.score,
    weight: scored.weight,
    prior: scored.prior,
    total: scored.weight,
    band: scored.band,
    threshold: scored.threshold,
    maybeThreshold: scored.maybeThreshold,
    exactId: scored.exactId,
    agreed,
    disagreed,
    missing,
    compared: scored.compared,
    sources: [
      { id: left.id, source: left.source, runId: left.runId, timestamp: left.timestamp },
      { id: right.id, source: right.source, runId: right.runId, timestamp: right.timestamp },
    ],
  };
}
