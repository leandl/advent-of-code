import { Command, parseProgram } from "./utils";

function getReachableNumbers(
  commands: Command[],
  maxPresses: number,
): Set<number> {
  const seen = new Set<number>([0]);
  let frontier = new Set<number>([0]);

  for (let depth = 0; depth < maxPresses; depth++) {
    const next = new Set<number>();

    for (const value of frontier) {
      for (const command of commands) {
        const result = command.execute(value);

        if (!seen.has(result)) {
          seen.add(result);
          next.add(result);
        }
      }
    }

    frontier = next;
  }

  return seen;
}

export function part1Run(line: string): number {
  const commands = parseProgram(line);
  const reachableNumbers = getReachableNumbers(commands, 3);

  return [...reachableNumbers].reduce((sum, value) => sum + value, 0);
}
