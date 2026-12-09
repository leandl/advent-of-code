import { Grid, parseGrid } from "../../utils/parsers";

export enum MainBoardItem {
  Obstruction = "#",
  Damaged = ".",
  Vertical = "|",
  Horizontal = "-",
  TopRight = "F",
  TopLeft = "7",
  BottomRight = "L",
  BottomLeft = "J",
}

export type MainBoard = Grid<MainBoardItem>;

function parseMainBoardItem(char: string): MainBoardItem {
  const item = Object.values(MainBoardItem).find((item) => item === char);

  if (item === undefined) {
    throw new Error(`Invalid main board item: ${char}`);
  }

  return item;
}

export function parseMainBoard(lines: string[]): MainBoard {
  return parseGrid(lines, parseMainBoardItem);
}

export const PRINT_COST: Partial<Record<MainBoardItem, number>> = {
  [MainBoardItem.Vertical]: 2,
  [MainBoardItem.Horizontal]: 3,
  [MainBoardItem.TopRight]: 5,
  [MainBoardItem.TopLeft]: 7,
  [MainBoardItem.BottomRight]: 11,
  [MainBoardItem.BottomLeft]: 13,
};

export function countMainBoardCost(mainBoard: MainBoard): number {
  return mainBoard.reduce(
    (total, row, y) =>
      total +
      row.reduce(
        (rowTotal, item, x) =>
          rowTotal + (PRINT_COST[item] ?? 0) * (1 + y + x * 1000),
        0,
      ),
    0,
  );
}

enum Direction {
  Top = "top",
  Right = "right",
  Bottom = "bottom",
  Left = "left",
}

type Connections = Record<MainBoardItem, Direction[]>;

const CONNECTIONS: Connections = {
  [MainBoardItem.Obstruction]: [],
  [MainBoardItem.Damaged]: [],
  [MainBoardItem.Vertical]: [Direction.Top, Direction.Bottom],
  [MainBoardItem.Horizontal]: [Direction.Left, Direction.Right],
  [MainBoardItem.TopRight]: [Direction.Bottom, Direction.Right],
  [MainBoardItem.TopLeft]: [Direction.Bottom, Direction.Left],
  [MainBoardItem.BottomRight]: [Direction.Top, Direction.Right],
  [MainBoardItem.BottomLeft]: [Direction.Top, Direction.Left],
};

const OPPOSITE: Record<Direction, Direction> = {
  [Direction.Top]: Direction.Bottom,
  [Direction.Right]: Direction.Left,
  [Direction.Bottom]: Direction.Top,
  [Direction.Left]: Direction.Right,
};

const MOVEMENTS: Record<Direction, [number, number]> = {
  [Direction.Top]: [-1, 0],
  [Direction.Right]: [0, 1],
  [Direction.Bottom]: [1, 0],
  [Direction.Left]: [0, -1],
};

const DIRECTIONS = Object.values(Direction);

const TRACE_ITEMS = Object.values(MainBoardItem).filter(
  (item) =>
    item !== MainBoardItem.Obstruction && item !== MainBoardItem.Damaged,
);

function getNeighbor(
  board: MainBoard,
  row: number,
  column: number,
): MainBoardItem {
  return board[row]?.[column] ?? MainBoardItem.Obstruction;
}

function getPossibleShape(
  board: MainBoard,
  row: number,
  column: number,
): MainBoardItem | undefined {
  const required = new Set<Direction>();
  const blocked = new Set<Direction>();

  for (const direction of DIRECTIONS) {
    const [rowOffset, columnOffset] = MOVEMENTS[direction];

    const neighbor = getNeighbor(board, row + rowOffset, column + columnOffset);

    if (neighbor !== MainBoardItem.Damaged) {
      if (CONNECTIONS[neighbor].includes(OPPOSITE[direction])) {
        required.add(direction);
      } else {
        blocked.add(direction);
      }
    }
  }

  if (required.size === 2) {
    return TRACE_ITEMS.find((item) =>
      CONNECTIONS[item].every((direction) => required.has(direction)),
    );
  }

  if (blocked.size === 2) {
    const available = DIRECTIONS.filter((direction) => !blocked.has(direction));

    return TRACE_ITEMS.find((item) =>
      CONNECTIONS[item].every((direction) => available.includes(direction)),
    );
  }

  return undefined;
}

export function repairMainBoard(board: MainBoard): MainBoard {
  const repairedBoard = board.map((row) => [...row]);

  let changed = true;

  while (changed) {
    changed = false;

    for (let row = 0; row < repairedBoard.length; row++) {
      for (let column = 0; column < repairedBoard[row].length; column++) {
        if (repairedBoard[row][column] !== MainBoardItem.Damaged) {
          continue;
        }

        const shape = getPossibleShape(repairedBoard, row, column);

        if (shape !== undefined) {
          repairedBoard[row][column] = shape;
          changed = true;
        }
      }
    }
  }

  return repairedBoard;
}

type Point = `${number},${number}`;

type TrailAction =
  | { type: "on"; p: Point; q: Point }
  | { type: "off"; p: Point; q: Point }
  | {
      type: "merge";
      a: Point;
      b: Point;
      p: Point;
      q: Point;
      sizeP: number;
      sizeQ: number;
    };

type Branch = {
  mark: number;
  p: Point;
  q: Point;
  triedOn: boolean;
};

function toPoint(row: number, column: number): Point {
  return `${row},${column}`;
}

function fromPoint(point: Point): [number, number] {
  const [row, column] = point.split(",").map(Number);
  return [row, column];
}

function getNeighborPoints(row: number, column: number): Point[] {
  return Object.values(MOVEMENTS).map(([dr, dc]) =>
    toPoint(row + dr, column + dc),
  );
}

function getConnections(point: Point, neighbor: Point): Direction {
  const [row, column] = fromPoint(point);
  const [neighborRow, neighborColumn] = fromPoint(neighbor);

  const dr = neighborRow - row;
  const dc = neighborColumn - column;

  const direction = DIRECTIONS.find((name) => {
    const [movementRow, movementColumn] = MOVEMENTS[name];

    return movementRow === dr && movementColumn === dc;
  });

  if (direction === undefined) {
    throw new Error("Invalid neighbor position");
  }

  return direction;
}

export function fullyRepairMainBoard(board: MainBoard): MainBoard {
  const repairedBoard = board.map((row) => [...row]);

  const cells = new Set<Point>();

  for (let row = 0; row < board.length; row++) {
    for (let column = 0; column < board[row].length; column++) {
      if (board[row][column] !== MainBoardItem.Obstruction) {
        cells.add(toPoint(row, column));
      }
    }
  }

  const totalCells = cells.size;

  if (totalCells < 4) {
    throw new Error("No single loop exists");
  }

  const allowed = new Map<Point, Set<Point>>();
  const forced = new Map<Point, Set<Point>>();

  // Rollback Union-Find.
  const parent = new Map<Point, Point>();
  const componentSize = new Map<Point, number>();

  type Change =
    | { type: "on"; p: Point; q: Point }
    | { type: "off"; p: Point; q: Point }
    | {
        type: "union";
        child: Point;
        root: Point;
        previousSize: number;
      };

  type Branch = {
    mark: number;
    p: Point;
    q: Point;
    triedOn: boolean;
  };

  const trail: Change[] = [];
  const todo: Point[] = [];

  function find(point: Point): Point {
    let root = point;

    while (parent.get(root)! !== root) {
      root = parent.get(root)!;
    }

    return root;
  }

  function connected(p: Point, q: Point): boolean {
    return find(p) === find(q);
  }

  for (const point of cells) {
    const [row, column] = fromPoint(point);

    allowed.set(
      point,
      new Set(
        getNeighborPoints(row, column).filter((neighbor) =>
          cells.has(neighbor),
        ),
      ),
    );

    forced.set(point, new Set());

    parent.set(point, point);
    componentSize.set(point, 1);
  }

  function forbid(p: Point, q: Point): void {
    if (forced.get(p)!.has(q)) {
      throw new Error("Cannot remove a forced connection");
    }

    if (!allowed.get(p)!.has(q)) {
      return;
    }

    allowed.get(p)!.delete(q);
    allowed.get(q)!.delete(p);

    trail.push({ type: "off", p, q });

    todo.push(p, q);
  }

  function force(p: Point, q: Point): void {
    if (forced.get(p)!.has(q)) {
      return;
    }

    if (!allowed.get(p)!.has(q)) {
      throw new Error("Contradictory connection");
    }

    let rootP = find(p);
    let rootQ = find(q);

    if (rootP === rootQ) {
      // A cycle is only valid when it includes every cell.
      if (componentSize.get(rootP)! !== totalCells) {
        throw new Error("Premature cycle detected");
      }
    } else {
      // Union by size.
      if (componentSize.get(rootP)! < componentSize.get(rootQ)!) {
        [rootP, rootQ] = [rootQ, rootP];
      }

      const previousSize = componentSize.get(rootP)!;

      trail.push({
        type: "union",
        child: rootQ,
        root: rootP,
        previousSize,
      });

      parent.set(rootQ, rootP);

      componentSize.set(rootP, previousSize + componentSize.get(rootQ)!);
    }

    forced.get(p)!.add(q);
    forced.get(q)!.add(p);

    trail.push({ type: "on", p, q });

    todo.push(p, q);
  }

  function propagate(): void {
    while (todo.length > 0) {
      const point = todo.pop()!;

      const pointForced = forced.get(point)!;
      const pointAllowed = allowed.get(point)!;

      const required = 2 - pointForced.size;
      const available = pointAllowed.size - pointForced.size;

      if (required < 0 || available < required) {
        throw new Error("Invalid number of connections");
      }

      if (required === 0) {
        for (const neighbor of [...pointAllowed]) {
          if (!pointForced.has(neighbor)) {
            forbid(point, neighbor);
          }
        }

        continue;
      }

      if (available === required) {
        for (const neighbor of [...pointAllowed]) {
          if (!pointForced.has(neighbor)) {
            force(point, neighbor);
          }
        }
      }
    }
  }

  function rollback(mark: number): void {
    todo.length = 0;

    while (trail.length > mark) {
      const action = trail.pop()!;

      switch (action.type) {
        case "on":
          forced.get(action.p)!.delete(action.q);
          forced.get(action.q)!.delete(action.p);
          break;

        case "off":
          allowed.get(action.p)!.add(action.q);
          allowed.get(action.q)!.add(action.p);
          break;

        case "union":
          parent.set(action.child, action.child);

          componentSize.set(action.root, action.previousSize);
          break;
      }
    }
  }

  // Apply known connections.
  for (const point of cells) {
    const [row, column] = fromPoint(point);
    const item = repairedBoard[row][column];

    if (item === MainBoardItem.Damaged) {
      continue;
    }

    const wanted = new Set<Point>();

    for (const direction of CONNECTIONS[item]) {
      const [dr, dc] = MOVEMENTS[direction];

      const neighbor = toPoint(row + dr, column + dc);

      if (!cells.has(neighbor)) {
        throw new Error(
          `Trace connects to an obstruction or board edge: ${point}`,
        );
      }

      wanted.add(neighbor);
    }

    for (const neighbor of wanted) {
      force(point, neighbor);
    }

    for (const neighbor of [...allowed.get(point)!]) {
      if (!wanted.has(neighbor)) {
        forbid(point, neighbor);
      }
    }
  }

  propagate();

  // Backtracking.
  const stack: Branch[] = [];

  while (true) {
    const candidates = [...cells]
      .filter((point) => forced.get(point)!.size < 2)
      .sort((a, b) => {
        const remainingA = allowed.get(a)!.size - forced.get(a)!.size;

        const remainingB = allowed.get(b)!.size - forced.get(b)!.size;

        return remainingA - remainingB;
      });

    const point = candidates[0];

    // Every cell has exactly two connections.
    if (point === undefined) {
      const root = find([...cells][0]);

      if (componentSize.get(root)! !== totalCells) {
        throw new Error("Multiple disconnected circuits");
      }

      break;
    }

    const neighbor = [...allowed.get(point)!]
      .filter((p) => !forced.get(point)!.has(p))
      .sort()[0];

    if (neighbor === undefined) {
      throw new Error("No single loop exists");
    }

    stack.push({
      mark: trail.length,
      p: point,
      q: neighbor,
      triedOn: false,
    });

    let resolved = false;

    while (stack.length > 0 && !resolved) {
      const branch = stack.pop()!;

      rollback(branch.mark);

      try {
        if (!branch.triedOn) {
          stack.push({
            ...branch,
            triedOn: true,
          });

          force(branch.p, branch.q);
        } else {
          forbid(branch.p, branch.q);
        }

        propagate();

        resolved = true;
      } catch {
        // Try the alternative branch.
      }
    }

    if (!resolved) {
      throw new Error("No single loop exists");
    }
  }

  // Convert connections into board items.
  const reverse = new Map<string, MainBoardItem>();

  for (const item of TRACE_ITEMS) {
    const key = CONNECTIONS[item].slice().sort().join(",");

    reverse.set(key, item);
  }

  for (const point of cells) {
    const [row, column] = fromPoint(point);

    const directions = [...forced.get(point)!].map((neighbor) =>
      getConnections(point, neighbor),
    );

    const item = reverse.get(directions.sort().join(","));

    if (item === undefined) {
      throw new Error(`Invalid shape at ${point}`);
    }

    repairedBoard[row][column] = item;
  }

  return repairedBoard;
}
