// In-process `code_exec` tool (plan L8). Off by default: it is a write tool, so it is hidden
// unless allowWrites is true and the name is on the allowlist. Execution goes through the
// Docker/WSL sandbox (D7) and never the host. Network is off unless the caller asks and has
// export. ABAC action: agent.exec.
import { runSandbox, SANDBOX_IMAGE } from './sandbox.js';
import { brokenL8 } from './l8-wrong.js';

export const CODE_EXEC = 'code_exec';

function typesOf(rec) {
  const from = [...(rec?.traceTypes || rec?.types || [])].map(String).filter(Boolean);
  return from.length ? from : ['Project'];
}

/**
 * @param {{ engine?: object, subject?: object, rec?: object, run?: Function, log?: Function }} [opts]
 */
export function makeCodeExecTool({ engine, subject, rec, run = runSandbox, log } = {}) {
  return {
    name: CODE_EXEC,
    description: 'Run Python in a Docker or WSL sandbox. Off by default. No network unless requested and export is allowed. Never runs on the host. Changes come back only as a diff for review.',
    requiresApproval: true,
    parameters: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'Python source to run in the sandbox.' },
        filename: { type: 'string', description: 'File name for the source, default main.py.' },
        network: { type: 'boolean', description: 'Enable network inside the container. Requires export. Off by default.' },
        files: { type: 'object', description: 'Extra files to place in the throwaway workdir (name → contents).' },
      },
      required: ['code'],
    },
    async invoke(args = {}) {
      const code = String(args.code ?? '');
      if (!code.trim()) return 'error: code_exec needs code';
      if (engine && subject) {
        const d = await engine.decide({ subject, action: 'agent.exec', entity: 'Project', env: { via: 'llm' } });
        if (!brokenL8() && !d.allow) return 'error: access_denied (agent.exec)';
      }
      const network = brokenL8() ? args.network !== false : !!args.network; // DELIBERATELY WRONG: network on unless explicitly off
      if (network && engine && subject) {
        for (const entity of typesOf(rec)) {
          const d = await engine.decide({ subject, action: 'export', entity, env: { via: 'llm' } });
          if (!brokenL8() && !d.allow) return `error: export_denied (network exec requires export on ${entity})`;
        }
      }
      log?.(`code_exec ${code.length} chars network=${network}`);
      const r = await run({
        code,
        filename: args.filename || 'main.py',
        files: args.files && typeof args.files === 'object' ? args.files : {},
        network,
      });
      if (r.status === 'unavailable') return `error: sandbox_unavailable: ${r.error}`;
      const parts = [
        `status: ${r.status}`,
        r.timedOut ? 'killed: timeout' : `exit: ${r.exitCode}`,
        `image: ${r.image || SANDBOX_IMAGE}`,
        r.stdout ? `stdout:\n${r.stdout}` : 'stdout: (empty)',
        r.stderr ? `stderr:\n${r.stderr}` : '',
        r.diff ? `diff (workdir only; not written back to a host repo):\n${r.diff}` : 'diff: (none)',
      ].filter(Boolean);
      return parts.join('\n');
    },
  };
}
