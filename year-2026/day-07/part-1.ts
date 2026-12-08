import { Command, resolveLocation } from "./utils";

export function part1Run(commands: Command[]) {
  return resolveLocation("SHOVEL", commands);
}
