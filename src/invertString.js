/** Returns the string with its characters in reverse order. */
export function invertString(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Expected a string')
  }

  return [...text].reverse().join('')
}
