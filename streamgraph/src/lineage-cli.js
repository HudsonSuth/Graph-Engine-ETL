// Read dataset lineage from an embedded graph file. Does not listen on a port.
//   node src/lineage-cli.js --graph graph.db runs [--flow id] [--hash hex]
//   node src/lineage-cli.js --graph graph.db run <runId>
//   node src/lineage-cli.js --graph graph.db node <nodeId>
import { GraphStore } from './graph.js';
import { lineageOfNode, listRuns, producedByRun } from './lineage.js';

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
const valued = new Set(['--graph', '--flow', '--hash']);
const positional = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const cmd = positional[0];
if (!graphFile || !cmd) {
  fail('Usage: node src/lineage-cli.js --graph <file> runs|run <runId>|node <nodeId>', 2);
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
  } else {
    fail(`Unknown lineage command "${cmd}". Use runs, run, or node.`, 2);
  }
} finally {
  graph.close();
}
