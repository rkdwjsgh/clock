import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatTime, randomPosition, parseInterval } from './logic.js';

test('formatTime pads hours and minutes', () => {
  assert.equal(formatTime(new Date(2026, 0, 1, 9, 5)), '09:05');
  assert.equal(formatTime(new Date(2026, 0, 1, 23, 59)), '23:59');
  assert.equal(formatTime(new Date(2026, 0, 1, 0, 0)), '00:00');
});

test('randomPosition stays inside the view', () => {
  assert.deepEqual(randomPosition(1000, 500, 200, 100, () => 0), { x: 0, y: 0 });
  const p = randomPosition(1000, 500, 200, 100, () => 0.999999);
  assert.ok(p.x <= 800 && p.y <= 400);
  assert.deepEqual(randomPosition(1000, 500, 200, 100, () => 0.5), { x: 400, y: 200 });
});

test('randomPosition pins to origin when box is bigger than view', () => {
  assert.deepEqual(randomPosition(100, 100, 200, 200, () => 0.7), { x: 0, y: 0 });
});

test('parseInterval clamps to integer 1..60', () => {
  assert.equal(parseInterval('5'), 5);
  assert.equal(parseInterval(''), 1);
  assert.equal(parseInterval('abc'), 1);
  assert.equal(parseInterval(0), 1);
  assert.equal(parseInterval(-3), 1);
  assert.equal(parseInterval(2.7), 2);
  assert.equal(parseInterval(61), 60);
  assert.equal(parseInterval(undefined), 1);
});
