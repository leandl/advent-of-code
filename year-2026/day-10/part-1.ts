import { Region, getPathRobotToShelter, getRobotPositions } from "./utils";

export function part1Run(regions: Region[]): number {
  let totalProduct = 1;

  for (const region of regions) {
    const robotPositions = getRobotPositions(region);
    let totalInstructions = 0;

    for (const robotPosition of robotPositions) {
      const path = getPathRobotToShelter(region, robotPosition);
      totalInstructions += path.length;
    }

    totalProduct *= totalInstructions;
  }

  return totalProduct;
}
