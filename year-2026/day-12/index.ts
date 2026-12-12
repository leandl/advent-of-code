import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { parseRooms } from "./utils";

// const content = await readInputContent("year-2026", "day-12", "data-test");
const content = await readInputContent("year-2026", "day-12");

const resultPart1 = part1Run(parseRooms(content));
console.log("Result Part 1: ", resultPart1);
