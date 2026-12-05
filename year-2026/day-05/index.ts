import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";

// const line = await readInputContent("year-2026", "day-05", "data-test");
const line = await readInputContent("year-2026", "day-05");

const resultPart1 = part1Run(line);
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(line);
console.log("Result Part 2: ", resultPart2);
