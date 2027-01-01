import { failAt } from './error.js';

const KEYWORDS = new Set([
  'MATCH', 'WHERE', 'RETURN', 'DISTINCT', 'ORDER', 'BY', 'ASC', 'DESC', 'SKIP', 'LIMIT',
  'AND', 'OR', 'XOR', 'NOT', 'IN', 'STARTS', 'ENDS', 'WITH', 'CONTAINS', 'IS', 'NULL',
  'TRUE', 'FALSE', 'AS', 'CREATE', 'MERGE', 'SET', 'DELETE', 'DETACH', 'REMOVE', 'CALL',
  'DROP', 'OPTIONAL', 'UNION', 'UNWIND', 'CASE', 'FOREACH', 'LOAD', 'CSV', 'USING',
  'COUNT', 'SUM', 'AVG', 'MIN', 'MAX',
]);

export const WRITE_WORDS = new Set(['CREATE', 'MERGE', 'SET', 'DELETE', 'DETACH', 'REMOVE', 'CALL', 'DROP', 'FOREACH', 'LOAD']);

function isIdentStart(c) { return /[A-Za-z_]/.test(c); }
function isIdent(c) { return /[A-Za-z0-9_]/.test(c); }

export function tokenize(src) {
  const s = String(src ?? '');
  const tokens = [];
  let i = 0;
  const push = (t, v, start) => tokens.push({ t, v, start, end: i });

  while (i < s.length) {
    const c = s[i];
    if (c === ' ' || c === '\t' || c === '\n' || c === '\r') { i++; continue; }
    if (c === '/' && s[i + 1] === '/') { i += 2; while (i < s.length && s[i] !== '\n') i++; continue; }
    if (c === '/' && s[i + 1] === '*') {
      const start = i;
      i += 2;
      while (i < s.length && !(s[i] === '*' && s[i + 1] === '/')) i++;
      if (i >= s.length) throw failAt(s, start, 'Unclosed comment');
      i += 2;
      continue;
    }
    const start = i;
    if (c === "'" || c === '"') {
      const q = c;
      i++;
      let out = '';
      while (i < s.length) {
        if (s[i] === '\\') { out += s[i + 1] ?? ''; i += 2; continue; }
        if (s[i] === q && s[i + 1] === q) { out += q; i += 2; continue; }
        if (s[i] === q) { i++; break; }
        out += s[i++];
      }
      if (s[i - 1] !== q) throw failAt(s, start, 'Unclosed string');
      push('string', out, start);
      continue;
    }
    if (c === '`') {
      i++;
      let out = '';
      while (i < s.length) {
        if (s[i] === '`' && s[i + 1] === '`') { out += '`'; i += 2; continue; }
        if (s[i] === '`') { i++; break; }
        out += s[i++];
      }
      if (s[i - 1] !== '`') throw failAt(s, start, 'Unclosed quoted name');
      push('ident', out, start);
      continue;
    }
    if (c === '$') {
      i++;
      if (!isIdentStart(s[i] || '')) throw failAt(s, start, 'Parameter needs a name after $');
      let name = '';
      while (i < s.length && isIdent(s[i])) name += s[i++];
      push('param', name, start);
      continue;
    }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(s[i + 1] || ''))) {
      let raw = '';
      while (i < s.length && /[0-9]/.test(s[i])) raw += s[i++];
      if (s[i] === '.' && /[0-9]/.test(s[i + 1] || '')) { raw += s[i++]; while (i < s.length && /[0-9]/.test(s[i])) raw += s[i++]; }
      push('number', Number(raw), start);
      continue;
    }
    if (isIdentStart(c)) {
      let raw = '';
      while (i < s.length && isIdent(s[i])) raw += s[i++];
      const up = raw.toUpperCase();
      if (KEYWORDS.has(up)) push('kw', up, start);
      else push('ident', raw, start);
      continue;
    }
    const two = s.slice(i, i + 2);
    if (two === '..' || two === '<>' || two === '!=' || two === '<=' || two === '>=' || two === '->' || two === '<-') {
      i += 2;
      push('punct', two, start);
      continue;
    }
    if ('()[]{}.,:|*<>=+-'.includes(c)) {
      i++;
      push('punct', c, start);
      continue;
    }
    if (c === ';') { i++; push('punct', ';', start); continue; }
    throw failAt(s, start, `Unexpected character "${c}"`);
  }
  tokens.push({ t: 'eof', v: '', start: s.length, end: s.length });
  return tokens;
}
