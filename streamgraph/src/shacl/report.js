// Print a strict SHACL audit of one seeded demo. Does not open a socket.
//   node src/shacl/report.js --demo maritime|shop|sanctions|fibo
import { auditGraph, slimViolation } from './validate.js';
import { loadSeededDemo } from './demos.js';

function arg(name) {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : '';
}

const demo = arg('--demo');
if (!demo) {
  console.error('Usage: node src/shacl/report.js --demo maritime|shop|sanctions|fibo');
  process.exit(2);
}
const { graph, tbox, include } = await loadSeededDemo(demo);
const nodes = graph.nodes().filter(include);
const ids = new Set(nodes.map(node => node.id));
const edges = graph.edges().filter(edge => ids.has(edge.from) && ids.has(edge.to));
const violations = (await auditGraph(graph, tbox, { include })).map(slimViolation);
const report = { demo, tbox, mode: 'strict', nodes: nodes.length, edges: edges.length, count: violations.length, violations };
console.log(JSON.stringify(report, null, 2));
process.exit(violations.length ? 1 : 0);
