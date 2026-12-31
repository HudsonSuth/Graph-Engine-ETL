// Splink match candidates become pending link proposals in the working graph.
// They are not edges until a reviewer accepts them. Accept, reject, and defer are audited
// actions. A rejection is remembered so the same pair is not proposed again unless the
// compared values change. Auto-accept is off unless a threshold is set.
// STREAMGRAPH_REVIEW=wrong writes candidates as edges and skips the audit.
// test/wrong-review.test.js requires that to fail.
import { createHash } from 'node:crypto';
import { applyAction, listAudit } from './actions.js';
import { REDACTED, canSeeMark, openRecord, parsePropertyMarkings, policyFor } from './markings.js';

export const REVIEW_WRONG = () => process.env.STREAMGRAPH_REVIEW === 'wrong';

const DECISIONS = { accept: 'acceptLink', reject: 'rejectLink', defer: 'deferLink' };

function stableJson(value) {
  if (value === undefined) return 'null';
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map(key => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`;
}

export function proposalId(linkType, leftId, rightId) {
  const [a, b] = [String(leftId), String(rightId)].sort();
  return createHash('sha256').update(`${linkType}\n${a}\n${b}`).digest('hex').slice(0, 32);
}

function comparedOf(match) {
  const rows = Array.isArray(match?.why) ? match.why : (Array.isArray(match?.compared) ? match.compared : []);
  return rows.map(row => ({
    property: row?.property ?? null,
    left: row?.left ?? row?.a ?? null,
    right: row?.right ?? row?.b ?? null,
    weight: row?.weight ?? null,
  }));
}

function recordValues(record) {
  if (!record || typeof record !== 'object') return null;
  if (record.values && typeof record.values === 'object') return record.values;
  if (record.properties && typeof record.properties === 'object') return record.properties;
  return null;
}

export function inputHash(candidate) {
  return createHash('sha256').update(stableJson({
    compared: candidate.compared || [],
    left: recordValues(candidate.left),
    right: recordValues(candidate.right),
  })).digest('hex');
}

function nodeType(graph, id, fallback) {
  return graph.getNode?.(id)?.label || fallback || null;
}

/**
 * Normalized Splink results: `{ id, matches: [{ id, score, why }] }` plus the source records
 * those ids came from. `score` is the match probability. Nothing is written as an edge here
 * unless STREAMGRAPH_REVIEW=wrong.
 */
export function candidatesFromSplink(results, records = []) {
  const byId = new Map();
  for (const record of records || []) if (record?.id != null) byId.set(String(record.id), record);
  const out = [];
  for (const row of results || []) {
    for (const match of row?.matches || []) {
      out.push({
        leftId: String(row.id),
        rightId: String(match.id),
        probability: Number(match.probability ?? match.score),
        compared: comparedOf(match),
        left: byId.get(String(row.id)) || null,
        right: byId.get(String(match.id)) || null,
      });
    }
  }
  return out;
}

function rememberRejection(existing) {
  const prior = Array.isArray(existing?.rejectedHashes) ? existing.rejectedHashes : [];
  if (existing?.status === 'rejected' && existing.inputHash && !prior.includes(existing.inputHash)) return [...prior, existing.inputHash];
  return [...prior];
}

/**
 * Store proposals. An existing rejection of the same pair and the same input hash is skipped.
 * A changed hash is proposed again. Auto-accept runs only when `autoAccept` is a finite number.
 */
export async function propose(graph, { candidates = [], linkType, runId = null, autoAccept = null, leftType = null, rightType = null, tboxId = null, engine = null, sync = null, policy = null } = {}) {
  if (!linkType) throw new Error('linkType is required');
  const threshold = graph.review?.autoAccept ?? null;
  const cutoff = Number.isFinite(autoAccept) ? autoAccept : (Number.isFinite(threshold) ? threshold : null);
  if (REVIEW_WRONG()) {
    const edges = [];
    for (const candidate of candidates) {
      const from = candidate.leftId;
      const to = candidate.rightId;
      graph.upsertEdge(linkType, from, to, { match_probability: candidate.probability, reviewer: 'splink' });
      edges.push(graph.getEdge(`${from}-[${linkType}]->${to}`));
    }
    return { proposals: [], skipped: [], edges, autoAccepted: [] };
  }
  const proposals = [];
  const skipped = [];
  const autoAccepted = [];
  for (const candidate of candidates) {
    const id = proposalId(linkType, candidate.leftId, candidate.rightId);
    const hash = inputHash(candidate);
    const existing = graph.getProposal(id);
    const rejected = new Set(rememberRejection(existing));
    if (rejected.has(hash)) { skipped.push({ id, reason: 'rejected', inputHash: hash }); continue; }
    if (existing && existing.inputHash === hash && existing.status !== 'rejected') {
      skipped.push({ id, reason: existing.status, inputHash: hash });
      continue;
    }
    const row = graph.saveProposal({
      id,
      status: 'pending',
      linkType,
      leftId: String(candidate.leftId),
      rightId: String(candidate.rightId),
      leftType: nodeType(graph, candidate.leftId, candidate.leftType || leftType),
      rightType: nodeType(graph, candidate.rightId, candidate.rightType || rightType),
      probability: Number.isFinite(candidate.probability) ? candidate.probability : null,
      compared: candidate.compared || [],
      sources: [candidate.left, candidate.right].filter(Boolean),
      runId: runId || candidate.runId || null,
      inputHash: hash,
      rejectedHashes: [...rejected],
      reviewer: null,
      reviewedAt: null,
      edgeId: null,
      createdAt: existing?.createdAt,
    });
    proposals.push(row);
    if (cutoff != null && row.probability != null && row.probability >= cutoff) {
      const accepted = await decide(graph, {
        decision: 'accept', proposalId: id, actor: 'auto', tboxId, engine, sync, policy,
      });
      autoAccepted.push(accepted);
    }
  }
  return { proposals: proposals.map(row => presentProposal(graph, graph.getProposal(row.id) || row, policyFor(graph, policy))), skipped, autoAccepted };
}

export async function proposeSplink(graph, opts = {}) {
  const candidates = candidatesFromSplink(opts.results, opts.records);
  return propose(graph, { ...opts, candidates });
}

function fieldVisible(graph, id, label, name, policy) {
  const node = id ? graph.getNode(id) : null;
  const props = node?.props || {};
  const own = parsePropertyMarkings(props.property_markings);
  const mark = (typeof own[name] === 'string' && own[name]) || policy.properties?.[label]?.[name] || null;
  if (!mark) return true;
  return canSeeMark(mark, policy);
}

/** Queue row for a reviewer. Properties above the clearance are redacted. A hidden endpoint is omitted. */
export function presentProposal(graph, row, policy) {
  if (!row) return null;
  const p = policyFor(graph, policy);
  const left = graph.getNode(row.leftId);
  const right = graph.getNode(row.rightId);
  if (left && !openRecord(left, p, { path: 'review' })) return null;
  if (right && !openRecord(right, p, { path: 'review' })) return null;
  const leftLabel = left?.label || row.leftType;
  const rightLabel = right?.label || row.rightType;
  const compared = (row.compared || []).map(field => {
    const name = field.property;
    const seeLeft = fieldVisible(graph, row.leftId, leftLabel, name, p);
    const seeRight = fieldVisible(graph, row.rightId, rightLabel, name, p);
    const see = seeLeft && seeRight;
    return {
      property: name,
      left: see ? field.left : REDACTED,
      right: see ? field.right : REDACTED,
      weight: field.weight ?? null,
      agreed: field.agreed ?? null,
      score: field.score ?? null,
    };
  });
  const sources = (row.sources || []).map((source, index) => {
    const id = source?.id != null ? String(source.id) : (index === 0 ? row.leftId : row.rightId);
    const label = id === row.leftId ? leftLabel : rightLabel;
    const values = recordValues(source) || {};
    const out = {};
    for (const [key, value] of Object.entries(values)) out[key] = fieldVisible(graph, id, label, key, p) ? value : REDACTED;
    return { id, values: out };
  });
  return {
    id: row.id,
    status: row.status,
    linkType: row.linkType,
    leftId: row.leftId,
    rightId: row.rightId,
    leftType: row.leftType,
    rightType: row.rightType,
    probability: row.probability,
    compared,
    sources,
    runId: row.runId,
    inputHash: row.inputHash,
    reviewer: row.reviewer,
    reviewedAt: row.reviewedAt,
    edgeId: row.edgeId,
  };
}

export function listQueue(graph, { policy = null, status = null } = {}) {
  const p = policyFor(graph, policy);
  return graph.listProposals({ status }).map(row => presentProposal(graph, row, p)).filter(Boolean);
}

/**
 * Accept, reject, or defer one proposal. Each decision is an audited action.
 * Accept writes a typed link whose props name the proposal and the reviewer.
 */
export async function decide(graph, { decision, proposalId, actor, tboxId = null, engine = null, sync = null, policy = null } = {}) {
  const action = DECISIONS[decision];
  if (!action) throw new Error(`Unknown review decision ${decision}`);
  const proposal = graph.getProposal(proposalId);
  if (REVIEW_WRONG()) {
    if (decision === 'accept' && proposal) {
      graph.upsertEdge(proposal.linkType, proposal.leftId, proposal.rightId, { match_probability: proposal.probability });
    } else if (proposal && decision === 'reject') {
      graph.saveProposal({ ...proposal, status: 'rejected', rejectedHashes: [...new Set([...proposal.rejectedHashes, proposal.inputHash])] });
    }
    return { action, actor, result: 'applied', allow: true, audit: null, proposalId };
  }
  const parameters = { proposalId };
  if (proposal) {
    parameters.type = proposal.linkType;
    parameters.from = { type: proposal.leftType || graph.getNode(proposal.leftId)?.label, id: proposal.leftId };
    parameters.to = { type: proposal.rightType || graph.getNode(proposal.rightId)?.label, id: proposal.rightId };
  }
  const result = await applyAction(graph, { action, actor, parameters }, {
    tboxId: tboxId || graph.validation?.tbox, engine, sync,
  });
  const stored = graph.getProposal(proposalId);
  return {
    ...result,
    proposal: stored ? presentProposal(graph, stored, policyFor(graph, policy)) : null,
  };
}

export { listAudit };
