// Apply an action, or read the action audit, on an embedded graph file. Does not listen on a port.
// The write goes through the graph change log. This process has no sink; a later sync-out cycle reads that log.
//   node src/actions-cli.js --graph graph.db --tbox shop types
//   node src/actions-cli.js --graph graph.db --tbox shop apply --actor owner --json '{"action":"set","parameters":{...}}' [--dry-run] [--mode warn]
//   node src/actions-cli.js --graph graph.db audit [--actor name] [--action set]
import { readFileSync } from 'node:fs';
import { GraphStore } from './graph.js';
import { actionCatalog, applyAction, listAudit } from './actions.js';
import { objectModel } from './objects.js';
import { attachShacl } from './shacl/gate.js';
import { loadTboxSchema } from './shacl/tbox.js';

function opt(args, name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
}

function fail(message, code) {
  console.error(message);
  process.exit(code);
}

const args = process.argv.slice(2);
const graphFile = opt(args, '--graph');
const tbox = opt(args, '--tbox');
const valued = new Set(['--graph', '--tbox', '--actor', '--json', '--file', '--mode', '--action']);
const positional = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const cmd = positional[0];
if (!graphFile || !cmd) {
  fail('Usage: node src/actions-cli.js --graph <file> [--tbox <id>] types|apply|audit', 2);
}

const graph = new GraphStore(graphFile);
try {
  if (cmd === 'types') {
    if (!tbox) fail('--tbox is required', 2);
    const schema = loadTboxSchema(tbox);
    const model = objectModel(tbox, schema);
    console.log(JSON.stringify({ actions: actionCatalog(model, { schema }) }, null, 2));
  } else if (cmd === 'apply') {
    if (!tbox) fail('--tbox is required', 2);
    const actor = opt(args, '--actor');
    if (!actor) fail('--actor is required', 2);
    const raw = opt(args, '--json') || (opt(args, '--file') ? readFileSync(opt(args, '--file'), 'utf8') : '');
    if (!raw) fail('--json or --file is required', 2);
    let body;
    try { body = JSON.parse(raw); }
    catch (e) { fail(`invalid JSON: ${e.message}`, 2); }
    const mode = opt(args, '--mode') || process.env.STREAMGRAPH_SHACL || 'warn';
    await attachShacl(graph, { tbox, mode, log: () => {} });
    const result = await applyAction(graph, { ...body, actor, dryRun: args.includes('--dry-run') || body.dryRun === true }, { tboxId: tbox });
    console.log(JSON.stringify(result, null, 2));
  } else if (cmd === 'audit') {
    console.log(JSON.stringify({
      audit: listAudit(graph, { actor: opt(args, '--actor') || null, action: opt(args, '--action') || null }),
    }, null, 2));
  } else {
    fail(`Unknown actions command "${cmd}". Use types, apply, or audit.`, 2);
  }
} catch (e) {
  fail(e.message || String(e), 1);
} finally {
  graph.close();
}
