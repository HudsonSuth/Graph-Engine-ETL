// Java prints -XshowSettings to stderr even when the process exits 0.
// JAVA_VERSION_IMPL=wrong reads stdout only, which misses a working JDK.
import { spawnSync } from 'node:child_process';

export const brokenJavaVersion = () => process.env.JAVA_VERSION_IMPL === 'wrong';

export function javaSpecMajor(stdout, stderr) {
  const text = brokenJavaVersion() ? String(stdout || '') : `${stdout || ''}\n${stderr || ''}`;
  const m = text.match(/java\.specification\.version\s*=\s*(\d+)/);
  return m ? Number(m[1]) : 0;
}

export function readJavaMajor(bin = 'java') {
  const r = spawnSync(bin, ['-XshowSettings:properties', '-version'], { encoding: 'utf8' });
  if (r.error) return 0;
  return javaSpecMajor(r.stdout, r.stderr);
}
