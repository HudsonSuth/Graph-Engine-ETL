import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { runtimeFloor } from '../src/runtime-floor.js';

test('the sqlite floor is 22.5 and unpdf declares Node 24', () => {
  const f = runtimeFloor();
  assert.equal(f.min, '22.5');
  assert.equal(f.sqlite, true);
  assert.equal(f.unpdfDeclared, '>=24');
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE t(x)');
  db.close();
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(pkg.engines.node, '>=22.5');
  const unpdf = JSON.parse(readFileSync(new URL('../node_modules/unpdf/package.json', import.meta.url), 'utf8'));
  assert.equal(unpdf.engines.node, '>=24');
  const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  assert.match(readme, /Node 22\.5/);
  assert.match(readme, /unpdf/);
  assert.match(readme, /engines\.node` `>=24`/);
});
