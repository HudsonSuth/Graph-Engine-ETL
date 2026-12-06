#!/usr/bin/env node
// Data-analysis agent demo (plan L8): the model (or a canned --fake script) calls code_exec
// to summarise sales.csv inside the Docker/WSL sandbox. Exec waits for approval unless --yes.
//
//   npm run demo:data-analysis -- --fake --yes
//   options: --model <name>  --data <dir>  --quiet  --yes
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { MemorySaver } from '@langchain/langgraph';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { runAgentFlow, resumeAgentFlow, messageText } from '../../src/agents/compiler.js';
import { makeCodeExecTool } from '../../src/agents/code-exec-tool.js';
import { RunGuard } from '../../src/llm/limits.js';
import { FakeChatModel, GOOD_KEY } from '../../test/fixtures/fake-chat-model.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOY = join(HERE, '../dev-system/toy');

const ANALYSIS = `import csv
from stats import mean, total
rows = list(csv.DictReader(open('sales.csv')))
xs = [float(r['amount']) for r in rows]
print('mean', mean(xs))
print('total', total(xs))
`;

function toyFiles() {
  return {
    'stats.py': readFileSync(join(TOY, 'stats.py'), 'utf8'),
    'sales.csv': readFileSync(join(TOY, 'sales.csv'), 'utf8'),
  };
}

export async function runDataAnalysis(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-data-analysis'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const subject = engine.subject('owner');
  let model;
  if (o.fake) model = new FakeChatModel({ apiKey: GOOD_KEY });
  else {
    const h = createHarness({ dataDir, engine, env: { ...process.env }, ollamaURL: o.ollamaUrl, log: () => {} });
    const name = o.model || 'local-llama';
    model = await h.getChatModel(name, { subject, flow, node: { id: 'model' } });
  }
  const files = toyFiles();
  const tools = [makeCodeExecTool({ engine, subject, log })];
  const orig = tools[0].invoke.bind(tools[0]);
  tools[0].invoke = (args, extra) => orig({ ...args, files: { ...files, ...(args.files || {}) } }, extra);
  const checkpointer = new MemorySaver();
  const ctx = { model, tools, subject, engine, checkpointer, guard: new RunGuard(flow.limits || {}) };
  const input = o.fake
    ? `Analyse sales.csv in the sandbox. [tool:code_exec]\nUse this script:\n${ANALYSIS}`
    : (o.topic || 'Analyse sales.csv: print the mean and total amount.');
  const threadId = o.threadId || `analysis-${Date.now()}`;
  log(o.fake ? 'fake model (deterministic, no network)' : 'live model');
  let r = await runAgentFlow({ flow, ctx, input, threadId });
  if (r.status === 'interrupted' && (o.yes || o.approve)) {
    log('approval: yes (sandbox exec)');
    r = await resumeAgentFlow({ flow, ctx, threadId, decision: 'yes' });
  }
  log(`status: ${r.status}`);
  const last = messageText((r.messages || []).at(-1));
  if (last) log(last);
  if (r.status === 'interrupted') log('paused for sandbox approval; re-run with --yes to approve.');
  return { status: r.status, text: last, interrupts: r.interrupts };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isMain) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { fake: { type: 'boolean' }, yes: { type: 'boolean' }, approve: { type: 'boolean' }, model: { type: 'string' }, 'ollama-url': { type: 'string' }, data: { type: 'string' }, quiet: { type: 'boolean' } },
  });
  runDataAnalysis({
    topic: positionals.join(' ') || undefined,
    fake: values.fake, yes: values.yes || values.approve, model: values.model, ollamaUrl: values['ollama-url'], data: values.data, quiet: values.quiet,
  }).catch(e => { console.error(e.message || e); process.exit(1); });
}
