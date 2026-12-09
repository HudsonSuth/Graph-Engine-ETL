// Read and update dataset lineage in an embedded graph file. Does not listen on a port.
//   node src/lineage-cli.js --graph graph.db runs [--flow id] [--hash hex]
//   node src/lineage-cli.js --graph graph.db run <runId>
//   node src/lineage-cli.js --graph graph.db node <nodeId>
//   node src/lineage-cli.js --graph graph.db asof <id> [--valid ISO] [--tx ISO]
//   node src/lineage-cli.js --graph graph.db versions [--flow id] [--dataset name]
//   node src/lineage-cli.js --graph graph.db version <id-or-tag> [--flow id]
//   node src/lineage-cli.js --graph graph.db diff <left> <right> [--flow id]
//   node src/lineage-cli.js --graph graph.db pin <id-or-tag> [--tag name] [--flow id]
//   node src/lineage-cli.js --graph graph.db restore <id-or-tag> [--dry-run] [--flow id]
//   node src/lineage-cli.js --graph graph.db prune [--keep N] [--max-age-days N]
import { GraphStore } from './graph.js';
import { lineageOfNode, listRuns, producedByRun } from './lineage.js';
import { asOf } from './temporal.js';
import { diffVersions, listVersions, pinVersion, pruneDatasetVersions, resolveVersion, restoreVersion, showVersion } from './versions.js';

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
const valued = new Set(['--graph', '--flow', '--hash', '--valid', '--tx', '--tag', '--dataset', '--keep', '--max-age-days']);
const positional = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const cmd = positional[0];
if (!graphFile || !cmd) {
  fail('Usage: node src/lineage-cli.js --graph <file> runs|run <runId>|node <nodeId>|asof <id>|versions|version <id>|diff <left> <right>|pin <id>|restore <id>|prune', 2);
}

const graph = new GraphStore(graphFile);
const flowId = opt(args, '--flow') || null;

try {
  if (cmd === 'runs') {
    console.log(JSON.stringify({ runs: listRuns(graph, { flowId, flowHash: opt(args, '--hash') }) }, null, 2));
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
  } else if (cmd === 'versions') {
    console.log(JSON.stringify({ versions: listVersions(graph, { flowId, dataset: opt(args, '--dataset') || null }) }, null, 2));
  } else if (cmd === 'version') {
    const id = positional[1];
    if (!id) fail('Usage: node src/lineage-cli.js --graph <file> version <id-or-tag>', 2);
    const found = resolveVersion(graph, id, flowId);
    if (!found) fail(`version not found: ${id}`, 1);
    console.log(JSON.stringify(showVersion(graph, found.versionId), null, 2));
  } else if (cmd === 'diff') {
    const left = positional[1], right = positional[2];
    if (!left || !right) fail('Usage: node src/lineage-cli.js --graph <file> diff <left> <right>', 2);
    const a = resolveVersion(graph, left, flowId), b = resolveVersion(graph, right, flowId);
    if (!a) fail(`version not found: ${left}`, 1);
    if (!b) fail(`version not found: ${right}`, 1);
    console.log(JSON.stringify(diffVersions(graph, a.versionId, b.versionId), null, 2));
  } else if (cmd === 'pin') {
    const id = positional[1];
    if (!id) fail('Usage: node src/lineage-cli.js --graph <file> pin <id-or-tag> [--tag name]', 2);
    console.log(JSON.stringify(pinVersion(graph, id, { tag: opt(args, '--tag'), flowId }), null, 2));
  } else if (cmd === 'restore') {
    const id = positional[1];
    if (!id) fail('Usage: node src/lineage-cli.js --graph <file> restore <id-or-tag> [--dry-run]', 2);
    const result = await restoreVersion(graph, id, { dryRun: args.includes('--dry-run'), flowId });
    console.log(JSON.stringify(result, null, 2));
  } else if (cmd === 'prune') {
    const keep = opt(args, '--keep');
    const age = opt(args, '--max-age-days');
    const enabled = keep != null || age != null;
    const policy = {
      enabled,
      keep: keep == null ? null : Number(keep),
      maxAgeDays: age == null ? null : Number(age),
    };
    if (enabled && (policy.keep == null ? false : !Number.isInteger(policy.keep) || policy.keep < 0)) fail('--keep must be a non-negative integer', 2);
    if (enabled && policy.maxAgeDays != null && !(policy.maxAgeDays >= 0)) fail('--max-age-days must be a non-negative number', 2);
    console.log(JSON.stringify(pruneDatasetVersions(graph, policy), null, 2));
  } else {
    fail(`Unknown lineage command "${cmd}". Use runs, run, node, asof, versions, version, diff, pin, restore, or prune.`, 2);
  }
} catch (e) {
  fail(e.message || String(e), 1);
} finally {
  graph.close();
}
