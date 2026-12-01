// Loader bridge (plan §10): files read by src/documents (type-checked, size-limited, nothing run or fetched)
// become LangChain Documents, split into chunks with @langchain/textsplitters. Each chunk carries its source path
// and a stable key so answers can cite it and the vector store can be filtered by label (ABAC).
import { readFile } from 'node:fs/promises';
import { Document } from '@langchain/core/documents';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { listDocuments, readDocument, fullText } from '../documents/index.js';
import { sha256 } from '../documents/index.js';

/** Read every supported file under `folder` (text types on) and return { docs, skipped, failed }. */
export async function loadFolder(folder, { label = 'Document', limits, prefix = '', include = null, chunkSize = 800, chunkOverlap = 100 } = {}) {
  const { files, skipped } = await listDocuments(folder, limits, { text: true });
  const splitter = new RecursiveCharacterTextSplitter({ chunkSize, chunkOverlap });
  const docs = [], failed = [];
  for (const f of files) {
    if (include && !include.test(f.rel)) continue;
    let parsed, buf;
    try { buf = await readFile(f.path); parsed = await readDocument(buf, f.name, limits, { text: true }); } catch (e) { failed.push({ file: f.rel, error: e.message }); continue; }
    const text = fullText(parsed) || (parsed.tables || []).map(t => (t.rows || []).slice(0, 50).map(r => Object.values(r).join(' | ')).join('\n')).join('\n\n');
    if (!text.trim()) { skipped.push(f.name); continue; }
    const source = prefix ? `${prefix}/${f.rel}` : f.rel;
    const chunks = await splitter.splitText(text);
    chunks.forEach((c, i) => docs.push(new Document({
      pageContent: c,
      metadata: { label, key: `${source}#${i + 1}`, source, chunk: i + 1, chunks: chunks.length, sha256: sha256(buf), title: parsed.meta?.title || f.name },
    })));
  }
  return { docs, skipped, failed };
}
