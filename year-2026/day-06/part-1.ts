import { generateGrid, GraphConnection } from "./utils";

export function part1Run(graph: GraphConnection): number {
  const grid = generateGrid(graph);
  const mid = Math.floor(grid.length / 2);

  return grid[mid][mid]!;
}
