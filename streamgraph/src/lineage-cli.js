// Read dataset lineage from an embedded graph file. Does not listen on a port.
//   node src/lineage-cli.js --graph graph.db runs [--flow id] [--hash hex]
//   node src/lineage-cli.js --graph graph.db run <runId>
// The run object includes quality (gate results) and watermarks when the flow recorded them.
//   node src/lineage-cli.js --graph graph.db node <nodeId>
//   node src/lineage-cli.js --graph graph.db asof <id> [--valid ISO] [--tx ISO]
import { GraphStore } from './graph.js';
import { lineageOfNode, listRuns, producedByRun } from './lineage.js';
import { asOf } from './temporal.js';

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
const valued = new Set(['--graph', '--flow', '--hash', '--valid', '--tx']);
const positional = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const cmd = positional[0];
if (!graphFile || !cmd) {
  fail('Usage: node src/lineage-cli.js --graph <file> runs|run <runId>|node <nodeId>|asof <id> [--valid ISO] [--tx ISO]', 2);
}

const graph = new GraphStore(graphFile);
try {
  if (cmd === 'runs') {
    console.log(JSON.stringify({ runs: listRuns(graph, { flowId: opt(args, '--flow'), flowHash: opt(args, '--hash') }) }, null, 2));
  } else if (cmd === 'run') {
    const id = positional[1];
    if (!id) fail('Usage: node src/lineage-cli.js --graph <file> run <runId>', 2);
    const found = producedByRun(graph, id);
    if (!found.run) fail(`run not found: ${id}`, 1);
    console.log(JSON.stringify(found, null, 2));
  } else if (cmd === 'node') {
    const id = positional[1];
    if (!id) fail('Usage: node src/lineage-cli.js --graph <file> node <nodeId>', 2);
    const found = lineageOfNode(graph, id);
    if (!found.node) fail(`node not found: ${id}`, 1);
    console.log(JSON.stringify(found, null, 2));
  } else if (cmd === 'asof') {
    const id = positional[1];
    if (!id) fail('Usage: node src/lineage-cli.js --graph <file> asof <id> [--valid ISO] [--tx ISO]', 2);
    const found = asOf(graph, { id, valid: opt(args, '--valid'), tx: opt(args, '--tx') });
    if (found.error) fail(found.error, 2);
    if (!found.focus) fail(`not found at that time: ${id}`, 1);
    console.log(JSON.stringify(found, null, 2));
  } else {
    fail(`Unknown lineage command "${cmd}". Use runs, run, node, or asof.`, 2);
  }
} finally {
  graph.close();
}
