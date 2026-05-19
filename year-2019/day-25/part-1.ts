import * as readline from "readline";
import { IntcodeComputer } from "../intcode-computer";
import { send, combinations, scriptToFinalRoom } from "./utils";

const allitemsInFinalRoom = [
  "mug",
  "asterisk",
  "jam",
  "klein bottle",
  "tambourine",
  "polygon",
  "cake",
];

export async function part1Run(program: number[]) {
  const computer = new IntcodeComputer(program);

  for (const command of scriptToFinalRoom) {
    send(computer, command);
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  for (const combo of combinations(allitemsInFinalRoom)) {
    for (const item of allitemsInFinalRoom) {
      send(computer, `drop ${item}`);
    }

    for (const item of combo) {
      send(computer, `take ${item}`);
    }

    send(computer, "east");

    // roda até resposta
    while (true) {
      const res = computer.run();

      if (res.type === "output") {
        const char = String.fromCharCode(res.value);
        process.stdout.write(char);
      }

      if (res.type === "need_input" || res.type === "halt") {
        break;
      }
    }
  }
  rl.close();
}
