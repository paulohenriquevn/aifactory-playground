import assert from 'node:assert/strict'
import { test } from 'node:test'

import { clamp } from './clamp.js'

test('returns values within the bounds unchanged', () => {
  assert.equal(clamp(5, 0, 10), 5)
  assert.equal(clamp(0, 0, 10), 0)
  assert.equal(clamp(10, 0, 10), 10)
  assert.equal(clamp(2.5, 0, 10), 2.5)
})

test('clamps values below and above the bounds', () => {
  assert.equal(clamp(-3, 0, 10), 0)
  assert.equal(clamp(42, 0, 10), 10)
  assert.equal(clamp(-Infinity, 0, 10), 0)
  assert.equal(clamp(Infinity, 0, 10), 10)
})

test('works when min equals max', () => {
  assert.equal(clamp(7, 3, 3), 3)
})

test('throws a RangeError for reversed bounds', () => {
  assert.throws(() => clamp(5, 10, 0), RangeError)
})

test('throws a TypeError for nonnumeric arguments', () => {
  for (const value of ['5', NaN, null, undefined, true, {}, [], 5n]) {
    assert.throws(() => clamp(value, 0, 10), TypeError)
    assert.throws(() => clamp(5, value, 10), TypeError)
    assert.throws(() => clamp(5, 0, value), TypeError)
  }
})
