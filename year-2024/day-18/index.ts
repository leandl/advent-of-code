import { readInputLines } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";
import { parseFallingBytes } from "./utils";

const lines = await readInputLines("year-2024", "day-18", "data");

const resultPart1 = part1Run(parseFallingBytes(lines));
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(parseFallingBytes(lines));
console.log("Result Part 2: ", resultPart2);
