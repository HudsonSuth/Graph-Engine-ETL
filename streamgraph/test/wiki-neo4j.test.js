// Wiki W7: neo4j-okf read index. The fake driver records Bolt statements.
// A live round trip runs only when STREAMGRAPH_NEO4J_LIVE=1 (the Neo4j CI job; skipped by npm test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine, MASK } from '../src/abac/engine.js';
import { loadVault } from '../src/wiki/vault.js';
import { readNeo4jConfig, boltIsLocal, projectVault, statements, WikiNeo4jSync, TARGET_VERSION, DEFAULT_DATABASE, LIVE_TEST_VAULT, VAULT_DELETE_CYPHER, vaultDelete } from '../src/wiki/neo4j-okf.js';

const FIXTURE = fileURLToPath(new URL('./fixtures/wiki/okf-retail', import.meta.url));
const SECRET = 'SECRET-BODY-PHRASE';

function recordingDriver(blow) {
  const calls = [];
  const driver = {
    session() {
      return {
        beginTransaction() {
          return {
            run: async (cypher, params) => {
              if (blow?.message) throw new Error(blow.message);
              calls.push({ cypher, params });
              return { records: [] };
            },
            commit: async () => {},
            rollback: async () => {},
          };
        },
        close: async () => {},
      };
    },
    close: async () => {},
  };
  return { calls, factory: async () => driver };
}

function engineFor(labels, fields = {}, extra = () => {}) {
  const policy = new PolicyStore();
  policy.putUser({ id: 'publisher', name: 'Publisher', role: 'publisher', clearance: 1 });
  policy.putRule({ id: 'pub-send', name: 'publisher can send the wiki', effect: 'allow', subjects: { roles: ['publisher'] }, actions: ['read', 'sync-out', 'export'], resources: { entities: ['*'] }, enabled: true });
  const lows = { name: 'low', body: 'low', description: 'low', source_count: 'low', generated_by: 'low', verified_by: 'low' };
  for (const label of labels) {
    policy.setEntity(label, { tags: [], classification: 0 });
    for (const [field, sens] of Object.entries({ ...lows, ...(fields[label] || {}) })) policy.setField(label, field, sens);
  }
  extra(policy);
  return new AbacEngine(policy);
}

function syncWith(rec, extra = {}) {
  return new WikiNeo4jSync({
    enabled: true, url: 'bolt://127.0.0.1:7687', user: 'neo4j', password: '', passwordEnv: 'NEO4J_PASSWORD',
    database: DEFAULT_DATABASE, asUser: 'owner', remote: false, ...extra,
  }, { driverFactory: rec.factory });
}

const blob = calls => JSON.stringify(calls);
const propRows = calls => calls.flatMap(c => c.params.rows || []);
const concept = (calls, id) => propRows(calls).map(r => r.props).find(p => p && p.id === id && p.stub !== true);

test('W7 config defaults off, refuses a literal password, and treats only loopback as local', () => {
  const off = readNeo4jConfig({});
  assert.equal(off.enabled, false);
  assert.equal(off.database, DEFAULT_DATABASE);
  assert.equal(off.target, TARGET_VERSION);
  assert.equal(off.bundled, false);
  assert.equal(off.writeBack, false);
  assert.equal(off.remote, false);
  assert.equal(readNeo4jConfig({ wiki: { neo4j: { url: 'bolt://127.0.0.1:7687' } } }).enabled, false);
  assert.throws(() => readNeo4jConfig({ wiki: { neo4j: { password: 'nope' } } }), /password is not accepted/);
  assert.equal(boltIsLocal('bolt://127.0.0.1:7687'), true);
  assert.equal(boltIsLocal('neo4j://localhost:7687'), true);
  assert.equal(boltIsLocal('bolt://[::1]:7687'), true);
  assert.equal(boltIsLocal('bolt://10.0.0.8:7687'), false);
  assert.equal(boltIsLocal('bolt://db.example:7687'), false);
  assert.equal(boltIsLocal('not a url'), false);
  assert.equal(readNeo4jConfig({ wiki: { neo4j: { url: 'bolt://db.example:7687' } } }).remote, true);
});

test('W7 owner sync writes the neo4j-okf shape and does not touch the markdown', async () => {
  const before = statSync(join(FIXTURE, 'tables/customers.md')).mtimeMs;
  const text = readFileSync(join(FIXTURE, 'tables/customers.md'), 'utf8');
  const model = loadVault(FIXTURE, { slug: 'okf-retail' });
  const engine = engineFor(['BigQueryTable', 'Metric', 'Note']);
  const rec = recordingDriver();
  const report = await syncWith(rec).push(model, { engine, asUser: 'owner', run: 7 });
  assert.equal(report.ok, true);
  assert.equal(report.writeBack, false);
  assert.equal(report.target, TARGET_VERSION);
  assert.equal(readFileSync(join(FIXTURE, 'tables/customers.md'), 'utf8'), text);
  assert.equal(statSync(join(FIXTURE, 'tables/customers.md')).mtimeMs, before);
  assert.match(rec.calls[0].cypher, /sg_wiki = true/);
  assert.match(rec.calls[0].cypher, /DETACH DELETE/);
  const customers = concept(rec.calls, 'tables/customers');
  assert.ok(customers, 'customers concept');
  assert.equal(customers.trust_tier, 'human-reviewed');
  assert.equal(customers.title, 'Customers');
  assert.equal(customers.vault, 'okf-retail');
  assert.equal(customers.sg_wiki, true);
  const labels = rec.calls.filter(c => c.cypher.includes('MERGE (n:')).map(c => c.cypher);
  assert.ok(labels.some(s => s.includes('BigQueryTable')));
  assert.ok(rec.calls.some(c => c.cypher.includes('SET n:Concept')), 'typed concepts also carry the Concept label');
  assert.ok(rec.calls.some(c => c.cypher.includes('VERIFIED_BY') && JSON.stringify(c.params).includes('human:whsutherland')));
  assert.ok(rec.calls.some(c => c.cypher.includes('GENERATED_BY') && JSON.stringify(c.params).includes('grokbot/reverse-engineering-analyst')));
  assert.ok(rec.calls.some(c => c.cypher.includes('DERIVES_FROM') && JSON.stringify(c.params).includes('bq://retail.sales.customers')));
  assert.ok(rec.calls.some(c => c.cypher.includes('LINKS_TO') && JSON.stringify(c.params).includes('okf-retail:tables/orders')));
  const stub = propRows(rec.calls).map(r => r.props).find(p => p?.stub === true && String(p.id).includes('returns'));
  assert.ok(stub, 'unresolved returns.md is a stub concept');
  const section = propRows(rec.calls).map(r => r.props).find(p => p?.heading === 'Customers');
  assert.match(section.text, /Joined to/);
  const bundle = propRows(rec.calls).map(r => r.props).find(p => p?.okf_version === '0.2');
  assert.equal(bundle.name, 'okf-retail');
  assert.equal(report.withheld.length, 0);
});

test('W7 a note the send-as user cannot sync-out is not sent', async () => {
  const model = loadVault(FIXTURE, { slug: 'okf-retail' });
  const engine = engineFor(['BigQueryTable', 'Metric', 'Note']);
  const rec = recordingDriver();
  const report = await syncWith(rec).push(model, { engine, asUser: 'analyst', run: 1 });
  assert.equal(report.ok, true);
  assert.ok(report.withheld.length >= 3);
  assert.ok(report.withheld.every(w => w.reason === 'sync-out'));
  assert.equal(blob(rec.calls).includes('Customers'), false);
  assert.equal(blob(rec.calls).includes('Joined to'), false);
  assert.equal(concept(rec.calls, 'tables/customers'), undefined);
});

test('W7 a remote Bolt URL needs export, and a high body is not sent', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-w7-'));
  mkdirSync(join(dir, 'notes'));
  writeFileSync(join(dir, 'notes/secret.md'), `---\ntype: SecretNote\ntitle: Visible title\n---\n# Secret\n${SECRET}\n`);
  const model = loadVault(dir, { slug: 'hold' });
  const engine = engineFor(['SecretNote'], { SecretNote: { name: 'low', body: 'high', description: 'high', source_count: 'high', generated_by: 'low', verified_by: 'high' } });
  const local = recordingDriver();
  const localReport = await syncWith(local).push(model, { engine, asUser: 'publisher', run: 2 });
  assert.equal(localReport.concepts, 1);
  assert.equal(concept(local.calls, 'notes/secret').title, 'Visible title');
  assert.equal(blob(local.calls).includes(SECRET), false, 'clearance 1 must not receive a high body');
  assert.match(blob(local.calls), new RegExp(MASK.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));

  const denied = engineFor(['SecretNote'], { SecretNote: { name: 'low', body: 'low' } }, policy => {
    policy.putRule({ id: 'no-export', name: 'secret stays on the box', effect: 'deny', subjects: { roles: ['publisher'] }, actions: ['export'], resources: { entities: ['SecretNote'] }, enabled: true });
  });
  const remote = recordingDriver();
  const remoteReport = await syncWith(remote, { url: 'bolt://10.1.2.3:7687', remote: true }).push(model, { engine: denied, asUser: 'publisher', run: 3 });
  assert.equal(remoteReport.concepts, 0);
  assert.equal(remoteReport.withheld[0].reason, 'export');
  assert.equal(blob(remote.calls).includes(SECRET), false);
  assert.equal(blob(remote.calls).includes('Visible title'), false);
  assert.match(remote.calls[0].cypher, /sg_wiki = true/);
});

test('W7 a missing send-as user sends nothing and deletes nothing', async () => {
  const model = loadVault(FIXTURE, { slug: 'okf-retail' });
  const engine = engineFor(['BigQueryTable', 'Metric', 'Note']);
  const rec = recordingDriver();
  const report = await syncWith(rec).push(model, { engine, asUser: 'nobody' });
  assert.equal(report.ok, false);
  assert.equal(report.sent, false);
  assert.equal(rec.calls.length, 0);
  assert.match(report.error, /no send-as user/);
});

test('W7 a removed note is not in the next sync, and the delete is limited to sg_wiki', async () => {
  const model = loadVault(FIXTURE, { slug: 'okf-retail' });
  const engine = engineFor(['BigQueryTable', 'Metric', 'Note']);
  const rec = recordingDriver();
  const sync = syncWith(rec);
  await sync.push(model, { engine, asUser: 'owner', run: 1 });
  assert.ok(concept(rec.calls, 'tables/orders'));
  const shrunk = { ...model, notes: model.notes.filter(n => n.path !== 'tables/orders.md') };
  rec.calls.length = 0;
  await sync.push(shrunk, { engine, asUser: 'owner', run: 2 });
  assert.match(rec.calls[0].cypher, /WHERE n\.sg_wiki = true/);
  assert.equal(concept(rec.calls, 'tables/orders'), undefined);
  assert.ok(concept(rec.calls, 'tables/customers'));
  const plan = await projectVault(shrunk, { engine, subject: engine.subject('owner'), run: 2 });
  const cypher = statements(plan).map(s => s[0]).join('\n');
  assert.match(cypher, /sg_wiki = true/);
  assert.equal(cypher.includes('StreamGraph'), false);
});

test('W7 driver errors do not echo the Neo4j password', async () => {
  const model = loadVault(FIXTURE, { slug: 'okf-retail' });
  const engine = engineFor(['BigQueryTable', 'Metric', 'Note']);
  const password = 'neo-pass-should-not-leak';
  const rec = recordingDriver({ message: `auth failed for ${password}` });
  const sync = syncWith(rec, { password });
  await assert.rejects(() => sync.push(model, { engine, asUser: 'owner' }), err => {
    assert.equal(String(err.message).includes(password), false);
    assert.match(err.message, /\[redacted\]/);
    return true;
  });
});

test('W7 cleanup deletes only that vault\'s sg_wiki nodes and leaves zero of them', () => {
  const [cypher, params] = vaultDelete(LIVE_TEST_VAULT);
  assert.equal(cypher, VAULT_DELETE_CYPHER);
  assert.equal(params.vault, LIVE_TEST_VAULT);
  assert.match(cypher, /\{vault: \$vault\}/);
  assert.match(cypher, /n\.sg_wiki = true/);
  assert.equal(cypher.includes('StreamGraph'), false);
  const nodes = [
    { vault: LIVE_TEST_VAULT, sg_wiki: true, id: 'note' },
    { vault: LIVE_TEST_VAULT, sg_wiki: true, id: 'section' },
    { vault: 'okf-retail', sg_wiki: true, id: 'real-vault' },
    { vault: LIVE_TEST_VAULT, sg_wiki: false, labels: ['StreamGraph'], id: 'sync-out' },
  ];
  const hit = n => n.vault === params.vault && n.sg_wiki === true;
  const left = nodes.filter(n => !hit(n));
  assert.equal(left.filter(n => n.vault === LIVE_TEST_VAULT && n.sg_wiki === true).length, 0);
  assert.ok(left.some(n => n.id === 'real-vault'));
  assert.ok(left.some(n => n.labels?.includes('StreamGraph')));
});

test('W7 live Neo4j bolt round trip', { skip: !process.env.STREAMGRAPH_NEO4J_LIVE, timeout: 120000 }, async () => {
  const url = process.env.NEO4J_URL || 'bolt://127.0.0.1:7687';
  const password = process.env.NEO4J_PASSWORD || '';
  const database = process.env.NEO4J_DATABASE || DEFAULT_DATABASE;
  assert.ok(password, 'NEO4J_PASSWORD is required when STREAMGRAPH_NEO4J_LIVE=1');
  const model = loadVault(FIXTURE, { slug: LIVE_TEST_VAULT });
  const engine = engineFor(['BigQueryTable', 'Metric', 'Note']);
  const sync = new WikiNeo4jSync({ enabled: true, url, user: process.env.NEO4J_USER || 'neo4j', password, passwordEnv: 'NEO4J_PASSWORD', database, asUser: 'owner', remote: !boltIsLocal(url) });
  try {
    const report = await sync.push(model, { engine, asUser: 'owner', run: 1 });
    assert.equal(report.ok, true);
    assert.ok(report.concepts >= 2);
    assert.equal(report.vault, LIVE_TEST_VAULT);
    const during = await sync.countVault(LIVE_TEST_VAULT);
    assert.ok(during > 0, 'the test vault is in the database before cleanup');
  } finally {
    await sync.clearVault(LIVE_TEST_VAULT);
    const left = await sync.countVault(LIVE_TEST_VAULT);
    await sync.close();
    assert.equal(left, 0, `${LIVE_TEST_VAULT} sg_wiki nodes left behind`);
  }
});
