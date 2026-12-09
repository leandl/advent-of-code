import { MainBoard, repairMainBoard, countMainBoardCost } from "./utils";

export function part1Run(mainBoard: MainBoard) {
  const repairedBoard = repairMainBoard(mainBoard);
  return countMainBoardCost(repairedBoard);
}
