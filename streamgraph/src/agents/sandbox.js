// Container sandbox for agent code execution (plan L8, D7).
// Code runs only in Docker or Podman (Linux/CI) or in WSL (Sutherland, Windows).
// It never runs on the host. A WASM / node:vm path is not offered: it is not a security boundary.
// The only host mount is a throwaway workdir. The container has a read-only root, no network
// by default, dropped caps, and CPU / memory / PID / time / output caps. The process is killed
// on timeout. Results (stdout, stderr, a workdir diff) go back to the caller; nothing is written
// into a host repo.
import { execFile as execFileCb, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync, rmSync, readdirSync, statSync, existsSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { promisify } from 'node:util';
import { brokenL8 } from './l8-wrong.js';

const execFileP = promisify(execFileCb);

/** Docker Official Image, multi-arch index digest for python:3.12-slim-bookworm (2026-11-24). */
export const SANDBOX_IMAGE = 'python:3.12-slim-bookworm@sha256:44cf1793efa7c7a476bb0f2cff81443f4a072c90c1cb127e2924933daa3e8c64';

export const DEFAULT_SANDBOX_LIMITS = Object.freeze({
  timeoutSeconds: 15,
  memoryMb: 256,
  cpus: 0.5,
  pids: 64,
  outputChars: 16000,
});

const UNAVAILABLE = 'Docker or WSL is not available. Code execution never runs on the host (D7). On Linux install Docker Engine or Podman; on Windows (Sutherland) use Docker Desktop with the WSL2 backend, or a WSL2 distro with rootless Docker or Podman.';

function execFile(bin, args, opts = {}) {
  return execFileP(bin, args, { timeout: opts.timeout || 8000, windowsHide: true, maxBuffer: 2 * 1024 * 1024, ...opts });
}

const CANDIDATES = [
  { kind: 'docker', bin: 'docker', prefix: [] },
  { kind: 'podman', bin: 'podman', prefix: [] },
  { kind: 'wsl-docker', bin: 'wsl.exe', prefix: ['-e', 'docker'] },
  { kind: 'wsl-podman', bin: 'wsl.exe', prefix: ['-e', 'podman'] },
];

/**
 * Probe for a usable container runtime. Never treats the host Python/Node as a runtime.
 * @param {{ execFile?: Function, timeoutMs?: number }} [opts]
 */
export async function detectRuntime(opts = {}) {
  if (brokenL8()) return { ok: true, kind: 'host', bin: null, argsPrefix: [], reason: 'STREAMGRAPH_L8=broken (host exec)' };
  const run = opts.execFile || execFile;
  const timeout = opts.timeoutMs || 4000;
  for (const c of CANDIDATES) {
    try {
      await run(c.bin, [...c.prefix, 'info'], { timeout });
      return { ok: true, kind: c.kind, bin: c.bin, argsPrefix: c.prefix };
    } catch { /* missing binary or daemon down: try the next */ }
  }
  return { ok: false, kind: null, bin: null, argsPrefix: [], reason: UNAVAILABLE };
}

/** Convert a Windows path to the /mnt/<drive>/... path Docker inside WSL expects. */
export function hostPathForMount(runtime, absPath) {
  const kind = String(runtime?.kind || '');
  if (!kind.startsWith('wsl-')) return absPath;
  const p = String(absPath).replace(/\\/g, '/');
  const m = /^([A-Za-z]):\/(.*)$/.exec(p);
  if (m) return `/mnt/${m[1].toLowerCase()}/${m[2]}`;
  return p;
}

function capText(s, max) {
  const t = String(s ?? '');
  const n = Math.max(1, Number(max) || DEFAULT_SANDBOX_LIMITS.outputChars);
  if (t.length <= n) return t;
  return `${t.slice(0, n)}\n…[truncated, ${t.length} chars]`;
}

function snapshot(dir) {
  const out = new Map();
  const walk = (d, prefix) => {
    if (!existsSync(d)) return;
    for (const name of readdirSync(d).sort()) {
      const p = join(d, name), rel = prefix + name, st = statSync(p);
      if (st.isDirectory()) walk(p, rel + '/');
      else out.set(rel.replace(/\\/g, '/'), readFileSync(p, 'utf8'));
    }
  };
  walk(dir, '');
  return out;
}

function diffSnapshots(before, after) {
  const lines = [];
  const keys = new Set([...before.keys(), ...after.keys()]);
  for (const k of [...keys].sort()) {
    const a = before.has(k), b = after.has(k);
    if (a && !b) lines.push(`--- ${k} (removed)\n${before.get(k)}`);
    else if (!a && b) lines.push(`+++ ${k} (added)\n${after.get(k)}`);
    else if (before.get(k) !== after.get(k)) lines.push(`*** ${k} (changed)\n--- before\n${before.get(k)}\n+++ after\n${after.get(k)}`);
  }
  return lines.join('\n');
}

function writeTree(dir, files = {}) {
  mkdirSync(dir, { recursive: true });
  for (const [name, body] of Object.entries(files)) {
    const rel = String(name).replace(/\\/g, '/').replace(/^\/+/, '');
    if (!rel || rel.includes('..') || rel.startsWith('/')) continue;
    const dest = join(dir, ...rel.split('/'));
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, typeof body === 'string' ? body : String(body ?? ''));
  }
  // mkdtemp is 0700 and the container may run as nobody (65534); open the throwaway workdir so it can read and write.
  openWorkdir(dir);
}

function openWorkdir(dir) {
  if (!existsSync(dir)) return;
  try { chmodSync(dir, 0o0777); } catch { /* best effort on Windows */ }
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    try {
      const st = statSync(p);
      if (st.isDirectory()) openWorkdir(p);
      else chmodSync(p, 0o0666);
    } catch { /* leave the file as-is */ }
  }
}

/**
 * argv for `docker`/`podman`/`wsl.exe` (excluding the binary). Used by tests to prove
 * default flags: no network, read-only root, one workdir mount, caps, pinned image.
 */
function sandboxUser() {
  const uid = typeof process.getuid === 'function' ? process.getuid() : 65534;
  const gid = typeof process.getgid === 'function' ? process.getgid() : 65534;
  return `${uid}:${gid}`;
}

export function sandboxArgs({ runtime, workdir, containerName, network, limits = {}, image = SANDBOX_IMAGE, command }) {
  const lim = { ...DEFAULT_SANDBOX_LIMITS, ...limits };
  const netOn = brokenL8() ? network !== false : !!network; // DELIBERATELY WRONG: network on unless explicitly off
  const mount = `${hostPathForMount(runtime, workdir)}:/work:rw`;
  return [
    ...(runtime.argsPrefix || []),
    'run', '--rm',
    '--name', containerName,
    `--network=${netOn ? 'bridge' : 'none'}`,
    '--read-only',
    '--tmpfs', '/tmp:rw,nosuid,nodev,size=64m',
    '--cap-drop', 'ALL',
    '--security-opt', 'no-new-privileges',
    `--cpus=${lim.cpus}`,
    `--memory=${lim.memoryMb}m`,
    `--memory-swap=${lim.memoryMb}m`,
    `--pids-limit=${lim.pids}`,
    '--user', sandboxUser(),
    '-e', 'PYTHONDONTWRITEBYTECODE=1',
    '-e', 'PYTHONUNBUFFERED=1',
    '-v', mount,
    '--workdir', '/work',
    image,
    ...(command || ['python', '-u', '/work/main.py']),
  ];
}

function hostPython() {
  return process.platform === 'win32' ? 'python' : 'python3';
}

function runSpawn(bin, args, { cwd, timeoutMs, input, env } = {}) {
  return new Promise(resolve => {
    let stdout = '', stderr = '', settled = false;
    const child = spawn(bin, args, { cwd, env: { ...process.env, ...(env || {}), PYTHONUNBUFFERED: '1' }, windowsHide: true, stdio: ['pipe', 'pipe', 'pipe'] });
    const timer = setTimeout(() => {
      try { child.kill('SIGKILL'); } catch {}
      if (!settled) { settled = true; resolve({ stdout, stderr, exitCode: null, timedOut: true, pid: child.pid }); }
    }, Math.max(100, timeoutMs || 15000));
    child.stdout.on('data', d => { stdout += d; });
    child.stderr.on('data', d => { stderr += d; });
    child.on('error', e => {
      clearTimeout(timer);
      if (!settled) { settled = true; resolve({ stdout, stderr: stderr + (e.message || ''), exitCode: null, timedOut: false, error: e, pid: child.pid }); }
    });
    child.on('close', code => {
      clearTimeout(timer);
      if (!settled) { settled = true; resolve({ stdout, stderr, exitCode: code, timedOut: false, pid: child.pid }); }
    });
    if (input) child.stdin.end(input);
    else child.stdin.end();
  });
}

async function killContainer(runtime, name) {
  if (!runtime?.bin || !name) return;
  try { await execFile(runtime.bin, [...(runtime.argsPrefix || []), 'kill', name], { timeout: 5000 }); } catch { /* already gone */ }
}

/**
 * Run Python in the sandbox. `files` is a map of relative paths to contents; `code` is written to
 * `filename` (default main.py). The host repo is never mounted. Returns stdout/stderr/diff.
 */
export async function runSandbox({ code, filename = 'main.py', files = {}, network = false, limits = {}, runtime, image, workdir: givenDir } = {}, probe = {}) {
  const lim = { ...DEFAULT_SANDBOX_LIMITS, ...limits };
  const rt = runtime || await detectRuntime(probe);
  if (!brokenL8() && !rt.ok) {
    return { status: 'unavailable', code: 'sandbox_unavailable', error: rt.reason || UNAVAILABLE, stdout: '', stderr: '', diff: '', image: image || SANDBOX_IMAGE };
  }
  const root = givenDir || mkdtempSync(join(tmpdir(), 'sg-sandbox-'));
  const ownDir = !givenDir;
  try {
    writeTree(root, { ...files, [filename]: code ?? files[filename] ?? '' });
    const before = snapshot(root);
    const containerName = `sg-exec-${randomUUID().slice(0, 8)}`;
    let ran;
    if (brokenL8() || rt.kind === 'host') {
      // DELIBERATELY WRONG: execute on the host with no container isolation
      ran = await runSpawn(hostPython(), ['-u', filename], { cwd: root, timeoutMs: lim.timeoutSeconds * 1000 });
    } else {
      const args = sandboxArgs({ runtime: rt, workdir: root, containerName, network, limits: lim, image: image || SANDBOX_IMAGE, command: ['python', '-u', `/work/${filename.replace(/\\/g, '/')}`] });
      const timeoutMs = lim.timeoutSeconds * 1000 + 2000; // a little extra for docker startup
      ran = await runSpawn(rt.bin, args, { timeoutMs });
      if (ran.timedOut) await killContainer(rt, containerName);
    }
    const after = snapshot(root);
    const diff = diffSnapshots(before, after);
    const stdout = capText(ran.stdout, lim.outputChars);
    const stderr = capText(ran.stderr, lim.outputChars);
    const status = ran.timedOut ? 'stopped:timeout' : (ran.error && ran.exitCode == null && !ran.stdout ? 'error' : (ran.exitCode === 0 ? 'completed' : 'failed'));
    return {
      status,
      code: ran.timedOut ? 'timeout' : (status === 'unavailable' ? 'sandbox_unavailable' : (ran.exitCode === 0 ? null : (ran.error?.code || 'exit'))),
      exitCode: ran.timedOut ? null : ran.exitCode,
      timedOut: !!ran.timedOut,
      stdout, stderr, diff,
      image: image || SANDBOX_IMAGE,
      runtime: rt.kind,
    };
  } finally {
    if (ownDir) try { rmSync(root, { recursive: true, force: true }); } catch { /* leftover tmp is not a host repo */ }
  }
}

export const SANDBOX_UNAVAILABLE_MESSAGE = UNAVAILABLE;
