// A SPARQL 1.1 subset used by the local mock endpoint. It evaluates the read queries and the
// INSERT/DELETE updates the AllegroGraph sink sends. It is not a general SPARQL server and it
// does not listen; the mock HTTP wrapper does, on 127.0.0.1 only.
import { RDF_TYPE, XSD, stripSparqlLiterals } from '../src/rdf/terms.js';

const FORBIDDEN = /\b(LOAD|CLEAR|DROP|CREATE|COPY|MOVE|ADD|SERVICE)\b/i;

export class TripleStore {
  constructor() { this.rows = []; }
  get size() { return this.rows.length; }
  add(s, p, o, k, dt = '') {
    const key = `${s}\0${p}\0${k}\0${o}\0${dt}`;
    if (this.rows.some(r => r.key === key)) return;
    this.rows.push({ key, s, p, o, k, dt });
  }
  remove(s, p, o, k, dt = '') {
    const key = `${s}\0${p}\0${k}\0${o}\0${dt}`;
    this.rows = this.rows.filter(r => r.key !== key);
  }
  match(s, p, obj) {
    return this.rows.filter(r => (s == null || r.s === s) && (p == null || r.p === p) && (obj == null || (r.k === obj.k && r.o === obj.v && (obj.k === 'i' || (r.dt || '') === (obj.dt || '')))));
  }
}

const iri = v => ({ k: 'i', v });
const lit = (v, dt = '') => ({ k: 'l', v: String(v), dt });
const isNum = t => t && t.k === 'l' && /integer|double|decimal|float$/i.test(t.dt || '');

function same(a, b) {
  if (!a || !b) return false;
  if (a.k === 'i' || b.k === 'i') return a.k === b.k && a.v === b.v;
  if (isNum(a) && isNum(b)) return Number(a.v) === Number(b.v);
  return a.v === b.v;
}

function asTerm(v) {
  if (!v) return null;
  if (v.k === 'i' || v.k === 'l') return v;
  if (typeof v === 'boolean') return lit(v ? 'true' : 'false', XSD + 'boolean');
  if (typeof v === 'number') return lit(String(v), XSD + (Number.isInteger(v) ? 'integer' : 'double'));
  return null;
}

function bool(v) {
  if (typeof v === 'boolean') return v;
  if (v && v.k === 'l' && String(v.dt || '').endsWith('boolean')) return v.v === 'true';
  return false;
}

function num(v) {
  const t = asTerm(v);
  if (!t || t.k !== 'l') return null;
  if (!isNum(t) && !/^-?\d+(\.\d+)?$/.test(t.v)) return null;
  const n = Number(t.v);
  return Number.isFinite(n) ? n : null;
}

export function tokenize(input) {
  const s = String(input || '');
  const tokens = [];
  let i = 0;
  const push = t => tokens.push(t);
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '#') { while (i < s.length && s[i] !== '\n') i++; continue; }
    if (c === '"' || c === "'") {
      const triple = s.startsWith(c + c + c, i);
      const q = triple ? c + c + c : c;
      i += q.length;
      let value = '';
      while (i < s.length && !s.startsWith(q, i)) {
        if (s[i] === '\\') {
          const n = s[i + 1];
          if (n === 'u' || n === 'U') {
            const len = n === 'u' ? 4 : 8;
            value += String.fromCodePoint(parseInt(s.slice(i + 2, i + 2 + len), 16));
            i += 2 + len;
            continue;
          }
          const map = { n: '\n', r: '\r', t: '\t', '\\': '\\', '"': '"', "'": "'" };
          value += map[n] ?? n ?? '';
          i += 2;
          continue;
        }
        value += s[i++];
      }
      if (!s.startsWith(q, i)) throw new Error('SPARQL literal is not closed');
      i += q.length;
      while (i < s.length && /\s/.test(s[i])) i++;
      let dt = '';
      if (s.startsWith('^^', i)) {
        i += 2;
        while (i < s.length && /\s/.test(s[i])) i++;
        if (s[i] === '<') {
          const j = s.indexOf('>', i);
          dt = s.slice(i + 1, j);
          i = j + 1;
        } else {
          const j = i;
          while (i < s.length && /[A-Za-z0-9_:]/.test(s[i])) i++;
          dt = s.slice(j, i);
        }
      } else if (s[i] === '@') {
        i++;
        while (i < s.length && /[A-Za-z-]/.test(s[i])) i++;
      }
      push({ t: 'lit', v: value, dt });
      continue;
    }
    if (c === '<') {
      const next = s[i + 1];
      if (!next || next === '=' || /\s/.test(next) || next === '?' || next === '(' || /[0-9]/.test(next)) {
        if (s.startsWith('<=', i)) { push({ t: '<=' }); i += 2; continue; }
        push({ t: '<' });
        i++;
        continue;
      }
      const j = s.indexOf('>', i + 1);
      if (j < 0) throw new Error('SPARQL IRI is not closed');
      push({ t: 'iri', v: s.slice(i + 1, j) });
      i = j + 1;
      continue;
    }
    if (c === '?') {
      i++;
      const j = i;
      while (i < s.length && /[A-Za-z0-9_]/.test(s[i])) i++;
      push({ t: 'var', v: s.slice(j, i) });
      continue;
    }
    if ('{}();.,'.includes(c)) { push({ t: c }); i++; continue; }
    if (s.startsWith('||', i) || s.startsWith('&&', i) || s.startsWith('!=', i) || s.startsWith('<=', i) || s.startsWith('>=', i)) {
      push({ t: s.slice(i, i + 2) }); i += 2; continue;
    }
    if ('=!<>'.includes(c)) { push({ t: c }); i++; continue; }
    if (/[A-Za-z0-9_:]/.test(c) || c === '-') {
      const j = i;
      while (i < s.length && /[A-Za-z0-9_:\-]/.test(s[i])) i++;
      push({ t: 'word', v: s.slice(j, i) });
      continue;
    }
    throw new Error(`Unexpected SPARQL character ${JSON.stringify(c)}`);
  }
  return tokens;
}

class Tokens {
  constructor(list) { this.list = list; this.i = 0; }
  peek() { return this.list[this.i]; }
  done() { return this.i >= this.list.length; }
  next() { return this.list[this.i++]; }
  near() { return this.list.slice(this.i, this.i + 6).map(t => t.v || t.t).join(' '); }
}

const isWord = (p, w) => p && p.t === 'word' && p.v.toUpperCase() === w.toUpperCase();

function expect(ts, type) {
  const p = ts.next();
  if (!p || p.t !== type) throw new Error(`expected ${type} near "${ts.near()}"`);
  return p;
}
function expectWord(ts, w) {
  const p = ts.next();
  if (!isWord(p, w)) throw new Error(`expected ${w} near "${ts.near()}"`);
  return p;
}

function parseTerm(ts) {
  const p = ts.peek();
  if (!p) throw new Error('expected a term');
  if (p.t === 'var' || p.t === 'iri' || p.t === 'lit') return ts.next();
  if (p.t === 'word' && p.v === 'a') { ts.next(); return { t: 'iri', v: RDF_TYPE }; }
  if (p.t === 'word' && /^-?\d+(\.\d+)?$/.test(p.v)) {
    ts.next();
    return { t: 'lit', v: p.v, dt: p.v.includes('.') ? XSD + 'double' : XSD + 'integer' };
  }
  if (p.t === 'word' && (p.v === 'true' || p.v === 'false')) {
    ts.next();
    return { t: 'lit', v: p.v, dt: XSD + 'boolean' };
  }
  throw new Error(`expected a term near "${ts.near()}"`);
}

function parseVerb(ts) {
  const p = ts.peek();
  if (p && p.t === 'word' && p.v === 'a') { ts.next(); return { t: 'iri', v: RDF_TYPE }; }
  return parseTerm(ts);
}

function parseTriples(ts) {
  const subject = parseTerm(ts);
  const ops = [];
  for (;;) {
    const pred = parseVerb(ts);
    const obj = parseTerm(ts);
    ops.push({ op: 'triple', s: subject, p: pred, o: obj });
    if (ts.peek()?.t === ';') {
      ts.next();
      if (ts.peek()?.t === '.') { ts.next(); break; }
      continue;
    }
    if (ts.peek()?.t === '.') ts.next();
    break;
  }
  return ops.length === 1 ? ops[0] : { op: 'group', ops };
}

function parseExpr(ts) { return parseOr(ts); }

function parseOr(ts) {
  let left = parseAnd(ts);
  while (ts.peek()?.t === '||') { ts.next(); left = { type: 'or', left, right: parseAnd(ts) }; }
  return left;
}
function parseAnd(ts) {
  let left = parseNot(ts);
  while (ts.peek()?.t === '&&') { ts.next(); left = { type: 'and', left, right: parseNot(ts) }; }
  return left;
}
function parseNot(ts) {
  if (ts.peek()?.t === '!') { ts.next(); return { type: 'not', expr: parseNot(ts) }; }
  return parseCompare(ts);
}
function parseCompare(ts) {
  const left = parsePostfix(ts);
  const op = ts.peek()?.t;
  if (op === '=' || op === '!=' || op === '<' || op === '>' || op === '<=' || op === '>=') {
    ts.next();
    return { type: 'cmp', op, left, right: parsePostfix(ts) };
  }
  return left;
}
function parseList(ts) {
  expect(ts, '(');
  const list = [];
  if (ts.peek()?.t !== ')') {
    list.push(parseExpr(ts));
    while (ts.peek()?.t === ',') { ts.next(); list.push(parseExpr(ts)); }
  }
  expect(ts, ')');
  return list;
}
function parsePostfix(ts) {
  const left = parsePrimary(ts);
  if (isWord(ts.peek(), 'NOT')) {
    ts.next();
    expectWord(ts, 'IN');
    return { type: 'in', not: true, left, list: parseList(ts) };
  }
  if (isWord(ts.peek(), 'IN')) {
    ts.next();
    return { type: 'in', not: false, left, list: parseList(ts) };
  }
  return left;
}
function parsePrimary(ts) {
  if (ts.peek()?.t === '(') { ts.next(); const e = parseOr(ts); expect(ts, ')'); return e; }
  const p = ts.peek();
  if (p?.t === 'word' && ts.list[ts.i + 1]?.t === '(') {
    const name = ts.next().v.toUpperCase();
    return { type: 'call', name, args: parseList(ts) };
  }
  return { type: 'term', term: parseTerm(ts) };
}

function parseValues(ts) {
  expectWord(ts, 'VALUES');
  const name = expect(ts, 'var').v;
  expect(ts, '{');
  const terms = [];
  while (ts.peek() && ts.peek().t !== '}') terms.push(termOf(parseTerm(ts)));
  expect(ts, '}');
  return { op: 'values', name, terms };
}

function termOf(tok) {
  if (tok.t === 'iri') return iri(tok.v);
  if (tok.t === 'lit') return lit(tok.v, tok.dt || '');
  throw new Error('VALUES entries must be IRIs or literals');
}

function branchOf(el) {
  if (el?.op === 'group') return el.ops;
  return [el];
}

function parseSequence(ts, stop) {
  const items = [];
  while (!ts.done() && !stop(ts.peek())) {
    if (isWord(ts.peek(), 'UNION')) throw new Error('UNION is missing its left side');
    items.push(parseElement(ts));
    while (isWord(ts.peek(), 'UNION')) {
      ts.next();
      const right = parseElement(ts);
      const left = items.pop();
      if (left?.op === 'union') { left.branches.push(branchOf(right)); items.push(left); }
      else items.push({ op: 'union', branches: [branchOf(left), branchOf(right)] });
    }
  }
  return items;
}

function parseElement(ts) {
  const p = ts.peek();
  if (p?.t === '{') {
    ts.next();
    const ops = parseSequence(ts, t => t?.t === '}');
    expect(ts, '}');
    return { op: 'group', ops };
  }
  if (isWord(p, 'OPTIONAL')) {
    ts.next();
    expect(ts, '{');
    const ops = parseSequence(ts, t => t?.t === '}');
    expect(ts, '}');
    return { op: 'optional', ops };
  }
  if (isWord(p, 'FILTER')) {
    ts.next();
    expect(ts, '(');
    const expr = parseExpr(ts);
    expect(ts, ')');
    return { op: 'filter', expr };
  }
  if (isWord(p, 'BIND')) {
    ts.next();
    expect(ts, '(');
    const expr = parseExpr(ts);
    expectWord(ts, 'AS');
    const name = expect(ts, 'var').v;
    expect(ts, ')');
    return { op: 'bind', name, expr };
  }
  if (isWord(p, 'VALUES')) return parseValues(ts);
  return parseTriples(ts);
}

function parseSelect(ts) {
  expectWord(ts, 'SELECT');
  let distinct = false;
  if (isWord(ts.peek(), 'DISTINCT')) { ts.next(); distinct = true; }
  const vars = [];
  const aggs = [];
  while (!isWord(ts.peek(), 'WHERE')) {
    if (ts.peek()?.t === '(') {
      ts.next();
      expectWord(ts, 'COUNT');
      expect(ts, '(');
      let innerDistinct = false;
      if (isWord(ts.peek(), 'DISTINCT')) { ts.next(); innerDistinct = true; }
      const v = expect(ts, 'var').v;
      expect(ts, ')');
      expectWord(ts, 'AS');
      const as = expect(ts, 'var').v;
      expect(ts, ')');
      aggs.push({ var: v, as, distinct: innerDistinct });
      continue;
    }
    vars.push(expect(ts, 'var').v);
  }
  expectWord(ts, 'WHERE');
  expect(ts, '{');
  const ops = parseSequence(ts, t => t?.t === '}');
  expect(ts, '}');
  const group = [];
  if (isWord(ts.peek(), 'GROUP')) {
    ts.next();
    expectWord(ts, 'BY');
    while (ts.peek()?.t === 'var') group.push(ts.next().v);
  }
  let limit = null;
  if (isWord(ts.peek(), 'LIMIT')) {
    ts.next();
    const n = ts.next();
    limit = Number(n?.v);
    if (!Number.isFinite(limit)) throw new Error('LIMIT is not a number');
  }
  if (!ts.done()) throw new Error(`leftover SPARQL near "${ts.near()}"`);
  return { distinct, vars, aggs, ops, group, limit };
}

function resolve(tok, sol) {
  if (!tok) return null;
  if (tok.t === 'var') return sol[tok.v] || null;
  if (tok.t === 'iri') return iri(tok.v);
  if (tok.t === 'lit') return lit(tok.v, tok.dt || '');
  return null;
}

function evalCall(expr, sol, store) {
  if (expr.name === 'BOUND') {
    const arg = expr.args[0];
    if (arg?.type === 'term' && arg.term.t === 'var') return sol[arg.term.v] != null;
  }
  const args = expr.args.map(a => evalExpr(a, sol, store));
  switch (expr.name) {
    case 'STR': {
      const t = asTerm(args[0]);
      return t ? lit(t.v) : null;
    }
    case 'LCASE': {
      const t = asTerm(args[0]);
      return t ? lit(String(t.v).toLowerCase()) : null;
    }
    case 'CONTAINS':
    case 'STRSTARTS': {
      const a = asTerm(args[0]), b = asTerm(args[1]);
      if (!a || !b) return false;
      return expr.name === 'CONTAINS' ? String(a.v).includes(String(b.v)) : String(a.v).startsWith(String(b.v));
    }
    case 'STRAFTER': {
      const a = asTerm(args[0]), b = asTerm(args[1]);
      if (!a || !b) return lit('');
      const i = String(a.v).indexOf(String(b.v));
      return lit(i < 0 ? '' : String(a.v).slice(i + String(b.v).length));
    }
    case 'CONCAT':
      return lit(args.map(v => asTerm(v)?.v ?? '').join(''));
    case 'XSD:INTEGER': {
      const t = asTerm(args[0]);
      if (!t) return null;
      const n = Number(t.v);
      if (!Number.isFinite(n)) return null;
      return lit(String(Math.trunc(n)), XSD + 'integer');
    }
    default:
      throw new Error(`unsupported SPARQL function ${expr.name}`);
  }
}

function evalExpr(expr, sol, store) {
  switch (expr.type) {
    case 'term': return resolve(expr.term, sol);
    case 'or': return bool(evalExpr(expr.left, sol, store)) || bool(evalExpr(expr.right, sol, store));
    case 'and': return bool(evalExpr(expr.left, sol, store)) && bool(evalExpr(expr.right, sol, store));
    case 'not': return !bool(evalExpr(expr.expr, sol, store));
    case 'call': return evalCall(expr, sol, store);
    case 'in': {
      const left = asTerm(evalExpr(expr.left, sol, store));
      const hit = expr.list.some(item => same(left, asTerm(evalExpr(item, sol, store))));
      return expr.not ? !hit : hit;
    }
    case 'cmp': {
      const l = evalExpr(expr.left, sol, store);
      const r = evalExpr(expr.right, sol, store);
      if (expr.op === '=' || expr.op === '!=') {
        const eq = same(asTerm(l), asTerm(r));
        return expr.op === '=' ? eq : !eq;
      }
      const ln = num(l), rn = num(r);
      if (ln == null || rn == null) return false;
      if (expr.op === '<') return ln < rn;
      if (expr.op === '>') return ln > rn;
      if (expr.op === '<=') return ln <= rn;
      if (expr.op === '>=') return ln >= rn;
      return false;
    }
    default: {
      const unexpected = expr.type;
      throw new Error(`unsupported expression ${unexpected}`);
    }
  }
}

function joinTriple(op, sols, store) {
  const out = [];
  for (const sol of sols) {
    const s = resolve(op.s, sol);
    const p = resolve(op.p, sol);
    const o = resolve(op.o, sol);
    if ((op.s.t !== 'var' && !s) || (op.p.t !== 'var' && !p) || (op.o.t !== 'var' && !o)) continue;
    const hits = store.match(s && op.s.t !== 'var' ? s.v : (s && op.s.t === 'var' ? s.v : null), p && (op.p.t !== 'var' || sol[op.p.v]) ? p.v : null, o && (op.o.t !== 'var' || sol[op.o.v]) ? o : null);
    for (const hit of hits) {
      const next = { ...sol };
      if (!assign(next, op.s, iri(hit.s)) || !assign(next, op.p, iri(hit.p)) || !assign(next, op.o, hit.k === 'i' ? iri(hit.o) : lit(hit.o, hit.dt || ''))) continue;
      out.push(next);
    }
  }
  return out;
}

function assign(sol, tok, value) {
  if (tok.t !== 'var') return same(resolve(tok, sol), value);
  if (sol[tok.v] && !same(sol[tok.v], value)) return false;
  sol[tok.v] = value;
  return true;
}

function evalSeq(ops, incoming, store) {
  let sols = incoming;
  for (const op of ops) sols = evalOp(op, sols, store);
  return sols;
}

function evalOp(op, sols, store) {
  switch (op.op) {
    case 'triple': return joinTriple(op, sols, store);
    case 'group': return evalSeq(op.ops, sols, store);
    case 'optional': {
      const out = [];
      for (const sol of sols) {
        const ext = evalSeq(op.ops, [{ ...sol }], store);
        if (ext.length) out.push(...ext);
        else out.push(sol);
      }
      return out;
    }
    case 'union': return op.branches.flatMap(branch => evalSeq(branch, sols.map(s => ({ ...s })), store));
    case 'filter': return sols.filter(s => bool(evalExpr(op.expr, s, store)));
    case 'bind': return sols.map(s => ({ ...s, [op.name]: asTerm(evalExpr(op.expr, s, store)) || lit('') }));
    case 'values': return sols.flatMap(s => op.terms.map(term => ({ ...s, [op.name]: term })));
    default: {
      const unexpected = op.op;
      throw new Error(`unsupported SPARQL operation ${unexpected}`);
    }
  }
}

function termKey(t) { return t ? `${t.k}:${t.dt || ''}:${t.v}` : ''; }

function project(select, sols) {
  if (select.aggs.length) {
    const groups = new Map();
    const put = (key, sol) => { const list = groups.get(key) || []; list.push(sol); groups.set(key, list); };
    if (!sols.length && !select.group.length) put('', {});
    for (const sol of sols) put(select.group.map(v => termKey(sol[v])).join('\0'), sol);
    const rows = [];
    for (const list of groups.values()) {
      const row = {};
      for (const v of select.group) row[v] = list[0][v];
      for (const agg of select.aggs) {
        const values = list.map(s => s[agg.var]).filter(Boolean).map(termKey);
        row[agg.as] = lit(String(new Set(values).size), XSD + 'integer');
      }
      rows.push(row);
    }
    return clip(rows, select.limit);
  }
  const vars = select.vars;
  let rows = sols.map(sol => Object.fromEntries(vars.map(v => [v, sol[v]])));
  if (select.distinct) {
    const seen = new Set();
    rows = rows.filter(row => {
      const key = vars.map(v => termKey(row[v])).join('\0');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  return clip(rows, select.limit);
}

function clip(rows, limit) { return limit == null ? rows : rows.slice(0, limit); }

export function evalSelect(store, query) {
  const stripped = stripSparqlLiterals(query);
  if (FORBIDDEN.test(stripped) || /\b(INSERT|DELETE)\b/i.test(stripped)) throw new Error('read query contains an update');
  const select = parseSelect(new Tokens(tokenize(query)));
  const sols = evalSeq(select.ops, [{}], store);
  const rows = project(select, sols);
  const vars = [...select.vars, ...select.aggs.map(a => a.as), ...select.group.filter(v => !select.vars.includes(v))];
  return {
    head: { vars },
    results: {
      bindings: rows.map(row => {
        const out = {};
        for (const v of vars) if (row[v]) out[v] = row[v].k === 'i' ? { type: 'uri', value: row[v].v } : { type: 'literal', value: row[v].v, ...(row[v].dt ? { datatype: row[v].dt } : {}) };
        return out;
      }),
    },
  };
}

function collectTriples(ops, acc = []) {
  for (const op of ops || []) {
    switch (op.op) {
      case 'triple': acc.push(op); break;
      case 'group':
      case 'optional': collectTriples(op.ops, acc); break;
      case 'union': for (const branch of op.branches) collectTriples(branch, acc); break;
      case 'filter':
      case 'bind':
      case 'values': break;
      default: {
        const unexpected = op.op;
        throw new Error(`unsupported pattern ${unexpected}`);
      }
    }
  }
  return acc;
}

function instantiate(op, sol) {
  const s = resolve(op.s, sol);
  const p = resolve(op.p, sol);
  const o = resolve(op.o, sol);
  if (!s || !p || !o || s.k !== 'i' || p.k !== 'i') return null;
  return { s: s.v, p: p.v, o: o.v, k: o.k, dt: o.dt || '' };
}

function parseDataTriples(ts) {
  const ops = [];
  while (ts.peek() && ts.peek().t !== '}') ops.push(parseTriples(ts));
  return collectTriples(ops);
}

export function applyUpdate(store, query) {
  const stripped = stripSparqlLiterals(query);
  if (FORBIDDEN.test(stripped)) throw new Error('refusing LOAD, CLEAR, DROP, CREATE, COPY, MOVE, ADD or SERVICE');
  const ts = new Tokens(tokenize(query));
  while (!ts.done()) {
    if (ts.peek()?.t === ';') { ts.next(); continue; }
    if (isWord(ts.peek(), 'INSERT')) {
      ts.next();
      expectWord(ts, 'DATA');
      expect(ts, '{');
      const triples = parseDataTriples(ts);
      expect(ts, '}');
      for (const triple of triples) {
        const row = instantiate(triple, {});
        if (!row) throw new Error('INSERT DATA triple is not ground');
        store.add(row.s, row.p, row.o, row.k, row.dt);
      }
      continue;
    }
    if (isWord(ts.peek(), 'DELETE')) {
      ts.next();
      let template = null;
      if (ts.peek()?.t === '{') {
        ts.next();
        template = parseDataTriples(ts);
        expect(ts, '}');
      }
      expectWord(ts, 'WHERE');
      expect(ts, '{');
      const ops = parseSequence(ts, t => t?.t === '}');
      expect(ts, '}');
      const sols = evalSeq(ops, [{}], store);
      const patterns = template || collectTriples(ops);
      for (const sol of sols) for (const pattern of patterns) {
        const row = instantiate(pattern, sol);
        if (row) store.remove(row.s, row.p, row.o, row.k, row.dt);
      }
      continue;
    }
    throw new Error(`unsupported SPARQL update near "${ts.near()}"`);
  }
}
