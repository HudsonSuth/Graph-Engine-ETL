// Load the seeded demos the way their ingest paths write the graph, so a TBox can be
// checked against the records those loaders actually produce.
import { mkdtempSync, rmSync, readFileSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../graph.js';
import { Mapper } from '../mapper.js';
import { applyTransform } from '../transforms.js';
import { parseCsv } from '../sources/file.js';
import { loadMaritimeGraph } from '../eval/maritime.js';
import { setup as setupShop } from '../../demo/simulate.js';
import { readFixtureFiles } from '../../explore/demos/registry-sanctions/build-graph.mjs';
import { loadParsed, materialize } from '../../explore/demos/registry-sanctions/model.mjs';
import { loadFiboGraphStore } from '../../explore/demos/fibo/graph.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const DEMO = join(ROOT, 'demo');

function parseNdjson(text) {
  return text.split('\n').map(line => line.trim()).filter(Boolean).map(line => JSON.parse(line));
}

function stepsBeforeGraph(flow, sourceId) {
  const byId = new Map(flow.steps.map(step => [step.id, step]));
  const next = new Map(flow.links.map(link => [link.from, link.to]));
  const out = [];
  let id = next.get(sourceId);
  while (id) {
    const step = byId.get(id);
    if (!step || step.type === 'graph') break;
    out.push(step);
    id = next.get(id);
  }
  return out;
}

async function ingest(graph, mapper, topic, rows, steps) {
  for (const data of rows) {
    let ev = { topic, op: 'c', data: { ...data } };
    let dropped = false;
    for (const step of steps) {
      const next = await applyTransform(step, ev);
      if (!next) { dropped = true; break; }
      ev = next;
    }
    if (!dropped) await mapper.apply(ev, graph);
  }
}

/**
 * Retail demo seed: customers.csv, products.json, the order seed, the loyalty rows and the
 * inventory rows that demo/simulate.js setup() inserts, run through demo/flow.json's transforms
 * and graph mapping.
 */
export async function loadShopSeed(graph) {
  const flow = JSON.parse(readFileSync(join(DEMO, 'flow.json'), 'utf8'));
  const mapping = flow.steps.find(step => step.type === 'graph').config.mapping;
  const mapper = new Mapper(mapping);
  const dir = mkdtempSync(join(tmpdir(), 'sg-shop-'));
  try {
    copyFileSync(join(DEMO, 'orders.seed.ndjson'), join(dir, 'orders.seed.ndjson'));
    const sim = setupShop(dir);
    const loyalty = sim.loyalty().map(row => ({ ...row }));
    sim.stop();
    const db = new DatabaseSync(join(dir, 'shop.db'));
    const inventory = db.prepare('SELECT sku, warehouse, stock, updated_at FROM inventory').all();
    db.close();
    const customers = parseCsv(readFileSync(join(DEMO, 'customers.csv'), 'utf8'));
    const products = JSON.parse(readFileSync(join(DEMO, 'products.json'), 'utf8'));
    const orders = parseNdjson(readFileSync(join(dir, 'orders.ndjson'), 'utf8'));
    const chain = id => stepsBeforeGraph(flow, id);
    await ingest(graph, mapper, 'customers', customers, chain('customers_csv'));
    await ingest(graph, mapper, 'products', products, chain('products_json'));
    await ingest(graph, mapper, 'orders', orders, chain('orders_stream'));
    await ingest(graph, mapper, 'inventory', inventory, chain('inventory_cdc'));
    await ingest(graph, mapper, 'loyalty', loyalty, chain('loyalty_api'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return graph;
}

/** Registry demo: SEC EDGAR, GLEIF, OFAC SDN, BIS and FCC fixtures through materialize(). */
export async function loadSanctionsSeed() {
  const files = readFixtureFiles();
  const parsed = loadParsed(files, files.manifest.retrieved);
  const { graph } = await materialize(parsed);
  return graph;
}

const AIS = new Set(['Vessel', 'Port', 'Position', 'VesselType']);
const isAis = node => AIS.has(node.label) && !node.props?.wiki_vault;

/** One seeded demo graph plus the TBox id and which nodes belong to that loader. */
export async function loadSeededDemo(name) {
  switch (name) {
    case 'maritime':
      return { graph: loadMaritimeGraph(), tbox: 'maritime', include: isAis };
    case 'shop': {
      const graph = new GraphStore(':memory:');
      await loadShopSeed(graph);
      return { graph, tbox: 'shop', include: () => true };
    }
    case 'sanctions':
      return { graph: await loadSanctionsSeed(), tbox: 'sanctions', include: () => true };
    case 'fibo':
      return { graph: loadFiboGraphStore().graph, tbox: 'fibo', include: () => true };
    default: {
      const unexpected = name;
      throw new Error(`Unknown demo ${unexpected}. Use maritime, shop, sanctions or fibo.`);
    }
  }
}
