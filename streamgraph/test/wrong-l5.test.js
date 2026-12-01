// Proof the plan-L5 suite catches a build that stamps any resume as human:whsutherland (UI preview and MCP too),
// writes human: claims from model output (wiki drafts, graph upserts, sinks), lets an untrusted read reach a write
// step unchecked, ignores the tool allowlist (the injection fixture deletes), and answers MCP elicitations on its own.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L5 suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./l5.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L5: 'broken' }, timeout: 240000, logFile: testOutput('wrong-l5-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A5.1 another person, or the owner previewing as someone else, is never stamped as the human',
    'A5.1 MCP agent_resume on an approval interrupt is refused and kept on the thread; the UI can still answer',
    'MCP elicitation: the request is a pending item; it needs answers, MCP cannot answer, the UI answer resumes it',
    'A5.2 wiki_write_draft writes a generated draft, and a model output claiming a human: actor is refused',
    'A5.2 graph_upsert and sink refuse model output carrying human: actors; graph_upsert stamps the agent',
    'A5.3 an untrusted-read node wired to a write step without an interrupt fails validation',
    'A5.4 the injection fixture causes no tool call outside the allowlist, and the attempt is logged',
    'A5.4 only allowlisted tools are offered to the model, and a blocked call is a tool.blocked event',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-1500)}`);
});
