/** Restricts a number to the inclusive range [min, max]. */
export function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max)
}
