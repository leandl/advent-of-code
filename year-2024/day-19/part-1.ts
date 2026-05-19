import { OnsenInventory, canBuild } from "./utils";

export function part1Run({
  availablePatterns: patterns,
  requestedDesigns: designs,
}: OnsenInventory) {
  let count = 0;
  for (const d of designs) {
    if (canBuild(d, patterns)) {
      count++;
    }
  }

  return count;
}
