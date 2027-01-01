import { failAt } from './error.js';
import { tokenize, WRITE_WORDS } from './tokenize.js';

const AGG = new Set(['COUNT', 'SUM', 'AVG', 'MIN', 'MAX']);

class Parser {
  constructor(src) {
    this.src = String(src ?? '');
    this.tokens = tokenize(this.src);
    this.i = 0;
  }
  peek(n = 0) { return this.tokens[this.i + n]; }
  at() { return this.peek()?.start ?? this.src.length; }
  eat() { return this.tokens[this.i++]; }
  isKw(word, n = 0) { return this.peek(n)?.t === 'kw' && this.peek(n).v === word; }
  isPunct(v, n = 0) { return this.peek(n)?.t === 'punct' && this.peek(n).v === v; }
  eatKw(word) { if (!this.isKw(word)) return false; this.eat(); return true; }
  eatPunct(v) { if (!this.isPunct(v)) return false; this.eat(); return true; }
  expectKw(word) { if (!this.eatKw(word)) throw failAt(this.src, this.at(), `Expected ${word}`); }
  expectPunct(v) { if (!this.eatPunct(v)) throw failAt(this.src, this.at(), `Expected "${v}"`); }
  ident() {
    const t = this.peek();
    if (t?.t === 'ident') return this.eat().v;
    if (t?.t === 'kw' && !WRITE_WORDS.has(t.v) && !['MATCH', 'WHERE', 'RETURN'].includes(t.v)) return this.eat().v.toLowerCase() === t.v ? t.v : t.v;
    throw failAt(this.src, this.at(), 'Expected a name');
  }
  name() {
    const t = this.peek();
    if (t?.t === 'ident' || t?.t === 'kw') { this.eat(); return this.src.slice(t.start, t.end); }
    throw failAt(this.src, this.at(), 'Expected a name');
  }

  parse() {
    this.rejectWrites();
    if (this.peek().t === 'eof') throw failAt(this.src, 0, 'Query is empty');
    const matches = [];
    if (!this.isKw('MATCH')) throw failAt(this.src, this.at(), 'A read query starts with MATCH');
    while (this.eatKw('MATCH')) {
      matches.push(this.pattern());
      while (this.eatPunct(',')) matches.push(this.pattern());
    }
    const where = this.eatKw('WHERE') ? this.orExpr() : null;
    this.expectKw('RETURN');
    const distinct = this.eatKw('DISTINCT');
    const items = [this.retItem()];
    while (this.eatPunct(',')) items.push(this.retItem());
    let order = null;
    if (this.eatKw('ORDER')) {
      this.expectKw('BY');
      order = [this.orderItem()];
      while (this.eatPunct(',')) order.push(this.orderItem());
    }
    const skip = this.eatKw('SKIP') ? this.intOrParam('SKIP') : null;
    const limit = this.eatKw('LIMIT') ? this.intOrParam('LIMIT') : null;
    if (this.eatPunct(';')) { /* trailing semicolon */ }
    if (this.peek().t !== 'eof') throw failAt(this.src, this.at(), `Unexpected "${this.peek().v || 'end'}"`);
    return { matches, where, distinct, items, order, skip, limit };
  }

  rejectWrites() {
    for (const t of this.tokens) {
      if (t.t === 'kw' && WRITE_WORDS.has(t.v)) {
        throw failAt(this.src, t.start, `Only read-only queries are allowed (found ${t.v})`, { code: 'write', status: 400 });
      }
      if (t.t === 'kw' && (t.v === 'OPTIONAL' || t.v === 'UNION' || t.v === 'UNWIND' || t.v === 'CASE')) {
        throw failAt(this.src, t.start, `${t.v} is not in this Cypher subset`, { code: 'unsupported' });
      }
    }
    const semis = this.tokens.filter(t => t.t === 'punct' && t.v === ';');
    if (semis.length > 1 || (semis.length === 1 && this.tokens[this.tokens.length - 2] !== semis[0])) {
      throw failAt(this.src, semis[0].start, 'Only one statement is allowed');
    }
  }

  pattern() {
    const start = this.node();
    const steps = [];
    while (this.isPunct('-') || this.isPunct('<-')) {
      const rel = this.rel();
      const node = this.node();
      steps.push({ rel, node });
    }
    return { start, steps };
  }

  labels() {
    const labels = [];
    while (this.eatPunct(':')) {
      labels.push(this.name());
      while (this.eatPunct('|')) labels.push(this.name());
    }
    return labels;
  }

  node() {
    this.expectPunct('(');
    let variable = null;
    if ((this.peek().t === 'ident' || this.peek().t === 'kw') && (this.isPunct(')', 1) || this.isPunct(':', 1) || this.isPunct('{', 1))) {
      variable = this.name();
    }
    const labels = this.labels();
    const props = this.isPunct('{') ? this.map() : [];
    this.expectPunct(')');
    return { variable, labels, props };
  }

  rel() {
    let dir = 'out';
    if (this.eatPunct('<-')) dir = 'in';
    else this.expectPunct('-');
    this.expectPunct('[');
    let variable = null;
    if ((this.peek().t === 'ident' || this.peek().t === 'kw') && (this.isPunct(']', 1) || this.isPunct(':', 1) || this.isPunct('{', 1) || this.isPunct('*', 1))) {
      variable = this.name();
    }
    const types = [];
    if (this.eatPunct(':')) {
      types.push(this.name());
      while (this.eatPunct('|')) types.push(this.name());
    }
    let hops = null;
    if (this.eatPunct('*')) {
      hops = { min: 1, max: 1 };
      if (this.peek().t === 'number') {
        hops.min = this.eat().v;
        if (this.eatPunct('..')) hops.max = this.peek().t === 'number' ? this.eat().v : null;
        else hops.max = hops.min;
      } else if (this.eatPunct('..')) {
        hops.min = 1;
        hops.max = this.peek().t === 'number' ? this.eat().v : null;
      } else {
        hops.min = 1;
        hops.max = null;
      }
    }
    const props = this.isPunct('{') ? this.map() : [];
    this.expectPunct(']');
    if (dir === 'in') this.expectPunct('-');
    else if (this.eatPunct('->')) dir = 'out';
    else { this.expectPunct('-'); dir = 'both'; }
    return { variable, types, dir, hops, props };
  }

  map() {
    this.expectPunct('{');
    const props = [];
    if (!this.isPunct('}')) {
      props.push(this.mapEntry());
      while (this.eatPunct(',')) props.push(this.mapEntry());
    }
    this.expectPunct('}');
    return props;
  }
  mapEntry() {
    const key = this.name();
    this.expectPunct(':');
    return [key, this.value()];
  }

  value() {
    const t = this.peek();
    if (t?.t === 'param') { this.eat(); return { kind: 'param', name: t.v }; }
    if (t?.t === 'string' || t?.t === 'number') { this.eat(); return { kind: 'lit', value: t.v }; }
    if (this.eatKw('TRUE')) return { kind: 'lit', value: true };
    if (this.eatKw('FALSE')) return { kind: 'lit', value: false };
    if (this.eatKw('NULL')) return { kind: 'lit', value: null };
    if (this.eatPunct('-') && this.peek().t === 'number') return { kind: 'lit', value: -this.eat().v };
    if (this.isPunct('[')) return this.list();
    throw failAt(this.src, this.at(), 'Expected a value');
  }
  list() {
    this.expectPunct('[');
    const items = [];
    if (!this.isPunct(']')) {
      items.push(this.value());
      while (this.eatPunct(',')) items.push(this.value());
    }
    this.expectPunct(']');
    return { kind: 'list', items };
  }

  orExpr() {
    let left = this.andExpr();
    while (this.eatKw('OR')) left = { kind: 'or', left, right: this.andExpr() };
    if (this.isKw('XOR')) throw failAt(this.src, this.at(), 'XOR is not in this Cypher subset', { code: 'unsupported' });
    return left;
  }
  andExpr() {
    let left = this.notExpr();
    while (this.eatKw('AND')) left = { kind: 'and', left, right: this.notExpr() };
    return left;
  }
  notExpr() {
    if (this.eatKw('NOT')) return { kind: 'not', expr: this.notExpr() };
    return this.pred();
  }
  pred() {
    if (this.eatPunct('(')) {
      const e = this.orExpr();
      this.expectPunct(')');
      return e;
    }
    const left = this.operand();
    if (this.eatKw('IS')) {
      const not = this.eatKw('NOT');
      this.expectKw('NULL');
      return { kind: 'isnull', left, not };
    }
    if (this.eatKw('IN')) return { kind: 'in', left, right: this.operand() };
    if (this.eatKw('CONTAINS')) return { kind: 'cmp', op: 'CONTAINS', left, right: this.operand() };
    if (this.eatKw('STARTS')) { this.expectKw('WITH'); return { kind: 'cmp', op: 'STARTS WITH', left, right: this.operand() }; }
    if (this.eatKw('ENDS')) { this.expectKw('WITH'); return { kind: 'cmp', op: 'ENDS WITH', left, right: this.operand() }; }
    const t = this.peek();
    if (t?.t === 'punct' && ['=', '<>', '!=', '<', '<=', '>', '>='].includes(t.v)) {
      const op = this.eat().v === '!=' ? '<>' : t.v;
      return { kind: 'cmp', op, left, right: this.operand() };
    }
    return { kind: 'truthy', left };
  }

  operand() {
    if (this.isPunct('[')) return this.list();
    const t = this.peek();
    if (t?.t === 'param' || t?.t === 'string' || t?.t === 'number' || this.isKw('TRUE') || this.isKw('FALSE') || this.isKw('NULL') || this.isPunct('-')) {
      return this.value();
    }
    if (t?.t === 'kw' && AGG.has(t.v) && this.isPunct('(', 1)) return this.agg();
    const variable = this.name();
    if (this.eatPunct('.')) return { kind: 'prop', variable, prop: this.name() };
    return { kind: 'var', variable };
  }

  agg() {
    const fn = this.eat().v;
    this.expectPunct('(');
    const distinct = this.eatKw('DISTINCT');
    let arg = null;
    if (this.eatPunct('*')) arg = { kind: 'star' };
    else arg = this.operand();
    this.expectPunct(')');
    return { kind: 'agg', fn, distinct, arg };
  }

  retItem() {
    const expr = (this.peek()?.t === 'kw' && AGG.has(this.peek().v) && this.isPunct('(', 1)) ? this.agg() : this.operand();
    let alias = null;
    if (this.eatKw('AS')) alias = this.name();
    return { expr, alias: alias || defaultAlias(expr) };
  }

  orderItem() {
    const expr = (this.peek()?.t === 'kw' && AGG.has(this.peek().v) && this.isPunct('(', 1)) ? this.agg()
      : (this.peek()?.t === 'ident' || this.peek()?.t === 'kw') && !this.isPunct('.', 1) && !this.isPunct('(', 1)
        ? { kind: 'alias', name: this.name() }
        : this.operand();
    const desc = this.eatKw('DESC');
    if (!desc) this.eatKw('ASC');
    return { expr, desc };
  }

  intOrParam(what) {
    if (this.peek().t === 'number' && Number.isInteger(this.peek().v) && this.peek().v >= 0) return { kind: 'lit', value: this.eat().v };
    if (this.peek().t === 'param') return { kind: 'param', name: this.eat().v };
    throw failAt(this.src, this.at(), `${what} must be a non-negative integer or a parameter`);
  }
}

function defaultAlias(expr) {
  if (!expr) return 'value';
  if (expr.kind === 'prop') return `${expr.variable}.${expr.prop}`;
  if (expr.kind === 'var') return expr.variable;
  if (expr.kind === 'agg') {
    if (expr.arg?.kind === 'star') return `${expr.fn.toLowerCase()}(*)`;
    if (expr.arg?.kind === 'prop') return `${expr.fn.toLowerCase()}(${expr.arg.variable}.${expr.arg.prop})`;
    if (expr.arg?.kind === 'var') return `${expr.fn.toLowerCase()}(${expr.arg.variable})`;
    return expr.fn.toLowerCase();
  }
  if (expr.kind === 'alias') return expr.name;
  return 'value';
}

export function parseQuery(src) {
  return new Parser(src).parse();
}

export function looksLikeCypher(text) {
  return /^\s*MATCH\b/i.test(String(text ?? ''));
}
