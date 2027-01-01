// CLI: node src/server.js [flow.json] [--demo] [--run] [--port 8080] [--graph file.db] [--data dir] [--kuzu file.kz] [--local-owner]
import { resolve } from 'node:path';
import { startServer } from './app.js';
import { enableDemoLocal } from './demo-local.js';
const args = process.argv.slice(2), opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const valued = new Set(['--port', '--graph', '--data', '--kuzu']);
const flowArg = args.find((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
if (args.includes('--demo') || args.includes('--local-owner')) enableDemoLocal();
await startServer({ port: Number(opt('--port') || process.env.PORT || 8080), flowPath: flowArg && resolve(flowArg), graphFile: opt('--graph'), dataDir: opt('--data') && resolve(opt('--data')), kuzuFile: opt('--kuzu'),
  demo: args.includes('--demo'), runAtBoot: args.includes('--run'), argv: process.argv });
