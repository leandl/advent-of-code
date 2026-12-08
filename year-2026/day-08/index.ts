import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";
import { parseInput } from "./utils";

// const content = await readInputContent("year-2026", "day-08", "data-test");
const content = await readInputContent("year-2026", "day-08");

const resultPart1 = part1Run(parseInput(content));
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(parseInput(content));
console.log("Result Part 2: ", resultPart2);
