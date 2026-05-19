import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { parseLockKeySchematics } from "./utils";

const inputContent = await readInputContent("year-2024", "day-25", "data");

const resultPart1 = part1Run(parseLockKeySchematics(inputContent));
console.log("Result Part 1: ", resultPart1);
