import * as readline from "readline";
import { IntcodeComputer } from "../intcode-computer";
import { fromAscii, scriptToFinalRoom, send, toAscii } from "./utils";

export async function game(program: number[]) {
  const computer = new IntcodeComputer(program);

  for (const command of scriptToFinalRoom) {
    send(computer, command);
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let buffer: number[] = [];

  function flushOutput() {
    if (buffer.length > 0) {
      process.stdout.write(fromAscii(buffer));
      buffer = [];
    }
  }

  while (true) {
    const result = computer.run();

    if (result.type === "output") {
      buffer.push(result.value);
    }

    if (result.type === "need_input") {
      flushOutput();

      const input = await new Promise<string>((resolve) =>
        rl.question("> ", resolve),
      );

      send(computer, input);
    }

    if (result.type === "halt") {
      flushOutput();
      break;
    }
  }

  rl.close();
}
