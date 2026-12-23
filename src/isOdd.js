import { isEven } from './isEven.js'

/** Returns whether an integer is odd. */
export function isOdd(n) {
  return !isEven(n)
}
