import { IntcodeComputer } from "../intcode-computer";

export function toAscii(input: string): number[] {
  return input.split("").map((c) => c.charCodeAt(0));
}

export function fromAscii(values: number[]): string {
  return values.map((v) => String.fromCharCode(v)).join("");
}

export function send(computer: IntcodeComputer, cmd: string) {
  toAscii(cmd + "\n").forEach((c) => computer.provideInput(c));
}

export function* combinations(arr: string[]) {
  const n = arr.length;

  for (let i = 0; i < 1 << n; i++) {
    const combo: string[] = [];

    for (let j = 0; j < n; j++) {
      if (i & (1 << j)) {
        combo.push(arr[j]);
      }
    }

    yield combo;
  }
}

export const scriptToFinalRoom = [
  "north",
  "west",
  "take mug",
  "west",
  "take easter egg",
  "east",
  "east",
  "south",
  "south",
  "take asterisk",
  "south",
  "west",
  "north",
  "take jam",
  "south",
  "east",
  "north",
  "east",
  "take klein bottle",
  "south",
  "west",
  "take tambourine",
  "west",
  "take cake",
  "east",
  "south",
  "east",
  "take polygon",
  "north",
];
