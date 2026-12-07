import { generateGrid, GraphConnection, transformCoordinates } from "./utils";

export function part2Run(graph: GraphConnection) {
  const grid = generateGrid(graph);
  const { x, y } = transformCoordinates(grid, 2026);

  return `${x},${y}`;
}
