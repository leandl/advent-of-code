import { simulate } from "./utils";

export function part1Run(secrets: number[]) {
  let sum = 0;

  for (const s of secrets) {
    sum += simulate(s, 2000);
  }

  return sum;
}
