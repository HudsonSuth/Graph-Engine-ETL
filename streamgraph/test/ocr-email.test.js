// Local OCR (pdftoppm + tesseract, opt-in) and .eml ingestion: plain, quoted-printable, base64,
// HTML that is never fetched, thread links, attachment metadata, limits, re-scan, deletion, masking.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync, execFile as execFileCb } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, utimesSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { PGlite } from '@electric-sql/pglite';
import { readDocument } from '../src/documents/index.js';
import { recognizePdf, ocrRequested } from '../src/ocr.js';
import { DocumentsSource } from '../src/sources/documents.js';
import { documentsMapping } from '../src/studio/compile.js';
import { Mapper } from '../src/mapper.js';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine, MASK } from '../src/abac/engine.js';
import { SyncOut } from '../src/syncout/index.js';
import { makePdf } from './fixtures/make-documents.mjs';

delete process.env.STREAMGRAPH_OCR;

const tmp = () => mkdtempSync(join(tmpdir(), 'sg-ocr-'));
const bump = (path, s) => utimesSync(path, new Date(Date.now() + s * 1000), new Date(Date.now() + s * 1000));
const folderWith = files => { const d = tmp(); for (const [n, b] of Object.entries(files)) writeFileSync(join(d, n), b); return d; };
const blank = n => makePdf(Array.from({ length: n }, () => []));

function hasBin(bin, args) {
  try { execFileSync(bin, args, { stdio: 'ignore' }); return true; }
  catch (e) { return e?.status === 0; }
}
const liveOcr = hasBin('tesseract', ['--version']) && hasBin('pdftoppm', ['-v']);
const execFileP = promisify(execFileCb);

// Windows will not run a shebang script through execFile (ENOENT / EINVAL). The shims are CommonJS
// files and are started as `execFile(node, [script, ...args])`, which is the same on every OS.
const SHIM_SRC = {
  pdftoppm: `const fs = require('fs');
const args = process.argv.slice(2);
if (args.includes('-v') || args.includes('--version')) { console.error('pdftoppm version 0.shim'); process.exit(0); }
if (process.env.OCR_SHIM_LOG) fs.appendFileSync(process.env.OCR_SHIM_LOG, 'pdftoppm ' + args.join(' ') + '\\n');
let last = args.includes('-l') ? 1 : 3;
for (let i = 0; i < args.length; i++) if (args[i] === '-l') last = Math.min(30, Number(args[i + 1]) || 1);
const prefix = args[args.length - 1];
for (let i = 1; i <= last; i++) fs.writeFileSync(prefix + '-' + i + '.png', 'png');
`,
  tesseract: `const fs = require('fs');
const args = process.argv.slice(2);
if (args.includes('--version')) { console.log('tesseract 5.shim'); process.exit(0); }
if (process.env.OCR_SHIM_LOG) fs.appendFileSync(process.env.OCR_SHIM_LOG, 'tesseract ' + args.join(' ') + '\\n');
const sleep = Number(process.env.OCR_SHIM_SLEEP_MS || 0);
if (sleep) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, sleep);
process.stdout.write('level\\tpage_num\\tblock_num\\tpar_num\\tline_num\\tword_num\\tleft\\ttop\\twidth\\theight\\tconf\\ttext\\n');
process.stdout.write('5\\t1\\t1\\t1\\t1\\t1\\t0\\t0\\t10\\t10\\t90\\tHello\\n');
process.stdout.write('5\\t1\\t1\\t1\\t1\\t2\\t20\\t0\\t10\\t10\\t70\\tscanned\\n');
`,
};

function makeShims() {
  const dir = mkdtempSync(join(tmpdir(), 'sg-shim-'));
  const log = join(dir, 'log.txt');
  writeFileSync(log, '');
  for (const [name, src] of Object.entries(SHIM_SRC)) writeFileSync(join(dir, `${name}.cjs`), src);
  return { dir, log };
}
const shimEnv = (shim, extra = {}) => ({ ...process.env, OCR_SHIM_LOG: shim.log, OCR_SHIM_DIR: shim.dir, ...extra });
const shimRun = shim => (bin, args = [], opts = {}) => execFileP(process.execPath, [join(shim.dir, `${bin}.cjs`), ...args], opts);
const shimOptions = (shim, root, extraEnv = {}) => ({ env: shimEnv(shim, extraEnv), tmpRoot: root, execFile: shimRun(shim) });

function rig(folder, extra = {}) {
  const src = new DocumentsSource({ folder, topic: 'docs', ...extra }, { onError: () => {} });
  const g = new GraphStore(), m = new Mapper(documentsMapping({ id: 'docs', tables: [] }));
  const scan = async () => { const evs = []; await src.poll(async ev => { evs.push(ev); await m.apply(ev, g); }); return evs; };
  return { g, scan, src };
}

const parentMail = Buffer.from(
  'From: =?UTF-8?Q?Ada_Lovelace?= <ada@example.test>\r\n' +
  'To: Ben Okafor <ben@example.test>\r\n' +
  'Subject: Pump\r\n schedule\r\n' +
  'Date: Mon, 01 Dec 2025 10:00:00 +0000\r\n' +
  'Message-ID: <parent@example.test>\r\n' +
  'Content-Type: text/plain; charset=utf-8\r\n' +
  '\r\n' +
  'The pump needs a seal.\r\n');

const replyMail = Buffer.from(
  'From: Ben Okafor <ben@example.test>\r\n' +
  'To: Ada Lovelace <ada@example.test>\r\n' +
  'Cc: "Dee, Ops" <dee@example.test>\r\n' +
  'Subject: Re: Pump schedule\r\n' +
  'Date: Mon, 01 Dec 2025 11:00:00 +0000\r\n' +
  'Message-ID: <reply@example.test>\r\n' +
  'In-Reply-To: <parent@example.test>\r\n' +
  'References: <parent@example.test>\r\n' +
  'MIME-Version: 1.0\r\n' +
  'Content-Type: multipart/mixed; boundary="mix"\r\n' +
  '\r\n' +
  '--mix\r\n' +
  'Content-Type: text/plain; charset=utf-8\r\n' +
  'Content-Transfer-Encoding: quoted-printable\r\n' +
  '\r\n' +
  'Thanks for the note. Seal=3Dok.\r\n' +
  '--mix\r\n' +
  'Content-Type: application/pdf; name="quote.pdf"\r\n' +
  'Content-Disposition: attachment; filename="quote.pdf"\r\n' +
  'Content-Transfer-Encoding: base64\r\n' +
  '\r\n' +
  'JVBERi0x\r\n' +
  '--mix--\r\n');

test('ocrRequested is on only for ocr: true (an explicit false stays off)', () => {
  assert.equal(ocrRequested(undefined), false);
  assert.equal(ocrRequested(false), false);
  assert.equal(ocrRequested(true), true);
});

test('OCR fallback when OCR is disabled or the binary is missing', async () => {
  const off = await readDocument(blank(1), 'scan.pdf', {}, { ocr: false });
  assert.equal(off.sections.length, 0);
  assert.match(off.notes.join(' '), /scanned PDF.*OCR, which is not included/);
  const empty = mkdtempSync(join(tmpdir(), 'sg-nopath-'));
  const missing = await readDocument(blank(1), 'scan.pdf', {}, { ocr: true, ocrOptions: { env: { ...process.env, PATH: empty } } });
  assert.equal(missing.sections.length, 0);
  assert.match(missing.notes.join(' '), /scanned PDF.*OCR, which is not included/);
});

test('OCR shim reads a scanned page, marks provenance, and deletes its temp dir', async () => {
  const shim = makeShims(), root = tmp();
  const ocrOptions = shimOptions(shim, root);
  const parsed = await readDocument(blank(1), 'scan.pdf', {}, { ocr: true, ocrOptions });
  assert.equal(readdirSync(root).length, 0, 'temp dir is removed after OCR');
  assert.equal(parsed.sections.length, 1);
  assert.match(parsed.sections[0].text, /Hello scanned/);
  assert.equal(parsed.sections[0].ocr, true);
  assert.match(String(parsed.sections[0].ocr_engine), /tesseract/);
  assert.equal(parsed.sections[0].ocr_confidence, 80);
  assert.doesNotMatch(parsed.notes.join(' '), /which is not included/);
  assert.doesNotMatch(readFileSync(shim.log, 'utf8'), /https?:\/\//, 'OCR is not given a URL');
  const dir = folderWith({ 'scan.pdf': blank(1) });
  const { g, scan } = rig(dir, { ocr: true, ocrOptions });
  await scan();
  const sec = g.nodes('Section').find(s => s.props.source_file === 'scan.pdf');
  assert.equal(sec.props.ocr, true);
  assert.match(sec.props.text, /Hello scanned/);
  assert.equal(sec.props.ocr_confidence, 80);
  assert.equal(readdirSync(root).length, 0);
});

test('OCR page cap limits pdftoppm and tesseract to maxOcrPages', async () => {
  const shim = makeShims(), root = tmp();
  const parsed = await readDocument(blank(3), 'scan.pdf', { maxOcrPages: 1 }, { ocr: true, ocrOptions: shimOptions(shim, root) });
  const log = readFileSync(shim.log, 'utf8');
  const render = log.split('\n').find(l => l.startsWith('pdftoppm '));
  assert.match(render, /(^|\s)-l 1(\s|$)/, 'pdftoppm last page is the cap');
  assert.doesNotMatch(render, /-l 3/);
  const pages = log.split('\n').filter(l => l.startsWith('tesseract ') && l.includes('stdout'));
  assert.equal(pages.length, 1, 'tesseract runs once');
  assert.equal(parsed.sections.length, 1);
  assert.match(parsed.notes.join(' '), /1 of 3 pages/);
  assert.equal(readdirSync(root).length, 0);
});

test('OCR per-page timeout skips the page and still deletes temp files', async () => {
  const shim = makeShims(), root = tmp();
  const t0 = Date.now();
  const parsed = await readDocument(blank(1), 'scan.pdf', { maxOcrPages: 1, ocrPageTimeoutMs: 400 }, {
    ocr: true, ocrOptions: shimOptions(shim, root, { OCR_SHIM_SLEEP_MS: '5000' }),
  });
  assert.ok(Date.now() - t0 < 3000, `OCR returned in ${Date.now() - t0} ms`);
  assert.match(parsed.notes.join(' '), /timed out/);
  assert.equal(parsed.sections.length, 0);
  assert.equal(readdirSync(root).length, 0, 'temp dir is removed after a timeout');
});

test('STREAMGRAPH_OCR=1 reads a scanned page without an ocr flag', () => {
  const shim = makeShims();
  const index = pathToFileURL(fileURLToPath(new URL('../src/documents/index.js', import.meta.url))).href;
  const fixtures = pathToFileURL(fileURLToPath(new URL('./fixtures/make-documents.mjs', import.meta.url))).href;
  // file:// imports: a raw D:\\ path is not a valid ESM URL on Windows.
  const code = `
    import { execFile } from 'node:child_process';
    import { promisify } from 'node:util';
    import { join } from 'node:path';
    import { readDocument } from ${JSON.stringify(index)};
    import { makePdf } from ${JSON.stringify(fixtures)};
    const run = promisify(execFile);
    const dir = process.env.OCR_SHIM_DIR;
    const execShim = (bin, args, opts) => run(process.execPath, [join(dir, bin + '.cjs'), ...(args || [])], opts);
    const r = await readDocument(makePdf([[]]), 'scan.pdf', {}, { ocrOptions: { execFile: execShim, env: process.env } });
    const text = (r.sections || []).map(s => s.text).join(' ');
    if (!/Hello scanned/.test(text) || !r.sections.some(s => s.ocr === true)) {
      console.error(JSON.stringify({ text, notes: r.notes }));
      process.exit(2);
    }
  `;
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], {
    env: { ...process.env, STREAMGRAPH_OCR: '1', OCR_SHIM_DIR: shim.dir, OCR_SHIM_LOG: shim.log },
    encoding: 'utf8', cwd: fileURLToPath(new URL('..', import.meta.url)),
  });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('live OCR runs tesseract on a rendered page when it is installed', async (t) => {
  if (!liveOcr) { t.skip('tesseract or pdftoppm is not installed'); return; }
  const root = tmp();
  const r = await recognizePdf(makePdf([[{ x: 72, y: 700, text: 'HELLO', size: 72 }]]), { maxPages: 1, pageCount: 1, pageTimeoutMs: 30000, tmpRoot: root });
  assert.equal(readdirSync(root).length, 0);
  assert.equal(r.missing, false);
  assert.match(r.pages.map(p => p.text).join('\n'), /HELLO/i);
});

test('email bodies: plain text, quoted-printable and base64', async () => {
  const plain = await readDocument(Buffer.from('From: A <a@x.org>\nSubject: Hello\nDate: Thu, 1 Jan 2026 00:00:00 +0000\n\nBody line\n'), 'a.eml');
  assert.equal(plain.sections[0].text, 'Body line');
  assert.equal(plain.meta.subject, 'Hello');
  const qp = await readDocument(Buffer.from('From: A <a@x.org>\nSubject: Cafe\nDate: Thu, 1 Jan 2026 00:00:00 +0000\nContent-Transfer-Encoding: quoted-printable\nContent-Type: text/plain; charset=utf-8\n\nCaf=C3=A9\n'), 'q.eml');
  assert.equal(qp.sections[0].text, 'Café');
  const b64 = await readDocument(Buffer.from('From: A <a@x.org>\nSubject: B\nDate: Thu, 1 Jan 2026 00:00:00 +0000\nContent-Transfer-Encoding: base64\nContent-Type: text/plain; charset=utf-8\n\nSGVsbG8gYmFzZTY0\n'), 'b.eml');
  assert.equal(b64.sections[0].text, 'Hello base64');
});

test('multipart HTML is stripped and external links are never fetched', async () => {
  let hits = 0;
  const srv = http.createServer((q, s) => { hits++; s.end('no'); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  try {
    const html = Buffer.from(
      'From: A <a@x.org>\r\nTo: B <b@x.org>\r\nSubject: Page\r\nDate: Thu, 1 Jan 2026 00:00:00 +0000\r\n' +
      'MIME-Version: 1.0\r\nContent-Type: multipart/alternative; boundary="alt"\r\n\r\n' +
      '--alt\r\nContent-Type: text/html; charset=utf-8\r\n\r\n' +
      `<html><body><script>fetch("http://127.0.0.1:${port}/secret")</script>` +
      `<p>Hello <b>team</b></p><img src="http://127.0.0.1:${port}/a.png">` +
      `<a href="http://127.0.0.1:${port}/b">link text</a>` +
      `<p>See http://127.0.0.1:${port}/plain</p></body></html>\r\n--alt--\r\n`);
    const r = await readDocument(html, 'page.eml');
    assert.match(r.sections[0].text, /Hello\s+team/);
    assert.match(r.sections[0].text, /link text/);
    assert.doesNotMatch(r.sections[0].text, /fetch\(/);
    assert.doesNotMatch(r.sections[0].text, /<script/i);
    assert.match(r.notes.join(' '), /HTML in this email was turned into plain text/);
    await new Promise(res => setTimeout(res, 150));
    assert.equal(hits, 0, 'no image, script or link was requested');
  } finally { srv.close(); }
});

test('email thread links In-Reply-To and References by Message-ID', async () => {
  const dir = folderWith({ 'parent.eml': parentMail, 'reply.eml': replyMail });
  const { g, scan } = rig(dir);
  await scan();
  const thread = g.query('(a:Email)-[:IN_REPLY_TO]->(b:Email)');
  assert.equal(thread.length, 1);
  assert.equal(thread[0].a.key, 'reply@example.test');
  assert.equal(thread[0].b.key, 'parent@example.test');
  const refs = g.query('(a:Email)-[:REFERENCES]->(b:Email)');
  assert.equal(refs.length, 1);
  assert.equal(refs[0].a.key, 'reply@example.test');
  assert.equal(refs[0].b.key, 'parent@example.test');
  assert.equal(g.query('(d:Document)-[:HAS_EMAIL]->(e:Email)').length, 2);
  const ada = g.nodes('Person').find(p => p.key === 'ada@example.test');
  assert.equal(ada.props.name, 'Ada Lovelace');
  const dee = g.nodes('Person').find(p => p.key === 'dee@example.test');
  assert.equal(dee.props.name, 'Dee, Ops');
  assert.equal(g.query('(p:Person {key:"ben@example.test"})-[:SENT]->(e:Email {key:"reply@example.test"})').length, 1);
  assert.equal(g.query('(p:Person {key:"ada@example.test"})-[:RECEIVED]->(e:Email {key:"reply@example.test"})').length, 1);
  assert.equal(g.nodes('Document').find(d => d.props.file_name === 'parent.eml').props.subject, 'Pump schedule');
  const lone = Buffer.from('From: A <a@x.org>\nTo: B <b@x.org>\nSubject: Later\nDate: Tue, 2 Dec 2025 00:00:00 +0000\nMessage-ID: <extra@example.test>\nIn-Reply-To: <missing@example.test>\nReferences: <missing@example.test>\n\nLater.\n');
  const only = folderWith({ 'extra.eml': lone });
  const one = rig(only);
  await one.scan();
  assert.equal(one.g.nodes('Email').some(n => n.key === 'missing@example.test'), false, 'a Message-ID that is not in the folder is not invented');
  assert.equal(one.g.query('(a:Email)-[:IN_REPLY_TO]->(b:Email)').length, 0);
  rmSync(join(only, 'extra.eml'));
  await one.scan();
  assert.deepEqual(one.g.counts(), { nodes: 0, edges: 0 });
});

test('email provenance keeps source_file on the message and its attachments', async () => {
  const dir = folderWith({ 'parent.eml': parentMail, 'reply.eml': replyMail });
  const { g, scan } = rig(dir);
  await scan();
  const reply = g.nodes('Email').find(n => n.key === 'reply@example.test');
  assert.equal(reply.props.source_file, 'reply.eml');
  assert.equal(reply.props.sha256?.length, 64);
  const section = g.nodes('Section').find(s => s.props.source_file === 'reply.eml');
  assert.match(section.props.text, /Seal=ok/);
  const att = g.nodes('Attachment')[0];
  assert.equal(att.props.file_name, 'quote.pdf');
  assert.equal(att.props.content_type, 'application/pdf');
  assert.equal(att.props.size_bytes, Buffer.from('JVBERi0x', 'base64').length);
  assert.equal(att.props.source_file, 'reply.eml');
  assert.equal(g.query('(e:Email {key:"reply@example.test"})-[:HAS_ATTACHMENT]->(a:Attachment)').length, 1);
  assert.equal(JSON.stringify(g.nodes('Attachment')).includes('JVBERi0x'), false, 'attachment bytes are not stored');
  const sent = g.edges().filter(e => e.type === 'SENT' && e.props.header === 'from');
  assert.ok(sent.some(e => e.props.source_file === 'parent.eml'));
  assert.ok(sent.some(e => e.props.source_file === 'reply.eml'));
});

test('oversize and malformed .eml files are refused', async () => {
  await assert.rejects(readDocument(Buffer.alloc(3000, 0x41), 'big.eml', { maxFileBytes: 2000 }), /the limit is 2 KB/);
  await assert.rejects(readDocument(Buffer.from('just words\n'), 'nope.eml'), /no email headers/);
  await assert.rejects(readDocument(Buffer.from('From: a@x.org\0\nSubject: S\nDate: Thu, 1 Jan 2026 00:00:00 +0000\n\nbody'), 'bin.eml'), /binary/);
  const dir = folderWith({ 'bad.eml': Buffer.from('not an email'), 'parent.eml': parentMail });
  const { g, scan } = rig(dir);
  await scan();
  const bad = g.nodes('Document').find(d => d.props.file_name === 'bad.eml');
  assert.equal(bad.props.status, 'could not read');
  assert.match(bad.props.problem, /no email headers/);
  assert.equal(g.nodes('Email').length, 1, 'the good email is still read');
});

test('re-scan updates a changed email by hash and deletion removes its people and thread', async () => {
  const dir = folderWith({ 'parent.eml': parentMail, 'reply.eml': replyMail });
  const { g, scan } = rig(dir);
  await scan();
  const sha = g.nodes('Document').find(d => d.props.file_name === 'reply.eml').props.sha256;
  bump(join(dir, 'reply.eml'), 5);
  assert.deepEqual(await scan(), [], 'same bytes with a new time are not a change');
  const changed = Buffer.from(replyMail.toString('utf8').replace('Thanks for the note.', 'Thanks again.'));
  writeFileSync(join(dir, 'reply.eml'), changed);
  bump(join(dir, 'reply.eml'), 10);
  const evs = await scan();
  assert.match(g.nodes('Section').find(s => s.props.text?.includes('Thanks again'))?.props.text || '', /Thanks again/);
  const doc = g.nodes('Document').find(d => d.props.file_name === 'reply.eml');
  assert.notEqual(doc.props.sha256, sha);
  assert.ok(evs.every(e => e.data?.path !== 'parent.eml' && e.data?.source_file !== 'parent.eml'), 'the unchanged file sent nothing');
  rmSync(join(dir, 'reply.eml'));
  await scan();
  assert.equal(g.nodes('Email').some(n => n.key === 'reply@example.test'), false);
  assert.equal(g.nodes('Attachment').length, 0);
  assert.equal(g.query('(a:Email)-[:IN_REPLY_TO]->(b:Email)').length, 0);
  assert.equal(g.nodes('Person').some(p => p.key === 'dee@example.test'), false, 'a person named only by the removed mail is gone');
  assert.equal(g.nodes('Email').some(n => n.key === 'parent@example.test'), true);
  assert.equal(g.nodes('Person').some(p => p.key === 'ada@example.test'), true);
  rmSync(join(dir, 'parent.eml'));
  await scan();
  assert.deepEqual(g.counts(), { nodes: 0, edges: 0 });
});

test('access rules mask email fields and sync-out drops a deleted message', async () => {
  const mail = Buffer.from('From: Ada <ada@example.test>\nTo: Ben <ben@example.test>\nSubject: Hello\nDate: Thu, 1 Jan 2026 00:00:00 +0000\nMessage-ID: <one@example.test>\nContent-Type: multipart/mixed; boundary="m"\n\n--m\nContent-Type: text/plain\n\nSecret body\n--m\nContent-Type: application/pdf\nContent-Disposition: attachment; filename="secret.pdf"\nContent-Transfer-Encoding: base64\n\nYQ==\n--m--\n');
  const dir = folderWith({ 'one.eml': mail });
  const { g, scan } = rig(dir);
  await scan();
  const policy = new PolicyStore(); policy.register(g.schema());
  const engine = new AbacEngine(policy);
  engine.keyFields = { Document: ['doc_id', 'path'], Email: ['email_id'], Section: ['text'], Person: ['address'], Attachment: ['file_name'] };
  const analyst = engine.subject('analyst'), owner = engine.subject('owner');
  const email = g.nodes('Email')[0], section = g.nodes('Section')[0], person = g.nodes('Person')[0], att = g.nodes('Attachment')[0];
  assert.match(engine.viewNode(analyst, email).key, /^anon-/);
  for (const [node, field] of [[email, 'subject'], [email, 'source_file'], [section, 'text'], [person, 'address'], [att, 'file_name']]) {
    assert.equal(engine.viewNode(analyst, node).props[field], MASK, `${node.label}.${field} is hidden`);
  }
  assert.equal(engine.viewNode(owner, email).props.subject, 'Hello');
  assert.equal(engine.viewNode(owner, section).props.text, 'Secret body');
  policy.setField('Email', 'subject', 'low');
  assert.equal(engine.viewNode(analyst, email).props.subject, 'Hello');
  assert.equal(engine.viewNode(analyst, email).props.source_file, MASK);
  const db = new PGlite(), so = new SyncOut({ graph: g, engine, checkpointFile: join(tmp(), 'cp.json'), factories: { postgres: { instance: db } } });
  await so.load(); await so.configure([{ id: 'pg', name: 'W', kind: 'postgres', settings: {}, asUser: 'sync-service' }]); await so.cycle();
  const sent = (await db.query("SELECT props FROM sg_nodes WHERE label='Email'")).rows;
  assert.equal(sent.length, 1);
  assert.equal(sent[0].props.subject, 'Hello');
  assert.equal(sent[0].props.source_file, MASK);
  rmSync(join(dir, 'one.eml')); await scan(); await so.cycle();
  assert.equal((await db.query('SELECT count(*)::int n FROM sg_nodes')).rows[0].n, 0, 'removing the file removes its mail downstream');
  await so.stop(); await db.close();
});
