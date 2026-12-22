/** Limits a number to the range from min to max, inclusive. */
export function clamp(n, min, max) {
  for (const value of [n, min, max]) {
    if (typeof value !== 'number' || Number.isNaN(value)) {
      throw new TypeError('Expected n, min and max to be numbers')
    }
  }

  if (min > max) {
    throw new RangeError('Expected min to be less than or equal to max')
  }

  return Math.min(Math.max(n, min), max)
}
