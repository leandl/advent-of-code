import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";
import { parseProgramState } from "./utils";

const inputContent = await readInputContent("year-2024", "day-17", "data");

const resultPart1 = part1Run(parseProgramState(inputContent));
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(parseProgramState(inputContent));
console.log("Result Part 2: ", resultPart2);
