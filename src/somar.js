/** Returns the sum of all numbers in a list. */
export function somar(lista) {
  return lista.reduce((total, n) => total + n, 0)
}
