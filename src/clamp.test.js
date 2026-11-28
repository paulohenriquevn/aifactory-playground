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
