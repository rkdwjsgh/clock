import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatTime, randomPosition, parseInterval, fitFontSize } from './logic.js';

test('formatTime uses 12-hour clock with two-digit hour', () => {
  assert.equal(formatTime(new Date(2026, 0, 1, 9, 5)), '09:05');
  assert.equal(formatTime(new Date(2026, 0, 1, 1, 4)), '01:04');
  assert.equal(formatTime(new Date(2026, 0, 1, 23, 59)), '11:59');
  assert.equal(formatTime(new Date(2026, 0, 1, 0, 53)), '12:53');
  assert.equal(formatTime(new Date(2026, 0, 1, 12, 30)), '12:30');
  assert.equal(formatTime(new Date(2026, 0, 1, 13, 0)), '01:00');
});

test('fitFontSize scales text to fill 92% of the limiting side', () => {
  // text measured at 100px is 200x100; width allows 4.6x, height allows 4.6x
  assert.equal(fitFontSize(1000, 500, 200, 100, 100), 460);
  // portrait: width limits (390*0.92/200*100 = 179.4)
  assert.equal(fitFontSize(390, 844, 200, 100, 100), 179.4);
  // custom fill ratio
  assert.equal(fitFontSize(1000, 1000, 100, 100, 10, 0.5), 50);
  // zero-sized measurement does not blow up
  assert.equal(fitFontSize(1000, 500, 0, 0, 100), 100);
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
