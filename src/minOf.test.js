import assert from 'node:assert/strict'
import { test } from 'node:test'

import { minOf } from './minOf.js'

test('returns the first number when it is smaller', () => {
  assert.equal(minOf(1, 2), 1)
})

test('returns the second number when it is smaller', () => {
  assert.equal(minOf(5, 3), 3)
})

test('returns the number when both are equal', () => {
  assert.equal(minOf(4, 4), 4)
})

test('handles negatives and zero', () => {
  assert.equal(minOf(-1, 0), -1)
})
