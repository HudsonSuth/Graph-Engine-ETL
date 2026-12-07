// Review Splink link proposals on an embedded graph file. Does not listen on a port.
// Accept, reject, and defer go through the audited action path.
//   node src/review-cli.js --graph graph.db queue [--clearance PUBLIC]
//   node src/review-cli.js --graph graph.db --tbox shop propose --json '{"linkType":"PLACED","results":[...],"records":[...]}'
//   node src/review-cli.js --graph graph.db --tbox shop accept <proposalId> --actor owner
//   node src/review-cli.js --graph graph.db --tbox shop reject <proposalId> --actor owner
//   node src/review-cli.js --graph graph.db --tbox shop defer <proposalId> --actor owner
import { readFileSync } from 'node:fs';
import { GraphStore } from './graph.js';
import { compilePolicy } from './markings.js';
import { decide, listQueue, proposeSplink } from './review.js';
import { attachShacl } from './shacl/gate.js';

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
const valued = new Set(['--graph', '--tbox', '--actor', '--json', '--file', '--mode', '--clearance', '--auto-accept', '--status']);
const positional = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const cmd = positional[0];
if (!graphFile || !cmd) {
  fail('Usage: node src/review-cli.js --graph <file> [--tbox <id>] queue|propose|accept|reject|defer', 2);
}

const graph = new GraphStore(graphFile);
const clearance = opt(args, '--clearance');
if (clearance != null) graph.markings = compilePolicy({ clearance, ...(graph.markings || {}) });
const auto = opt(args, '--auto-accept');
if (auto != null) graph.review = { ...(graph.review || {}), autoAccept: Number(auto) };

try {
  if (cmd === 'queue') {
    console.log(JSON.stringify({ proposals: listQueue(graph, { status: opt(args, '--status') || null }) }, null, 2));
  } else if (cmd === 'propose') {
    const raw = opt(args, '--json') || (opt(args, '--file') ? readFileSync(opt(args, '--file'), 'utf8') : '');
    if (!raw) fail('--json or --file is required', 2);
    let body;
    try { body = JSON.parse(raw); }
    catch (e) { fail(`invalid JSON: ${e.message}`, 2); }
    if (tbox) await attachShacl(graph, { tbox, mode: opt(args, '--mode') || 'warn', log: () => {} });
    const result = await proposeSplink(graph, { ...body, tboxId: tbox || null });
    console.log(JSON.stringify(result, null, 2));
  } else if (cmd === 'accept' || cmd === 'reject' || cmd === 'defer') {
    if (!tbox) fail('--tbox is required', 2);
    const actor = opt(args, '--actor');
    if (!actor) fail('--actor is required', 2);
    const proposalId = positional[1];
    if (!proposalId) fail(`Usage: node src/review-cli.js --graph <file> --tbox <id> ${cmd} <proposalId> --actor <name>`, 2);
    await attachShacl(graph, { tbox, mode: opt(args, '--mode') || 'warn', log: () => {} });
    const result = await decide(graph, { decision: cmd, proposalId, actor, tboxId: tbox });
    console.log(JSON.stringify(result, null, 2));
    if (result.result !== 'applied' && result.result !== 'would-apply') process.exitCode = 1;
  } else {
    fail(`Unknown review command "${cmd}". Use queue, propose, accept, reject, or defer.`, 2);
  }
} catch (e) {
  fail(e.message || String(e), 1);
} finally {
  graph.close();
}
