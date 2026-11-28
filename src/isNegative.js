/** Returns whether an integer is negative. */
export function isNegative(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError('Expected an integer')
  }

  return n < 0
}
