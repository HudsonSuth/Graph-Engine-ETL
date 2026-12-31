// Write source records, golden records, and provenance links. Source records
// are upserted, never deleted. Matching stays off unless the caller enables it.
import { nodeId } from '../graph.js';

export function sourceNodeId(record) {
  return record.id.includes(':') ? record.id : nodeId(record.entityType, record.id);
}

export function persistSources(graph, records) {
  for (const record of records) {
    const id = sourceNodeId(record);
    const label = record.entityType === 'organization' ? 'Organization'
      : record.entityType === 'person' ? 'Person'
        : record.entityType === 'place' ? 'Place'
          : record.entityType === 'account' ? 'Account'
            : 'Record';
    const key = id.includes(':') ? id.slice(id.indexOf(':') + 1) : id;
    graph.upsertNode(id, label, key, {
      ...(record.properties || {}),
      name: record.name || record.legalName || record.NAME || record.InstitutionName || record.properties?.name,
      dataSource: record.source,
      recordId: record.id,
      source_run: record.runId,
      ingested_at: record.timestamp,
      marking: record.marking,
      property_markings: record.propertyMarkings,
    });
  }
}

export function persistMatches(graph, engine) {
  const kept = new Set();
  for (const cluster of engine.listClusters()) {
    if (cluster.memberIds.length < 2) continue;
    const golden = cluster.golden;
    kept.add(golden.id);
    graph.upsertNode(golden.id, 'GoldenRecord', golden.clusterId, {
      name: golden.label,
      entityType: golden.entityType,
      clusterId: golden.clusterId,
      sourceCount: golden.sourceCount,
      fields: golden.fields,
      sources: golden.sources,
    });
    for (const member of cluster.memberIds) {
      const record = engine.records.get(member);
      if (!record) continue;
      if (!graph.getNode(member)) {
        persistSources(graph, [{ ...record, properties: record.original, name: record.fields.name }]);
      }
      graph.upsertEdge('SOURCE_OF', member, golden.id, {
        source: record.source,
        runId: record.runId,
        timestamp: record.timestamp,
      });
    }
  }
  return { golden: kept.size };
}

export function sourceRecordsIntact(graph, recordIds) {
  return recordIds.every(id => graph.getNode(id));
}
