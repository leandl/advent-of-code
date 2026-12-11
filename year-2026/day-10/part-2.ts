import { getMinimumBroadcastInstructions, Region } from "./utils";

export function part2Run(regions: Region[]) {
  let totalProduct = 1;

  for (const region of regions) {
    totalProduct *= getMinimumBroadcastInstructions(region);
  }

  return totalProduct;
}
