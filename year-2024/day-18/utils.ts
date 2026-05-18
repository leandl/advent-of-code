import { Grid } from "../../utils/parsers";

export type ByteCoord = {
  x: number;
  y: number;
};

export function parseFallingBytes(lines: string[]): ByteCoord[] {
  return lines.map((line) => {
    const [x, y] = line.split(",").map(Number);
    return { x, y };
  });
}

type Cell = {
  row: number;
  col: number;
  blocked: boolean;
  distance: number;
};

export function applyBytes(bytes: ByteCoord[], map: Grid<Cell>, limit: number) {
  for (let i = 0; i < limit; i++) {
    const { x, y } = bytes[i];
    map[y][x].blocked = true;
  }
}

export const WIDTH = 71;
export const HEIGHT = 71;
const BIG = 1_000_000;

export function createMap(): Grid<Cell> {
  const map: Grid<Cell> = [];

  for (let row = 0; row < HEIGHT; row++) {
    const line: Cell[] = [];

    for (let col = 0; col < WIDTH; col++) {
      line.push({
        row,
        col,
        blocked: false,
        distance: BIG,
      });
    }

    map.push(line);
  }

  return map;
}

function tryVisit(
  map: Grid<Cell>,
  row: number,
  col: number,
  distance: number,
  queue: Cell[],
) {
  if (row < 0 || col < 0 || row >= HEIGHT || col >= WIDTH) return;

  const cell = map[row][col];

  if (cell.blocked) return;
  if (cell.distance <= distance) return;

  cell.distance = distance;
  queue.push(cell);
}

export function walk(map: Grid<Cell>) {
  const start = map[0][0];

  // se início estiver bloqueado, já era
  if (start.blocked) return;

  start.distance = 0;

  let queue: Cell[] = [start];

  while (queue.length > 0) {
    const nextQueue: Cell[] = [];

    for (const cell of queue) {
      const { row, col, distance } = cell;
      const nextDist = distance + 1;

      tryVisit(map, row - 1, col, nextDist, nextQueue);
      tryVisit(map, row + 1, col, nextDist, nextQueue);
      tryVisit(map, row, col - 1, nextDist, nextQueue);
      tryVisit(map, row, col + 1, nextDist, nextQueue);
    }

    queue = nextQueue;
  }
}

export function hasPath(bytes: ByteCoord[], count: number): boolean {
  const map = createMap();

  applyBytes(bytes, map, count);
  walk(map);

  return map[HEIGHT - 1][WIDTH - 1].distance < BIG;
}
