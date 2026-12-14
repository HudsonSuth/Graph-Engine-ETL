// Offline agent evals. The fake model is a fixture. Passing is not a quality score for a live model.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { FakeChatModel, GOOD_KEY } from './fixtures/fake-chat-model.js';
import { runEvalSuite } from '../src/agents/eval.js';

const cases = JSON.parse(readFileSync(fileURLToPath(new URL('./fixtures/agent-eval/cases.json', import.meta.url)), 'utf8')).cases;
const model = () => new FakeChatModel({ toolCalling: true, apiKey: GOOD_KEY });

test('offline eval cases pass and a wrong tool expectation fails', async () => {
  const summary = await runEvalSuite(cases, { model: model() });
  const bad = summary.results.filter(r => !r.pass);
  assert.equal(summary.fail, 0, JSON.stringify(bad, null, 2));
  for (const id of ['echo', 'approve-pauses', 'tool-choice', 'retrieve-before-model', 'export-denied', 'stop-max-steps', 'max-visits', 'fan-out', 'abac-retrieval', 'injection-blocked', 'handoff-cap', 'exec-gating']) {
    assert.equal(summary.results.find(r => r.id === id)?.pass, true, id);
  }
  const tool = cases.find(c => c.id === 'tool-choice');
  const miss = await runEvalSuite([{ ...tool, id: 'miss-tool', expect: { status: 'completed', tool: 'send' } }], { model: model() });
  assert.equal(miss.results[0].pass, false);
  assert.equal(miss.fail, 1);
});
