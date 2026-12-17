// Local key index for the Kafka sync-out sink. A compacted topic can tombstone a key, but it cannot
// list the keys it already holds. This file is that list: last published run per key, per topic.
// A snapshot sweep tombstones every indexed key whose run is older than the snapshot, which is how
// deletes made while the app was down, and rows dropped by a wipe, leave the topic.
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname } from 'node:path';

export const KAFKA_INDEX_VERSION = 1;

export class KafkaKeyIndex {
  constructor(file = null) {
    this.file = file || null;
    this.data = { version: KAFKA_INDEX_VERSION, topics: {} };
    this.loaded = false;
    this.chain = Promise.resolve();
  }
  #locked(fn) {
    const run = this.chain.then(fn, fn);
    this.chain = run.then(() => {}, () => {});
    return run;
  }
  async load() {
    if (this.loaded) return;
    this.loaded = true;
    if (!this.file || !existsSync(this.file)) return;
    try {
      const parsed = JSON.parse(await readFile(this.file, 'utf8'));
      if (parsed && parsed.topics && typeof parsed.topics === 'object') this.data = { version: KAFKA_INDEX_VERSION, topics: parsed.topics };
    } catch { this.data = { version: KAFKA_INDEX_VERSION, topics: {} }; }
  }
  #topic(topic) {
    return this.data.topics[topic] ??= { keys: {} };
  }
  /** Record a successful batch. Upserts stamp `run`; deletes drop the key. Empty batches do not rewrite the file. */
  note(topic, { run, upserts = [], deletes = [], sinkId = null } = {}) {
    return this.#locked(async () => {
      await this.load();
      if (!topic || (!upserts.length && !deletes.length)) return;
      const bucket = this.#topic(topic);
      if (sinkId) bucket.sink = sinkId;
      for (const d of deletes) if (d?.key) delete bucket.keys[d.key];
      for (const u of upserts) if (u?.key) bucket.keys[u.key] = { run, kind: u.kind === 'edge' ? 'edge' : 'node' };
      await this.#save();
    });
  }
  /** Keys last published under an older run. Those are the ones a snapshot must tombstone. */
  vanished(topic, run) {
    return this.#locked(async () => {
      await this.load();
      const bucket = topic ? this.data.topics[topic] : null;
      if (!bucket) return [];
      const cutoff = Number(run);
      return Object.entries(bucket.keys)
        .filter(([, v]) => Number(v?.run) < cutoff)
        .map(([key, v]) => ({ key, kind: v.kind === 'edge' ? 'edge' : 'node', run: v.run }));
    });
  }
  forget(topic, keys) {
    return this.#locked(async () => {
      await this.load();
      const bucket = topic ? this.data.topics[topic] : null;
      if (!bucket) return;
      for (const key of keys || []) delete bucket.keys[key];
      await this.#save();
    });
  }
  async #save() {
    if (!this.file) return;
    await mkdir(dirname(this.file), { recursive: true });
    const body = JSON.stringify(this.data, null, 2);
    const tmp = `${this.file}.${process.pid}.${Date.now().toString(36)}.tmp`;
    await writeFile(tmp, body);
    try { await rename(tmp, this.file); }
    catch { await writeFile(this.file, body); await rm(tmp, { force: true }); }
  }
}
