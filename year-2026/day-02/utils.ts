import { pipe } from "../../utils/function";

export enum Color {
  RED = "r",
  ORANGE = "o",
  YELLOW = "y",
  GREEN = "g",
  BLUE = "b",
  VIOLET = "v",
}

const colors: readonly Color[] = [
  Color.RED,
  Color.ORANGE,
  Color.YELLOW,
  Color.GREEN,
  Color.BLUE,
  Color.VIOLET,
];

export function* loopColors(): Generator<Color, never, unknown> {
  for (let index = 0; true; index = (index + 1) % colors.length) {
    yield colors[index]!;
  }
}

function countProgram(program: string): Map<Color, number> {
  const counts = new Map<Color, number>();

  for (const color of program) {
    const currentCount = counts.get(color as Color) ?? 0;

    counts.set(color as Color, currentCount + 1);
  }

  return counts;
}

const colorPriority: readonly Color[] = [
  Color.RED,
  Color.VIOLET,
  Color.BLUE,
  Color.GREEN,
  Color.YELLOW,
  Color.ORANGE,
];

function buildProgramWithPriority(counts: Map<Color, number>): string {
  return colorPriority
    .map((color) => color.repeat(counts.get(color) ?? 0))
    .join("");
}

export const generateLongProgram = pipe(countProgram, buildProgramWithPriority);
