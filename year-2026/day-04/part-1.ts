import { minimumSequenceLength } from "./utils";

export function part1Run(lines: string[]) {
  return lines.map(minimumSequenceLength).reduce((acc, cur) => acc + cur, 0);
}
