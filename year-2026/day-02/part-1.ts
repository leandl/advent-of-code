import { loopColors } from "./utils";

export function part1Run(program: string): number {
  const colorIterator = loopColors();

  let currentColor = colorIterator.next().value;
  let totalDistance = 0;

  for (const instruction of program) {
    let distance = 0;

    do {
      currentColor = colorIterator.next().value;
      distance++;
    } while (currentColor !== instruction);

    totalDistance += distance;
  }

  return totalDistance;
}
