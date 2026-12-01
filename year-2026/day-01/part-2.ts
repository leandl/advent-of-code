export function part2Run(lines: number[]) {
  const counts = new Map<number, number>();
  for (const n of lines) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }

  const lessFrequentNumbers = Array.from(counts.entries())
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([number]) => number);

  return lessFrequentNumbers.reduce((total, number) => total * number, 1);
}
