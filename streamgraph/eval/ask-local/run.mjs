// Optional live eval for local Ask. Skips cleanly when Ollama is not running.
//   npm run eval:ask-local
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startCombined } from '../../explore/combined.js';
import { loadConfig } from '../../explore/server/app.js';
import { startFiboDemo } from '../../explore/demos/fibo/run.js';
import { ollamaConfig } from '../../explore/server/nl/ask-mode.js';
import { enableDemoLocal } from '../../src/demo-local.js';

enableDemoLocal();

const questions = JSON.parse(readFileSync(new URL('./questions.json', import.meta.url), 'utf8'));
const cfg = ollamaConfig();

async function ollamaUp() {
  try {
    const r = await fetch(`${cfg.url}/api/tags`, { signal: AbortSignal.timeout(1500) });
    return r.ok;
  } catch {
    return false;
  }
}

async function ask(base, question) {
  const r = await fetch(`${base}/api/explore/nl-ask`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ question, mode: 'local' }),
  });
  return r.json();
}

function score(item, body) {
  if (!body?.understood || !body.plan) return false;
  if (item.expectIntent && body.plan.intent !== item.expectIntent) return false;
  if (item.expectType && !(body.plan.nodeTypes || []).includes(item.expectType)) return false;
  if (item.expectOp && body.plan.analytics?.op !== item.expectOp) return false;
  return true;
}

if (!(await ollamaUp())) {
  console.log(`Ollama is not running at ${cfg.url}. Live eval skipped.`);
  process.exit(0);
}

const shopDir = mkdtempSync(join(tmpdir(), 'sg-ask-eval-shop-'));
const fiboDir = mkdtempSync(join(tmpdir(), 'sg-ask-eval-fibo-'));
const flow = fileURLToPath(new URL('../../demo/flow.json', import.meta.url));
const shop = await startCombined({ port: 0, dataDir: shopDir, flowPath: flow, demo: true, runAtBoot: true, log: () => {}, config: loadConfig(join(shopDir, 'none.json')) });
const fibo = await startFiboDemo({ port: 0, dataDir: fiboDir, log: () => {} });
const bases = { shop: `http://127.0.0.1:${shop.port}`, fibo: `http://127.0.0.1:${fibo.port}` };

let pass = 0;
const rows = [];
try {
  for (const item of questions) {
    const body = await ask(bases[item.demo], item.question);
    const ok = score(item, body);
    if (ok) pass++;
    rows.push({ ...item, ok, intent: body?.plan?.intent || null, answer: body?.answer || body?.error || '' });
    console.log(`${ok ? 'PASS' : 'FAIL'} [${item.demo}] ${item.question} -> ${body?.plan?.intent || body?.answer || 'no plan'}`);
  }
} finally {
  await shop.close();
  await fibo.close?.();
  for (const dir of [shopDir, fiboDir]) {
    try { rmSync(dir, { recursive: true, force: true }); } catch { /* Windows lock */ }
  }
}

const accuracy = questions.length ? pass / questions.length : 0;
console.log(`accuracy ${pass}/${questions.length} (${(accuracy * 100).toFixed(1)}%) model=${cfg.model} url=${cfg.url}`);
if (process.argv.includes('--json')) console.log(JSON.stringify({ pass, total: questions.length, accuracy, rows }, null, 2));
