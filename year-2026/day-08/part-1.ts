import { Input } from "./utils";

function generateString(str: string, n: number): string {
  const subString = str
    .slice(n - 1, n - 1 + n)
    .split("")
    .reverse()
    .join("");

  return str + subString;
}

export function part1Run(input: Input): string {
  const minSizePassword = input.passwordStart + input.passwordLength - 1;

  let str = input.seed;

  for (let i = 1; str.length < minSizePassword; i++) {
    str = generateString(str, i);
  }

  return str.slice(input.passwordStart - 1, minSizePassword);
}
