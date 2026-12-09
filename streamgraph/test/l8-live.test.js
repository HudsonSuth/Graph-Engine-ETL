// Live L8 sandbox tests. Skip cleanly when Docker/WSL is not available (this box has no Docker).
// CI sets STREAMGRAPH_SANDBOX_REQUIRED=1 so a missing runtime fails the job instead of skipping.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { detectRuntime, runSandbox, SANDBOX_IMAGE } from '../src/agents/sandbox.js';
import { makeCodeExecTool } from '../src/agents/code-exec-tool.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { wrapTool } from '../src/agents/tool-wrap.js';

const required = process.env.STREAMGRAPH_SANDBOX_REQUIRED === '1';
let runtime = { ok: false, reason: 'not probed yet' };
let skip = 'probing sandbox runtime';

before(async () => {
  runtime = await detectRuntime({ timeoutMs: 8000 });
  if (!runtime.ok) {
    if (required) throw new Error(`STREAMGRAPH_SANDBOX_REQUIRED=1 but no Docker/WSL: ${runtime.reason}`);
    skip = runtime.reason || 'Docker or WSL is not available';
  } else skip = false;
});

test('the sandbox can run a short Python script as a non-root user', { timeout: 120000 }, async (t) => {
  if (skip) { t.skip(skip); return; }
  const r = await runSandbox({
    code: 'import os, pathlib\nprint("ok-sandbox", os.getuid(), pathlib.Path("/work/main.py").exists())\n',
    limits: { timeoutSeconds: 20, memoryMb: 256, cpus: 0.5 },
    runtime,
  });
  assert.equal(r.status, 'completed', r.stderr || r.stdout || r.status);
  assert.match(r.stdout, /ok-sandbox/);
  assert.doesNotMatch(r.stderr || '', /Permission denied/);
});

test('A8.1 with no network inside the sandbox, an egress attempt fails', { timeout: 120000 }, async (t) => {
  if (skip) { t.skip(skip); return; }
  const r = await runSandbox({
    code: 'import socket\nsocket.create_connection(("1.1.1.1", 443), timeout=3)\nprint("REACHED")\n',
    network: false,
    limits: { timeoutSeconds: 20, memoryMb: 256, cpus: 0.5 },
    runtime,
  });
  assert.notEqual(r.status, 'unavailable');
  assert.notEqual(r.status, 'completed');
  assert.doesNotMatch(r.stdout || '', /REACHED/);
  assert.doesNotMatch(r.stderr || '', /Permission denied/);
  assert.ok(/Network is unreachable|Network unreachable|Name or service not known|Temporary failure|timed out|Isolation|errno/i.test(r.stderr || r.stdout || ''), r.stderr || r.stdout || r.status);
});

test('A8.2 a time limit kills the process', { timeout: 60000 }, async (t) => {
  if (skip) { t.skip(skip); return; }
  const r = await runSandbox({
    code: 'import time\ntime.sleep(60)\nprint("TOO_LONG")\n',
    limits: { timeoutSeconds: 3, memoryMb: 256, cpus: 0.5 },
    runtime,
  });
  assert.ok(r.timedOut || r.status === 'stopped:timeout', JSON.stringify({ status: r.status, timedOut: r.timedOut, exit: r.exitCode, err: r.stderr }));
  assert.doesNotMatch(r.stdout || '', /TOO_LONG/);
  assert.doesNotMatch(r.stderr || '', /Permission denied/);
});

test('A8.4 the host is not mounted; changes come back only as a diff artifact', { timeout: 120000 }, async (t) => {
  if (skip) { t.skip(skip); return; }
  const repo = mkdtempSync(join(tmpdir(), 'sg-l8-repo-'));
  mkdirSync(repo, { recursive: true });
  writeFileSync(join(repo, 'keep.txt'), 'original\n');
  const before = createHash('sha256').update(readFileSync(join(repo, 'keep.txt'))).digest('hex');
  const r = await runSandbox({
    code: 'open("keep.txt","w").write("changed\\n")\nopen("new.txt","w").write("added\\n")\nprint("wrote")\n',
    files: { 'keep.txt': 'original\n' },
    runtime,
    limits: { timeoutSeconds: 20, memoryMb: 256 },
  });
  assert.equal(r.status, 'completed', r.stderr);
  assert.match(r.diff, /keep\.txt/);
  assert.match(r.diff, /new\.txt/);
  assert.equal(createHash('sha256').update(readFileSync(join(repo, 'keep.txt'))).digest('hex'), before, 'the host file must be unchanged');
});

test('live exec output is UNTRUSTED and uses the pinned official image', { timeout: 120000 }, async (t) => {
  if (skip) { t.skip(skip); return; }
  const policy = new PolicyStore();
  const engine = new AbacEngine(policy);
  const tool = wrapTool(makeCodeExecTool({ engine, subject: engine.subject('owner'), run: (o) => runSandbox({ ...o, runtime }) }));
  const out = await tool.invoke({ code: 'print("hello-sandbox")' });
  assert.match(out, /<untrusted-data>/);
  assert.match(out, /hello-sandbox/);
  assert.match(out, new RegExp(SANDBOX_IMAGE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});
