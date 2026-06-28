import test from 'node:test';
import assert from 'node:assert/strict';
import { searchStatuses, compareStatuses, formatStatuses } from '../src/index.js';

test('searches by exact and prefix code', () => {
  assert.equal(searchStatuses('404')[0].phrase, 'Not Found');
  assert.ok(searchStatuses('40').length >= 4);
});

test('searches by word', () => {
  assert.ok(searchStatuses('validation').some(s => s.code === 422));
  assert.ok(searchStatuses('redirect').some(s => s.code === 301));
});

test('compares codes', () => {
  assert.deepEqual(compareStatuses(['400', '422']).map(s => s.code), [400, 422]);
});

test('formats text json markdown', () => {
  const statuses = searchStatuses('404');
  assert.match(formatStatuses(statuses, 'text'), /Not Found/);
  assert.match(formatStatuses(statuses, 'markdown'), /\| Code \|/);
  assert.doesNotThrow(() => JSON.parse(formatStatuses(statuses, 'json')));
});
