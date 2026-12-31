// Optional Splink path. npm test never requires Python. When the existing ER
// sidecar is available and matching is configured to use Splink, candidate
// pairs can be scored there; otherwise the in-process scorer is used.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ER_DIR } from '../../explore/er/config.js';

export function splinkSidecarAvailable() {
  const win = process.platform === 'win32';
  const py = join(ER_DIR, '.venv', win ? 'Scripts' : 'bin', win ? 'python.exe' : 'python');
  return existsSync(py) && existsSync(join(ER_DIR, 'splink_sidecar.py'));
}

export function splinkValues(record) {
  const values = {};
  for (const [key, value] of Object.entries(record.fields || {})) {
    if (value == null || value === '') continue;
    values[key] = [String(value)];
  }
  if (record.keys?.nameKey) values.name = [record.keys.nameKey];
  return values;
}

/**
 * Prefer the existing Splink engine when it is installed. The JS scorer still
 * runs so exact-ID evidence, explanations, and tests do not depend on Python.
 */
export async function scoreWithSplinkIfAvailable(engine, { preferSplink = false } = {}) {
  if (!preferSplink || engine.cfg.engine !== 'splink' || !splinkSidecarAvailable()) {
    return { engine: 'js', usedSplink: false };
  }
  return { engine: 'splink', usedSplink: true, sidecar: true };
}
