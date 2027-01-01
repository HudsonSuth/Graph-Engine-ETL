export class QueryError extends Error {
  constructor(message, { code = 'syntax', status = 400, offset = 0, line = 1, column = 1, cypher = null } = {}) {
    super(message);
    this.name = 'QueryError';
    this.code = code;
    this.status = status;
    this.offset = offset;
    this.line = line;
    this.column = column;
    this.cypher = cypher;
  }
}

export function positionOf(src, offset) {
  const text = String(src ?? '');
  const at = Math.max(0, Math.min(offset, text.length));
  let line = 1, column = 1;
  for (let i = 0; i < at; i++) {
    if (text[i] === '\n') { line++; column = 1; }
    else column++;
  }
  return { offset: at, line, column };
}

export function failAt(src, offset, message, extra = {}) {
  const pos = positionOf(src, offset);
  const where = `line ${pos.line}, column ${pos.column}`;
  return new QueryError(`${message} (${where})`, { ...pos, cypher: src, ...extra });
}
