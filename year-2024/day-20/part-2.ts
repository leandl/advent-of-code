import { bfs, Racetrack } from "./utils";

export function part2Run({ grid, start, end }: Racetrack) {
  const distFromStart = bfs(grid, start);
  const distToEnd = bfs(grid, end);

  const normalTime = distFromStart[end.y][end.x];

  const height = grid.length;
  const width = grid[0].length;

  let cheatCount = 0;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (grid[y][x] === "#") continue;

      const startDist = distFromStart[y][x];
      if (startDist === Infinity) continue;

      // percorre área de raio 20 (diamante Manhattan)
      for (let dy = -20; dy <= 20; dy++) {
        const remaining = 20 - Math.abs(dy);

        for (let dx = -remaining; dx <= remaining; dx++) {
          const nx = x + dx;
          const ny = y + dy;

          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;

          if (grid[ny][nx] === "#") continue;

          const endDist = distToEnd[ny][nx];
          if (endDist === Infinity) continue;

          const cheatCost = Math.abs(dx) + Math.abs(dy);

          if (cheatCost === 0) continue;

          const totalTime = startDist + cheatCost + endDist;
          const saved = normalTime - totalTime;

          if (saved >= 100) {
            cheatCount++;
          }
        }
      }
    }
  }

  return cheatCount;
}
