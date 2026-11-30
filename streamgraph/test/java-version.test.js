import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { javaSpecMajor, readJavaMajor } from '../explore/flink/java-version.js';

const STDERR = 'Property settings:\n    java.specification.version = 21\n';

test('Java spec version on stderr counts', () => {
  assert.equal(javaSpecMajor('', STDERR), 21);
  assert.equal(javaSpecMajor('noise', STDERR), 21);
  assert.equal(javaSpecMajor('', ''), 0);
});

test('a live java reports a major version', () => {
  const which = spawnSync('java', ['-version'], { encoding: 'utf8' });
  if (which.error || which.status !== 0) {
    console.log('# skip live java: not on PATH');
    return;
  }
  const major = readJavaMajor('java');
  assert.ok(major >= 17, `expected Java 17+ from stderr, got ${major}`);
});
