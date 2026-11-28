/** Returns whether an integer is zero. */
export function isZero(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError('Expected an integer')
  }

  return n === 0
}
