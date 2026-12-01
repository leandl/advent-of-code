import { parseNumbers } from "../../utils/parsers";
import { readInputLines } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";

// const lines = await readInputLines("year-2026", "day-01", "data-test-part1");
const lines = await readInputLines("year-2026", "day-01");

const resultPart1 = part1Run(parseNumbers(lines));
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(parseNumbers(lines));
console.log("Result Part 2: ", resultPart2);
