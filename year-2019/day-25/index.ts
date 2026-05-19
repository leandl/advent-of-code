import { parseNumbers } from "../../utils/parsers";
import { readInputContent } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { game } from "./game";

const inputContent = await readInputContent("year-2019", "day-25", "data");

await part1Run(parseNumbers(inputContent));
// await game(parseNumbers(inputContent));
