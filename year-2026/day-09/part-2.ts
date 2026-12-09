import {
  countMainBoardCost,
  fullyRepairMainBoard,
  type MainBoard,
} from "./utils";

export function part2Run(mainBoard: MainBoard): number {
  const repairedBoard = fullyRepairMainBoard(mainBoard);
  return countMainBoardCost(repairedBoard);
}
