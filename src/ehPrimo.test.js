import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ehPrimo } from './ehPrimo.js'

test('returns true for known primes', () => {
  for (const n of [2, 3, 5, 7, 11, 97]) {
    assert.equal(ehPrimo(n), true)
  }
})

test('returns false for non-primes', () => {
  for (const n of [0, 1, 4, 9, 15]) {
    assert.equal(ehPrimo(n), false)
  }
})

test('returns false for negative integers', () => {
  for (const n of [-1, -2, -3, -7]) {
    assert.equal(ehPrimo(n), false)
  }
})

test('throws a TypeError for values that are not integers', () => {
  for (const value of [1.5, NaN, Infinity, -Infinity, '7', null, undefined, true, {}, [], 7n]) {
    assert.throws(() => ehPrimo(value), TypeError)
  }
})
