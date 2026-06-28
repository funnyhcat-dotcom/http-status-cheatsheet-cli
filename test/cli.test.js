import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('CLI explains 404', () => {
  const r = spawnSync(process.execPath, ['bin/http-status-cheatsheet.js', '404'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Not Found/);
});

test('CLI emits valid JSON', () => {
  const r = spawnSync(process.execPath, ['bin/http-status-cheatsheet.js', 'redirect', '--format', 'json'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.ok(JSON.parse(r.stdout).count >= 3);
});
