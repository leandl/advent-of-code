import { Command, resolveLocation } from "./utils";

export function part2Run(commands: Command[]) {
  return resolveLocation("X", commands);
}
