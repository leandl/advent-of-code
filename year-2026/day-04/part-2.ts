import { minimumSequenceLength } from "./utils";

export function part2Run(lines: string[]) {
  return minimumSequenceLength(lines.join(""));
}
