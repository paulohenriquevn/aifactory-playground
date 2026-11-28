import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isNegative } from './isNegative.js'

test('returns true for negative integers', () => {
  assert.equal(isNegative(-1), true)
  assert.equal(isNegative(-5), true)
  assert.equal(isNegative(-100), true)
})

test('returns false for positive integers', () => {
  assert.equal(isNegative(1), false)
  assert.equal(isNegative(5), false)
  assert.equal(isNegative(100), false)
})

test('returns false for zero and negative zero', () => {
  assert.equal(isNegative(0), false)
  assert.equal(isNegative(-0), false)
})

test('throws a TypeError for values that are not integers', () => {
  for (const value of [1.5, NaN, Infinity, -Infinity, '4', null, undefined, true, {}, [], 4n]) {
    assert.throws(() => isNegative(value), TypeError)
  }
})
