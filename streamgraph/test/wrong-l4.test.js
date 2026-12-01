// Proof the L4 suite catches a build with no ACL filter or per-hit re-check on vector hits, mixed embedding models
// instead of a refusal and a re-index, an uncapped graph neighbourhood that ignores ABAC, and no local vector store.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L4 suite fails against the broken implementation', () => {
  const file = fileURLToPath(new URL('./l4.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L4: 'broken' }, logFile: testOutput('wrong-l4-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A4.1 without OpenSearch the local store answers vector queries',
    'A4.1 when OpenSearch does not answer, the local store is used',
    'A4.1 the agent route builds data/agent-vectors.db and retrieves from it',
    'A4.3 the agent route refuses a query embedded by another model and reports it',
    'A4.2 OpenSearch: the analyst cannot retrieve a type they cannot read (filter in the query)',
    'A4.2 a store that ignores the filter is still caught by the per-hit re-check',
    'A4.2 local store: the analyst cannot retrieve the type by vector, text or hybrid',
    'A4.3 local store refuses vectors and queries from another embedding model',
    'A4.3 a query from another model is not mixed in: graph text only, and the mismatch is reported',
    'A4.3 local store: re-embedding the graph with a new model rebuilds the index; old vectors are refused',
    'A4.3 local store reindex() re-embeds every stored text with the new model',
    'A4.3 OpenSearch: the index records its model; a new model rebuilds it and a query from another model is refused',
    'A4.4 graph mode caps the neighbourhood at maxNodes (hard cap 200) and hops (max 3)',
    'A4.4 hops are cut back while the cost estimate is over the limit',
    'A4.4 graph mode does not return or walk through nodes the caller cannot read',
    'Q&A demo (fake models): answers cite sources; the analyst cannot retrieve the incident report',
    'Q&A demo re-indexes when the embedding model changes',
  ];
  const out = r.stdout || r.out || '';
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-1500)}`);
});
