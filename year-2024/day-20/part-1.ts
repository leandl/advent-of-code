import { bfs, Racetrack } from "./utils";

export function part1Run({ grid, start, end }: Racetrack) {
  const distStart = bfs(grid, start);
  const distEnd = bfs(grid, end);

  const normalTime = distStart[end.y][end.x];

  let count = 0;

  const h = grid.length;
  const w = grid[0].length;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (grid[y][x] === "#") continue;

      const dStart = distStart[y][x];
      if (dStart === Infinity) continue;

      // tenta todos os destinos até distância Manhattan <= 2
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const distManhattan = Math.abs(dx) + Math.abs(dy);
          if (distManhattan === 0 || distManhattan > 2) continue;

          const nx = x + dx;
          const ny = y + dy;

          if (ny < 0 || ny >= h || nx < 0 || nx >= w || grid[ny][nx] === "#")
            continue;

          const dEnd = distEnd[ny][nx];
          if (dEnd === Infinity) continue;

          const cheatCost = distManhattan;

          const totalTime = dStart + cheatCost + dEnd;
          const saved = normalTime - totalTime;

          if (saved >= 100) {
            count++;
          }
        }
      }
    }
  }

  return count;
}
