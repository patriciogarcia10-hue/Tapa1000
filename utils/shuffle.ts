/**
 * Fisher–Yates shuffle (non‑mutating).
 * @param a The array to shuffle.
 * @returns A new array with the elements of `a` shuffled.
 */
export function shuffle<T,>(a: T[]): T[] {
  const b: T[] = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}
