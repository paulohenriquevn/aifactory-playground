/** Returns whether a number is greater than zero. */
export function isPositive(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) {
    throw new TypeError('Expected a number')
  }

  return n > 0
}
