import { readInputLines } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";
import { parseOperations } from "./utils";

// const lines = await readInputLines("year-2026", "day-11", "data-test");
const lines = await readInputLines("year-2026", "day-11");

const resultPart1 = part1Run(parseOperations(lines));
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(parseOperations(lines));
console.log("Result Part 2: ", resultPart2);
