import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isZero } from './isZero.js'

test('returns true for zero', () => {
  assert.equal(isZero(0), true)
  assert.equal(isZero(-0), true)
})

test('returns false for positive integers', () => {
  assert.equal(isZero(1), false)
  assert.equal(isZero(2), false)
  assert.equal(isZero(100), false)
})

test('returns false for negative integers', () => {
  assert.equal(isZero(-1), false)
  assert.equal(isZero(-100), false)
})

test('throws a TypeError for values that are not integers', () => {
  for (const value of [0.5, NaN, Infinity, -Infinity, '0', null, undefined, false, {}, [], 0n]) {
    assert.throws(() => isZero(value), TypeError)
  }
})
