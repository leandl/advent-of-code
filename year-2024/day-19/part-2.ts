import { countWays, OnsenInventory } from "./utils";

export function part2Run({
  availablePatterns: patterns,
  requestedDesigns: designs,
}: OnsenInventory) {
  let total = 0;

  for (const design of designs) {
    total += countWays(design, patterns);
  }

  return total;
}
