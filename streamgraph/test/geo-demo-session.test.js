// Geo demo Explore session timing. The Windows CI log uses this line to compare with the OSINT session.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { startGeoDemo } from '../explore/demos/geo/run.js';

test('geo demo Explore session returns the bundled graph', { timeout: 60000 }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-geo-session-'));
  const app = await startGeoDemo({ port: 0, dataDir: dir, log: null, offline: true });
  try {
    const t0 = Date.now();
    const session = await fetch(`http://127.0.0.1:${app.port}/api/explore/session`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    assert.equal(session.status, 200);
    const body = await session.json();
    const ms = Date.now() - t0;
    console.log(`GEO demo session fetch: ${ms} ms`);
    assert.ok((body.snapshot?.items || []).some(it => it.kind === 'node'), 'geo Explore session has nodes');
  } finally {
    await app.close();
    for (let i = 0; i < 10; i++) {
      try { rmSync(dir, { recursive: true, force: true }); break; }
      catch { await new Promise(r => setTimeout(r, 200)); }
    }
  }
});
