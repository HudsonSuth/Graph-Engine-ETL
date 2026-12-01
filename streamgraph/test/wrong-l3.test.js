// Proof the plan-L3 suite catches a build that ignores maxVisits and JSONata routes, sends one Send branch, skips the
// state schema, publishes an invalid agent.runs event instead of sending it to the DLQ, re-runs a crashed thread from
// its input (its tool runs twice), and lets web_search send a query without export rights. Runs offline.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L3 suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./l3.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L3: 'broken' }, timeout: 240000, logFile: testOutput('wrong-l3-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A3.1 a JSONata router loops while its condition holds, then takes the default edge',
    'A3.1 a JSONata router reads state written by a transform and by a model output key',
    'A3.1 edge maxVisits: a spent loop edge is skipped and the run leaves by the default edge',
    'A3.1 maxVisits with no other way out stops the run as stopped:maxVisits and keeps the checkpoint',
    'A3.3 a state update that violates the JSON Schema fails the step',
    'A3.3 x-reducer append and add combine updates; keys outside the schema are refused',
    'A3.4 send_map fans out 5 branches with Send and reduces all 5 results',
    'A3.4 a model worker answers each item and the answers are reduced in order of index',
    'A3.5 agent.runs events validate against the contract and an invalid one goes to the DLQ',
    'A3.2 kill the server mid-run, restart, continue: the run finishes and the tool is not run again',
    'L3 demo: web_search refuses without export and sends nothing; with export it sends one query',
    'L3 demo: the web-search agent runs end to end on the fake model and saved results',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-1500)}`);
});
