// Read typed objects from an embedded graph file. Does not listen on a port.
//   node src/objects-cli.js --graph graph.db --tbox shop types
//   node src/objects-cli.js --graph graph.db --tbox shop objects Customer
//   node src/objects-cli.js --graph graph.db --tbox shop object Customer ada
import { GraphStore } from './graph.js';
import { listObjects, objectModel, readObject } from './objects.js';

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
const valued = new Set(['--graph', '--tbox']);
const positional = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
const cmd = positional[0];
if (!graphFile || !tbox || !cmd) {
  fail('Usage: node src/objects-cli.js --graph <file> --tbox <id> types|objects <type>|object <type> <id>', 2);
}

let model;
try { model = objectModel(tbox); }
catch (e) { fail(e.message || String(e), 2); }

const graph = new GraphStore(graphFile);
try {
  if (cmd === 'types') {
    console.log(JSON.stringify(model, null, 2));
  } else if (cmd === 'objects') {
    const type = positional[1];
    if (!type) fail('Usage: node src/objects-cli.js --graph <file> --tbox <id> objects <type>', 2);
    const found = listObjects(graph, model, type);
    if (found.error) fail(found.error, 1);
    console.log(JSON.stringify(found, null, 2));
  } else if (cmd === 'object') {
    const type = positional[1], id = positional[2];
    if (!type || !id) fail('Usage: node src/objects-cli.js --graph <file> --tbox <id> object <type> <id>', 2);
    const found = readObject(graph, model, type, id);
    if (found.error) fail(found.error, 1);
    console.log(JSON.stringify(found, null, 2));
  } else {
    fail(`Unknown objects command "${cmd}". Use types, objects, or object.`, 2);
  }
} finally {
  graph.close();
}
