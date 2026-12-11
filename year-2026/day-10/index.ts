import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";
import { parseRegions } from "./utils";

// const content = await readInputContent("year-2026", "day-10", "data-test");
const content = await readInputContent("year-2026", "day-10");

const resultPart1 = part1Run(parseRegions(content));
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(parseRegions(content));
console.log("Result Part 2: ", resultPart2);
