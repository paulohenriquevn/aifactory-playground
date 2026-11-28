import assert from 'node:assert/strict'
import { test } from 'node:test'

import { invertString } from './invertString.js'

test('reverses a normal string', () => {
  assert.equal(invertString('hello'), 'olleh')
})

test('returns an empty string for an empty string', () => {
  assert.equal(invertString(''), '')
})

test('returns a single character unchanged', () => {
  assert.equal(invertString('a'), 'a')
})

test('returns a palindrome unchanged', () => {
  assert.equal(invertString('abba'), 'abba')
})

test('does not split characters outside the BMP', () => {
  assert.equal(invertString('a😀b'), 'b😀a')
})

test('throws a TypeError for values that are not strings', () => {
  for (const value of [null, undefined, 42, {}, []]) {
    assert.throws(() => invertString(value), TypeError)
  }
})
