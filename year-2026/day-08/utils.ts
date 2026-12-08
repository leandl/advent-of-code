export type Input = {
  seed: string;
  passwordStart: number;
  passwordLength: number;
};

export function parseInput(input: string): Input {
  const lines = input.trim().split("\n");

  const seed = lines[0].match(/^Seed: (.+)$/)?.[1];
  const passwordStart = lines[1].match(/^Password start: (\d+)$/)?.[1];
  const passwordLength = lines[2].match(/^Password length: (\d+)$/)?.[1];

  if (!seed || !passwordStart || !passwordLength) {
    throw new Error("Invalid input");
  }

  return {
    seed,
    passwordStart: Number(passwordStart),
    passwordLength: Number(passwordLength),
  };
}
