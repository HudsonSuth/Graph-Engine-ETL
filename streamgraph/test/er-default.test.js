// Studio default entity-resolution engine. A saved explore-settings.json is not rewritten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
delete process.env.STREAMGRAPH_PROCESSING;
import { ProcessingControl, DEFAULT_SETTINGS } from '../explore/server/processing.js';

test('the studio default ER engine is splink', () => {
  assert.equal(DEFAULT_SETTINGS.er.engine, 'splink');
  assert.equal(DEFAULT_SETTINGS.er.enabled, false);
  const ui = readFileSync(new URL('../public/studio.js', import.meta.url), 'utf8');
  assert.match(ui, /input\[name=eng\]:checked'\)\?\.value \|\| 'splink'/);
});

test('a saved explore-settings.json that says duke is kept', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-er-'));
  const saved = { stream: { enabled: false }, er: { enabled: true, engine: 'duke', types: { Customer: 'person' } } };
  writeFileSync(join(dir, 'explore-settings.json'), JSON.stringify(saved));
  const before = readFileSync(join(dir, 'explore-settings.json'), 'utf8');
  const ctl = new ProcessingControl({ dataDir: dir, baseConfig: {} });
  assert.equal(ctl.settings.er.engine, 'duke');
  assert.equal(ctl.settings.er.enabled, true);
  assert.equal(ctl.settings.er.types.Customer, 'person');
  assert.equal(readFileSync(join(dir, 'explore-settings.json'), 'utf8'), before);
});

test('a fresh data dir does not write settings and uses splink', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-er-'));
  const ctl = new ProcessingControl({ dataDir: dir, baseConfig: {} });
  assert.equal(ctl.settings.er.engine, 'splink');
  assert.equal(existsSync(join(dir, 'explore-settings.json')), false);
});
