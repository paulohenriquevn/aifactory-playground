import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isPositive } from './isPositive.js'

test('returns true for positive numbers', () => {
  assert.equal(isPositive(1), true)
  assert.equal(isPositive(0.5), true)
  assert.equal(isPositive(Infinity), true)
})

test('returns false for negative numbers', () => {
  assert.equal(isPositive(-1), false)
  assert.equal(isPositive(-0.5), false)
  assert.equal(isPositive(-Infinity), false)
})

test('returns false for zero', () => {
  assert.equal(isPositive(0), false)
  assert.equal(isPositive(-0), false)
})

test('throws a TypeError for values that are not numbers', () => {
  for (const value of [NaN, '4', null, undefined, true, {}, [], 4n]) {
    assert.throws(() => isPositive(value), TypeError)
  }
})
