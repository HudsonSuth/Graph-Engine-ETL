// Incremental ingest buffer. Same linger rule as Kafka ER Splink batching (#22):
// hold a bulk page until matchMaxRecords or matchLingerMs, and match a lone
// interactive record immediately.
import { MATCH_LINGER_MS, MATCH_MAX_RECORDS, shouldMatchNow } from './config.js';

export class MatchBatcher {
  constructor(engine, { maxRecords = MATCH_MAX_RECORDS, lingerMs = MATCH_LINGER_MS, now = () => Date.now() } = {}) {
    this.engine = engine;
    this.maxRecords = maxRecords;
    this.lingerMs = lingerMs;
    this.now = now;
    this.inbox = new Map();
    this.timer = null;
    this.lastFlush = 0;
    this.flushes = 0;
    this.matchCalls = 0;
  }

  push(record) {
    if (!record?.id) return { kept: false };
    this.inbox.set(String(record.id), record);
    if (shouldMatchNow({ buffered: this.inbox.size, maxRecords: this.maxRecords })) return this.flush();
    this.#arm();
    return { kept: true, buffered: this.inbox.size };
  }

  pushAll(records = []) {
    for (const record of records) {
      if (record?.id) this.inbox.set(String(record.id), record);
    }
    if (shouldMatchNow({ buffered: this.inbox.size, maxRecords: this.maxRecords }) || this.inbox.size >= this.maxRecords) {
      return this.flush();
    }
    this.#arm();
    return { kept: true, buffered: this.inbox.size };
  }

  #arm() {
    if (this.timer) return;
    this.timer = setTimeout(() => { this.timer = null; this.flush(); }, this.lingerMs);
    this.timer.unref?.();
  }

  flush() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (!this.inbox.size) return { flushed: 0, snapshot: this.engine.snapshot() };
    const batch = [...this.inbox.values()];
    this.inbox.clear();
    this.flushes++;
    this.matchCalls++;
    this.lastFlush = this.now();
    const snapshot = this.engine.ingest(batch);
    return { flushed: batch.length, snapshot };
  }
}
