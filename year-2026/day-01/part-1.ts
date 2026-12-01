export function part1Run(lines: number[]) {
  const counts = new Map<number, number>();
  for (const n of lines) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

  const mostFrequentNumbers = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([number]) => number);

  return mostFrequentNumbers.reduce((total, number) => total * number, 1);
}
