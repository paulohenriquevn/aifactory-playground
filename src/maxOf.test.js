import assert from 'node:assert/strict'
import { test } from 'node:test'

import { maxOf } from './maxOf.js'

test('returns the first number when it is larger', () => {
  assert.equal(maxOf(5, 2), 5)
})

test('returns the second number when it is larger', () => {
  assert.equal(maxOf(2, 5), 5)
})

test('returns the number when both are equal', () => {
  assert.equal(maxOf(3, 3), 3)
})
