// Proof the OCR and email tests catch a deliberately wrong build (SG_OCR_EMAIL_IMPL=wrong):
// scanned PDFs lose the fallback note, OCR ignores its page cap, and email thread / provenance links are dropped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('ocr and email suite fails when the page cap, OCR fallback, and email links are dropped', () => {
  const file = fileURLToPath(new URL('./ocr-email.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT' && k !== 'STREAMGRAPH_OCR'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], { env: { ...env, SG_OCR_EMAIL_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong OCR and email build');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*OCR fallback/);
  assert.match(out, /✖ [^\n]*OCR page cap/);
  assert.match(out, /✖ [^\n]*email thread/);
  assert.match(out, /✖ [^\n]*email provenance/);
});
