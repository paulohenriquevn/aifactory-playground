import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isInteger } from './isInteger.js'

test('returns true for positive integers', () => {
  assert.equal(isInteger(1), true)
  assert.equal(isInteger(42), true)
  assert.equal(isInteger(1000), true)
})

test('returns true for zero and negative zero', () => {
  assert.equal(isInteger(0), true)
  assert.equal(isInteger(-0), true)
})

test('returns true for negative integers', () => {
  assert.equal(isInteger(-1), true)
  assert.equal(isInteger(-7), true)
})

test('returns true for large safe integers and integral floats', () => {
  assert.equal(isInteger(Number.MAX_SAFE_INTEGER), true)
  assert.equal(isInteger(5.0), true)
})

test('returns false for decimals', () => {
  assert.equal(isInteger(1.5), false)
  assert.equal(isInteger(-0.1), false)
})

test('returns false for NaN and infinities', () => {
  for (const value of [NaN, Infinity, -Infinity]) {
    assert.equal(isInteger(value), false)
  }
})

test('returns false, without throwing, for values that are not numbers', () => {
  for (const value of ['4', null, undefined, true, {}, [], 4n]) {
    assert.equal(isInteger(value), false)
  }
})
