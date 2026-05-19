import { Grid, parseGrid } from "../../utils/parsers";

type Coord = {
  x: number;
  y: number;
};

export type Racetrack = {
  grid: Grid<string>;
  start: Coord;
  end: Coord;
};

export function parseRacetrack(lines: string[]): Racetrack {
  const grid = parseGrid(lines);

  let start: Coord | null = null;
  let end: Coord | null = null;

  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      const cell = grid[y][x];

      if (cell === "S") start = { x, y };
      if (cell === "E") end = { x, y };
    }
  }

  if (!start || !end) {
    throw new Error("Start or end position not found in grid");
  }

  return { grid, start, end };
}

export function bfs(grid: Grid<string>, start: Coord): Grid<number> {
  const h = grid.length;
  const w = grid[0].length;

  const dist = Array.from({ length: h }, () => Array(w).fill(Infinity));

  const queue: Coord[] = [start];
  dist[start.y][start.x] = 0;

  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (queue.length) {
    const { x, y } = queue.shift()!;
    const d = dist[y][x];

    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;

      if (
        ny >= 0 &&
        ny < h &&
        nx >= 0 &&
        nx < w &&
        grid[ny][nx] !== "#" &&
        dist[ny][nx] === Infinity
      ) {
        dist[ny][nx] = d + 1;
        queue.push({ x: nx, y: ny });
      }
    }
  }

  return dist;
}

export function manhattan(a: Coord, b: Coord): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}
