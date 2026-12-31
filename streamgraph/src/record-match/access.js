// Access filtering for matches and golden records. Hidden sources, fields, and
// counts stay hidden. Uses the same markings clearance as the rest of StreamGraph.
import { REDACTED, canSeeMark, compilePolicy, openRecord, parsePropertyMarkings, policyFor } from '../markings.js';

function asGraphRecord(record) {
  return {
    id: record.id,
    label: record.entityType,
    type: record.entityType,
    props: {
      ...(record.original || {}),
      ...(record.fields || {}),
      marking: record.marking || undefined,
      property_markings: record.propertyMarkings || undefined,
    },
  };
}

export function canSeeSource(record, policy) {
  if (!record) return false;
  const p = policy?.compiled ? policy : compilePolicy(policy || {});
  return openRecord(asGraphRecord(record), p, { path: 'record-match' }) != null;
}

export function visibleField(record, field, policy) {
  if (!canSeeSource(record, policy)) return false;
  const p = policy?.compiled ? policy : compilePolicy(policy || {});
  const own = parsePropertyMarkings(record.propertyMarkings);
  const mark = (typeof own[field] === 'string' && own[field]) || p.properties?.[record.entityType]?.[field] || null;
  if (!mark) return true;
  return canSeeMark(mark, p);
}

export function presentRecord(record, policy) {
  if (!canSeeSource(record, policy)) return null;
  const fields = {};
  for (const [key, value] of Object.entries(record.fields || {})) {
    fields[key] = visibleField(record, key, policy) ? value : REDACTED;
  }
  return {
    id: record.id,
    source: record.source,
    entityType: record.entityType,
    runId: record.runId,
    timestamp: record.timestamp,
    label: visibleField(record, 'name', policy) ? record.label : REDACTED,
    fields,
  };
}

export function presentGolden(golden, recordsById, policy) {
  if (!golden) return null;
  const visibleMembers = (golden.recordIds || [])
    .map(id => recordsById.get(id))
    .filter(record => canSeeSource(record, policy));
  if (!visibleMembers.length) return null;
  const fields = {};
  for (const [name, picked] of Object.entries(golden.fields || {})) {
    const winner = recordsById.get(picked.recordId);
    if (winner && visibleField(winner, name, policy) && canSeeSource(winner, policy)) {
      fields[name] = { ...picked };
      continue;
    }
    const fallback = visibleMembers.find(record => record.fields[name] != null && visibleField(record, name, policy));
    if (fallback) {
      fields[name] = {
        value: fallback.fields[name],
        source: fallback.source,
        recordId: fallback.id,
        runId: fallback.runId,
        timestamp: fallback.timestamp,
        strategy: picked.strategy,
      };
    }
  }
  const sources = visibleMembers.map(record => presentRecord(record, policy)).filter(Boolean);
  return {
    id: golden.id,
    clusterId: golden.clusterId,
    entityType: golden.entityType,
    label: fields.name?.value || sources[0]?.label || golden.clusterId,
    fields,
    sources,
    sourceCount: sources.length,
    recordIds: sources.map(row => row.id),
  };
}

export function presentCluster(cluster, recordsById, policy) {
  const members = (cluster.memberIds || [])
    .map(id => presentRecord(recordsById.get(id), policy))
    .filter(Boolean);
  if (!members.length) return null;
  const golden = presentGolden(cluster.golden, recordsById, policy);
  return {
    id: cluster.id,
    entityType: cluster.entityType,
    label: golden?.label || members[0].label,
    memberCount: members.length,
    members,
    sources: [...new Set(members.map(m => m.source))],
    golden,
  };
}

export function presentExplanation(explanation, recordsById, policy) {
  if (!explanation) return null;
  const left = recordsById.get(explanation.leftId);
  const right = recordsById.get(explanation.rightId);
  if (!canSeeSource(left, policy) || !canSeeSource(right, policy)) return null;
  const compared = (explanation.compared || []).map(row => {
    const see = visibleField(left, row.property, policy) && visibleField(right, row.property, policy);
    return {
      ...row,
      left: see ? row.left : REDACTED,
      right: see ? row.right : REDACTED,
    };
  });
  return {
    ...explanation,
    compared,
    agreed: compared.filter(row => row.agreed),
    disagreed: compared.filter(row => !row.agreed && (row.left != null || row.right != null)),
    sources: [presentRecord(left, policy), presentRecord(right, policy)],
  };
}

export function matchPolicy(graph, override) {
  return policyFor(graph, override);
}
