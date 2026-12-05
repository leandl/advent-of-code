import { Command, parseProgram } from "./utils";

const MAX_VALUE = 9999;

function getReachableNumbers(commands: Command[]): Set<number> {
  const seen = new Set<number>([0]);
  let frontier = new Set<number>([0]);

  while (frontier.size > 0) {
    const next = new Set<number>();

    for (const value of frontier) {
      for (const command of commands) {
        const result = command.execute(value);

        // Se ultrapassar quatro dígitos, o botão não faz nada.
        const nextValue = result > MAX_VALUE ? value : result;

        if (!seen.has(nextValue)) {
          seen.add(nextValue);
          next.add(nextValue);
        }
      }
    }

    frontier = next;
  }

  return seen;
}

export function part2Run(line: string): number {
  const commands = parseProgram(line);
  const numbers = getReachableNumbers(commands);

  return [...numbers].reduce((sum, value) => sum + value, 0);
}
