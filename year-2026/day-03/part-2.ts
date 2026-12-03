import { Grid } from "../../utils/parsers";
import { GROUND, TREE } from "./utils";

export function part2Run(grid: Grid<string>) {
  let squareCount = 0;

  for (let row = 0; row < grid.length - 1; row++) {
    for (let col = 0; col < grid[row].length - 1; col++) {
      const area = grid[row][col];

      if (area === GROUND) {
        continue;
      }

      const maxSizeSquare = grid.length - row;
      for (let size = 1; size < maxSizeSquare; size++) {
        if (row + size >= grid.length || col + size >= grid[row].length) {
          break;
        }

        if (
          grid[row + size][col + size] === TREE &&
          grid[row + size][col] === TREE &&
          grid[row][col + size] === TREE
        ) {
          squareCount++;
        }
      }

      for (let size = 2; size < maxSizeSquare; size++) {
        for (let angle = 1; angle < size; angle++) {
          const vertices = [
            // [row, col],
            [row + size - angle, col - angle],
            [row + size, col + size - 2 * angle],
            [row + angle, col + size - angle],
          ];

          if (vertices.every(([r, c]) => grid[r]?.[c] === TREE)) {
            squareCount++;
          }
        }
      }
    }
  }

  return squareCount;
}
