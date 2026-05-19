export type OnsenInventory = {
  availablePatterns: string[];
  requestedDesigns: string[];
};

export function parseOnsenInventory(input: string): OnsenInventory {
  const [patternsPart, designsPart] = input.trim().split("\n\n");

  const patterns = patternsPart
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  const designs = designsPart
    .split("\n")
    .map((d) => d.trim())
    .filter(Boolean);

  return { availablePatterns: patterns, requestedDesigns: designs };
}

export function canBuild(design: string, patterns: string[]): boolean {
  const n = design.length;
  const dp: boolean[] = Array(n + 1).fill(false);
  dp[0] = true;

  for (let i = 0; i < n; i++) {
    if (!dp[i]) continue;

    for (const p of patterns) {
      if (design.startsWith(p, i)) {
        dp[i + p.length] = true;
      }
    }
  }

  return dp[n];
}

export function countWays(design: string, patterns: string[]): number {
  const n = design.length;
  const dp: number[] = Array(n + 1).fill(0);
  dp[0] = 1;

  for (let i = 0; i < n; i++) {
    if (dp[i] === 0) continue;

    for (const p of patterns) {
      if (design.startsWith(p, i)) {
        dp[i + p.length] += dp[i];
      }
    }
  }

  return dp[n];
}
