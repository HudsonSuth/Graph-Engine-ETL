// The synthetic ER generator must stay seed-stable at the sizes the accuracy baselines use,
// and it must finish a large draw instead of spinning when the fictional 555-01xx phone pool runs out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { generate } from '../explore/demos/er/generate.mjs';

const sha = obj => createHash('sha256').update(JSON.stringify(obj)).digest('hex');
const digits = p => {
  let d = String(p || '').replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1);
  return d;
};

test('1500 people, seed 7 is byte-identical to the held fixture', () => {
  const f = generate({ people: 1500, orgs: 150, seed: 7 });
  assert.equal(f.meta.records, 3252);
  assert.equal(sha(f), '22a643d85b8962bd3c096a9dec43f41d186516659c73f80e423d5a04f3a547e0');
});

test('600 people, seed 11 (the held-out ER set) is byte-identical', () => {
  const f = generate({ people: 600, orgs: 60, seed: 11 });
  assert.equal(f.meta.records, 1304);
  assert.equal(sha(f), '705f37af6b99ab17d8f31816e9b0e364eb2330c2d3c089de95e81f43ae6df8d8');
});

test('300000 people finishes with a phone on each entity and no duplicate allocator collapse', { timeout: 180000 }, () => {
  const t0 = performance.now();
  const f = generate({ people: 300000, orgs: 0, seed: 7 });
  const ms = Math.round(performance.now() - t0);
  console.log(`# generate 300000 people seed 7: ${ms} ms, ${f.meta.records} records`);
  assert.ok(ms < 120000, `generation took ${ms} ms`);
  assert.equal(f.meta.people, 300000);
  assert.ok(f.records.length > 300000);
  const byEntity = new Map();
  for (const rec of f.records) {
    if (rec.type !== 'Person') continue;
    const d = digits(rec.properties.phone);
    if (!d) continue;
    let set = byEntity.get(f.truth[rec.id]);
    if (!set) byEntity.set(f.truth[rec.id], set = new Set());
    set.add(d);
  }
  for (const [id, set] of byEntity) assert.equal(set.size, 1, `${id} has more than one phone`);
  const distinct = new Set([...byEntity.values()].map(s => [...s][0]));
  assert.ok(distinct.size > 200000, `expected most entities to keep a distinct phone, got ${distinct.size}`);
  assert.ok(byEntity.size > 250000, `expected a phone on most people, got ${byEntity.size}`);
});
