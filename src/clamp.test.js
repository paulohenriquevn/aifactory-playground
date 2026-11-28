import assert from 'node:assert/strict'
import { test } from 'node:test'

import { clamp } from './clamp.js'

test('returns the number when it is within the range', () => {
  assert.equal(clamp(5, 0, 10), 5)
  assert.equal(clamp(0, 0, 10), 0)
  assert.equal(clamp(10, 0, 10), 10)
})

test('clamps numbers outside the range to the nearest bound', () => {
  assert.equal(clamp(-5, 0, 10), 0)
  assert.equal(clamp(15, 0, 10), 10)
})

test('throws a TypeError for values that are not numbers', () => {
  for (const value of ['5', null, undefined, true, {}, [], 5n, NaN]) {
    assert.throws(() => clamp(value, 0, 10), TypeError)
    assert.throws(() => clamp(5, value, 10), TypeError)
    assert.throws(() => clamp(5, 0, value), TypeError)
  }
})

test('throws a RangeError when min is greater than max', () => {
  assert.throws(() => clamp(5, 10, 0), RangeError)
})

test('accepts min equal to max', () => {
  assert.equal(clamp(5, 3, 3), 3)
})

test('accepts infinite bounds', () => {
  assert.equal(clamp(5, -Infinity, Infinity), 5)
})

test('checks types before the range', () => {
  assert.throws(() => clamp('a', 5, 1), TypeError)
})
