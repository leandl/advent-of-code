import { ProgramState, runProgram } from "./utils";

export function part1Run({ program, registers }: ProgramState) {
  return runProgram(registers, program).toString();
}
