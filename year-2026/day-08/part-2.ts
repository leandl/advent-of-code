import { Input } from "./utils";

const OFFSET = 100_000_000_000_000;

export function getLetter(position: number, seed: string): string {
  const seedLength = seed.length;

  while (position > seedLength) {
    position -= seedLength;
    const step = Math.round(Math.sqrt(2 * position));
    position = (step * (step + 1)) / 2 - position + step;
  }

  return seed[position - 1];
}

export function part2Run(input: Input): string {
  const start = input.passwordStart + OFFSET;

  return Array.from({ length: input.passwordLength }, (_, index) =>
    getLetter(start + index, input.seed),
  ).join("");
}
