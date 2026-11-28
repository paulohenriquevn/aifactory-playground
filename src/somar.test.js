import assert from 'node:assert/strict'
import { test } from 'node:test'

import { somar } from './somar.js'

test('sums a list of positive numbers', () => {
  assert.equal(somar([1, 2, 3, 4]), 10)
})

test('returns the number itself for a single-element list', () => {
  assert.equal(somar([5]), 5)
})

test('returns 0 for an empty list', () => {
  assert.equal(somar([]), 0)
})

test('handles negative numbers', () => {
  assert.equal(somar([-1, -2, -3]), -6)
  assert.equal(somar([5, -3]), 2)
})
