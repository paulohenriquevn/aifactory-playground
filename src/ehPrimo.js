/** Returns whether an integer is prime. */
export function ehPrimo(n) {
  if (!Number.isInteger(n)) {
    throw new TypeError('Expected an integer')
  }

  if (n < 2) {
    return false
  }

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false
    }
  }

  return true
}
