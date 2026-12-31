// Match explanations go through the existing human-review queue. Accept, reject,
// and split are audited actions. A rejection is remembered so the same pair is
// not proposed again. STREAMGRAPH_REVIEW=wrong still skips the audit.
import { applyAction, listAudit } from '../actions.js';
import { propose, proposalId, listQueue, presentProposal } from '../review.js';
import { policyFor } from '../markings.js';
import { RECORD_MATCH_WRONG } from './wrong.js';

export async function queueMatches(graph, engine, { runId = null, linkType = null, policy = null } = {}) {
  const type = linkType || engine.cfg.linkType || 'SAME_AS';
  const candidates = [];
  for (const pair of engine.pendingMatches()) {
    if (engine.isRejected(pair.leftId, pair.rightId, pair.hash) && !RECORD_MATCH_WRONG()) continue;
    const left = engine.records.get(pair.leftId);
    const right = engine.records.get(pair.rightId);
    candidates.push({
      leftId: pair.leftId,
      rightId: pair.rightId,
      probability: pair.probability ?? pair.score,
      compared: (pair.compared || []).map(row => ({
        property: row.property,
        left: row.left,
        right: row.right,
        weight: row.weight,
        agreed: row.agreed,
        level: row.level,
        score: row.score,
      })),
      left: left ? { id: left.id, values: left.fields, source: left.source, runId: left.runId, timestamp: left.timestamp } : null,
      right: right ? { id: right.id, values: right.fields, source: right.source, runId: right.runId, timestamp: right.timestamp } : null,
      leftType: left?.entityType,
      rightType: right?.entityType,
      runId,
    });
  }
  return propose(graph, {
    candidates,
    linkType: type,
    runId,
    policy,
  });
}

export function matchQueue(graph, engine, { policy = null, status = null } = {}) {
  const p = policyFor(graph, policy);
  const rows = listQueue(graph, { policy: p, status });
  return rows.map(row => {
    const explanation = engine.viewExplain(row.leftId, row.rightId, p);
    return {
      ...row,
      explanation,
      score: explanation?.probability ?? row.probability,
      probability: explanation?.probability ?? row.probability,
      weight: explanation?.weight ?? null,
      band: explanation?.band ?? null,
      sources: explanation?.sources || row.sources,
    };
  }).filter(row => row.explanation);
}

async function audit(graph, { action, actor, parameters, tboxId, engine, sync }) {
  return applyAction(graph, { action, actor, parameters }, { tboxId: tboxId || graph.validation?.tbox, engine, sync });
}

export async function decideMatch(graph, matcher, {
  decision, proposalId: id, actor, clusterId = null, recordId = null,
  tboxId = null, engine = null, sync = null, policy = null,
} = {}) {
  if (decision === 'split') {
    const proposal = id ? graph.getProposal(id) : null;
    const cluster = clusterId || matcher.recordCluster.get(proposal?.leftId) || matcher.recordCluster.get(recordId);
    const splitId = recordId || proposal?.rightId;
    if (RECORD_MATCH_WRONG()) {
      matcher.split(cluster, splitId);
      return { action: 'splitMatch', actor, result: 'applied', allow: true, audit: null };
    }
    const result = await audit(graph, {
      action: 'splitMatch',
      actor,
      parameters: { clusterId: cluster, recordId: splitId, proposalId: id || null, reviewer: actor },
      tboxId, engine, sync,
    });
    if (result.result === 'applied') matcher.split(cluster, splitId);
    return { ...result, cluster: matcher.getCluster(matcher.recordCluster.get(splitId)) };
  }

  const proposal = graph.getProposal(id);
  if (!proposal) throw new Error('proposal not found');
  if (decision === 'accept') {
    if (RECORD_MATCH_WRONG()) {
      matcher.accept(proposal.leftId, proposal.rightId);
      graph.upsertEdge(proposal.linkType, proposal.leftId, proposal.rightId, { match_probability: proposal.probability });
      return { action: 'acceptMatch', actor, result: 'applied', allow: true, audit: null };
    }
    const result = await audit(graph, {
      action: 'acceptMatch',
      actor,
      parameters: {
        proposalId: id,
        type: proposal.linkType,
        from: { type: proposal.leftType, id: proposal.leftId },
        to: { type: proposal.rightType, id: proposal.rightId },
        reviewer: actor,
      },
      tboxId, engine, sync,
    });
    if (result.result === 'applied') matcher.accept(proposal.leftId, proposal.rightId);
    return { ...result, proposal: presentProposal(graph, graph.getProposal(id), policyFor(graph, policy)) };
  }
  if (decision === 'reject') {
    if (RECORD_MATCH_WRONG()) {
      matcher.reject(proposal.leftId, proposal.rightId);
      return { action: 'rejectMatch', actor, result: 'applied', allow: true, audit: null };
    }
    const result = await audit(graph, {
      action: 'rejectMatch',
      actor,
      parameters: {
        proposalId: id,
        type: proposal.linkType,
        from: { type: proposal.leftType, id: proposal.leftId },
        to: { type: proposal.rightType, id: proposal.rightId },
        reviewer: actor,
      },
      tboxId, engine, sync,
    });
    if (result.result === 'applied') matcher.reject(proposal.leftId, proposal.rightId);
    return { ...result, proposal: presentProposal(graph, graph.getProposal(id), policyFor(graph, policy)) };
  }
  throw new Error(`Unknown match decision ${decision}`);
}

export { listAudit, proposalId };
