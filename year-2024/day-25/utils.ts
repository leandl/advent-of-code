import { parseGrid } from "../../utils/parsers";

type PinHeights = number[];

export type LockKeyData = {
  lockHeights: PinHeights[];
  keyHeights: PinHeights[];
  schematicHeight: number;
};

export function parseLockKeySchematics(input: string): LockKeyData {
  const blocks = input.trim().split("\n\n");

  const lockHeights: PinHeights[] = [];
  const keyHeights: PinHeights[] = [];

  let schematicHeight = 0;

  for (const block of blocks) {
    const grid = parseGrid(block.split("\n"));
    const rows = grid.length;
    const cols = grid[0].length;

    schematicHeight = rows;

    const isLock = grid[0].every((c) => c === "#");
    const isKey = grid[rows - 1].every((c) => c === "#");

    const heights: number[] = [];

    for (let c = 0; c < cols; c++) {
      let h = 0;

      if (isLock) {
        for (let r = 1; r < rows; r++) {
          // começa em 1
          if (grid[r][c] === "#") h++;
          else break;
        }
      } else if (isKey) {
        for (let r = rows - 2; r >= 0; r--) {
          // começa em rows-2
          if (grid[r][c] === "#") h++;
          else break;
        }
      }

      heights.push(h);
    }

    if (isLock) lockHeights.push(heights);
    else if (isKey) keyHeights.push(heights);
  }

  return { lockHeights, keyHeights, schematicHeight };
}
