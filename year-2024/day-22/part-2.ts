import { getPrices } from "./utils";

export function part2Run(buyers: number[]) {
  const globalMap = new Map<string, number>();

  for (const start of buyers) {
    const prices = getPrices(start);

    const seen = new Set<string>();

    for (let i = 0; i < prices.length - 4; i++) {
      const a = prices[i];
      const b = prices[i + 1];
      const c = prices[i + 2];
      const d = prices[i + 3];
      const e = prices[i + 4];

      const key = b - a + "," + (c - b) + "," + (d - c) + "," + (e - d);

      if (seen.has(key)) continue;
      seen.add(key);

      globalMap.set(key, (globalMap.get(key) ?? 0) + e);
    }
  }

  let best = 0;
  for (const v of globalMap.values()) {
    if (v > best) best = v;
  }

  return best;
}
