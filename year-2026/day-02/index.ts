import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";
import { generateLongProgram } from "./utils";

// const line = await readInputContent("year-2026", "day-02", "data-test-part1");
const line = await readInputContent("year-2026", "day-02");

const resultPart1 = part1Run(line);
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(generateLongProgram(line));
console.log("Result Part 2: ", resultPart2);
