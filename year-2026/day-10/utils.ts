import { MinPriorityQueue } from "../../utils/min-priority-queue";
import { Grid, parseGrid } from "../../utils/parsers";
import { Queue } from "../../utils/queue";

enum RegionItem {
  Path = ".",
  Crystal = "#",
  Robot = "@",
  Shelter = "S",
}

export type Region = Grid<RegionItem>;

const REGION_ITEMS = new Set<string>(Object.values(RegionItem));

function parseRegionItem(char: string): RegionItem {
  if (!REGION_ITEMS.has(char)) {
    throw new Error(`Invalid region item: ${char}`);
  }

  return char as RegionItem;
}

export function parseRegion(lines: string[]): Region {
  return parseGrid(lines, parseRegionItem);
}

export function parseRegions(content: string): Region[] {
  return content
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.split(/\r?\n/))
    .map(parseRegion);
}

type Position = {
  row: number;
  column: number;
};

export function getRobotPositions(region: Region): Position[] {
  const positions: Position[] = [];

  for (let row = 0; row < region.length; row++) {
    for (let column = 0; column < region[row].length; column++) {
      const item = region[row][column];

      if (item === RegionItem.Robot) {
        positions.push({ row, column });
      }
    }
  }

  return positions;
}

function getShelterPositions(region: Region): Position[] {
  const positions: Position[] = [];

  for (let row = 0; row < region.length; row++) {
    for (let column = 0; column < region[row].length; column++) {
      if (region[row][column] === RegionItem.Shelter) {
        positions.push({ row, column });
      }
    }
  }

  return positions;
}

enum Direction {
  Up = "U",
  Down = "D",
  Left = "L",
  Right = "R",
}

const directions = Object.values(Direction);

const movements: Record<Direction, Position> = {
  [Direction.Up]: { row: -1, column: 0 },
  [Direction.Down]: { row: 1, column: 0 },
  [Direction.Left]: { row: 0, column: -1 },
  [Direction.Right]: { row: 0, column: 1 },
};

function isInsideRegion(region: Region, position: Position): boolean {
  return (
    position.row >= 0 &&
    position.row < region.length &&
    position.column >= 0 &&
    position.column < region[position.row].length
  );
}

function getPositionKey(position: Position): string {
  return `${position.row},${position.column}`;
}

export function getPathRobotToShelter(
  region: Region,
  startPosition: Position,
): Direction[] {
  const paths = new Map<string, Direction[]>([
    [getPositionKey(startPosition), []],
  ]);

  const pending = Queue.from([startPosition]);

  while (pending.size() > 0) {
    const currentPosition = pending.dequeue()!;

    for (const direction of directions) {
      const movement = movements[direction];

      const nextPosition: Position = {
        row: currentPosition.row + movement.row,
        column: currentPosition.column + movement.column,
      };

      if (!isInsideRegion(region, nextPosition)) {
        continue;
      }

      const nextPositionKey = getPositionKey(nextPosition);

      if (paths.has(nextPositionKey)) {
        continue;
      }

      const nextItem = region[nextPosition.row][nextPosition.column];

      if (nextItem === RegionItem.Crystal || nextItem === RegionItem.Robot) {
        continue;
      }

      const currentPath = paths.get(getPositionKey(currentPosition))!;

      const nextPath = [...currentPath, direction];

      if (nextItem === RegionItem.Shelter) {
        return nextPath;
      }

      paths.set(nextPositionKey, nextPath);
      pending.enqueue(nextPosition);
    }
  }

  throw new Error("No path to shelter found");
}

function moveRobots(
  region: Region,
  positions: Position[],
  direction: Direction,
): Position[] {
  const movement = movements[direction];

  const nextPositions = positions.map((position): Position => {
    const nextPosition: Position = {
      row: position.row + movement.row,
      column: position.column + movement.column,
    };

    if (!isInsideRegion(region, nextPosition)) {
      return position;
    }

    if (region[nextPosition.row][nextPosition.column] === RegionItem.Crystal) {
      return position;
    }

    return nextPosition;
  });

  // Não permite que dois robôs ocupem a mesma posição.
  if (
    new Set(nextPositions.map(getPositionKey)).size !== nextPositions.length
  ) {
    return positions;
  }

  return nextPositions.sort((a, b) => a.row - b.row || a.column - b.column);
}

function getPositionsKey(positions: Position[]): string {
  return positions
    .map((position) => `${position.row},${position.column}`)
    .join("|");
}

function getDistancesFromShelter(
  region: Region,
  shelter: Position,
): Map<string, number> {
  const distances = new Map<string, number>();
  const pending: Position[] = [shelter];

  distances.set(getPositionKey(shelter), 0);

  let head = 0;

  while (head < pending.length) {
    const currentPosition = pending[head++];
    const currentDistance = distances.get(getPositionKey(currentPosition))!;

    for (const direction of directions) {
      const movement = movements[direction];

      const nextPosition: Position = {
        row: currentPosition.row + movement.row,
        column: currentPosition.column + movement.column,
      };

      if (!isInsideRegion(region, nextPosition)) {
        continue;
      }

      if (
        region[nextPosition.row][nextPosition.column] === RegionItem.Crystal
      ) {
        continue;
      }

      const nextKey = getPositionKey(nextPosition);

      if (distances.has(nextKey)) {
        continue;
      }

      distances.set(nextKey, currentDistance + 1);
      pending.push(nextPosition);
    }
  }

  return distances;
}

function getMinimumAssignmentDistance(
  robots: Position[],
  shelterDistances: Map<string, number>[],
): number {
  const usedRobots = new Array<boolean>(robots.length).fill(false);

  let bestDistance = Infinity;

  function search(shelterIndex: number, currentMaximum: number): void {
    if (currentMaximum >= bestDistance) {
      return;
    }

    if (shelterIndex === shelterDistances.length) {
      bestDistance = currentMaximum;
      return;
    }

    const distances = shelterDistances[shelterIndex];

    const candidates = robots
      .map((robot, robotIndex) => ({
        robotIndex,
        distance: distances.get(getPositionKey(robot)) ?? Infinity,
      }))
      .filter(
        ({ robotIndex, distance }) =>
          !usedRobots[robotIndex] && Number.isFinite(distance),
      )
      .sort((a, b) => a.distance - b.distance);

    for (const candidate of candidates) {
      usedRobots[candidate.robotIndex] = true;

      search(shelterIndex + 1, Math.max(currentMaximum, candidate.distance));

      usedRobots[candidate.robotIndex] = false;
    }
  }

  search(0, 0);

  return bestDistance;
}

type SearchNode = {
  positions: Position[];
  key: string;
  cost: number;
  heuristic: number;
};

export function getMinimumBroadcastInstructions(region: Region): number {
  const robots = getRobotPositions(region);
  const shelters = getShelterPositions(region);

  if (robots.length !== shelters.length) {
    throw new Error("The number of robots and shelters must match");
  }

  if (robots.length === 0) {
    return 0;
  }

  const shelterDistances = shelters.map((shelter) =>
    getDistancesFromShelter(region, shelter),
  );

  function heuristic(positions: Position[]): number {
    return getMinimumAssignmentDistance(positions, shelterDistances);
  }

  const startPositions = robots.sort(
    (a, b) => a.row - b.row || a.column - b.column,
  );

  const startKey = getPositionsKey(startPositions);
  const startHeuristic = heuristic(startPositions);

  if (!Number.isFinite(startHeuristic)) {
    throw new Error("No valid assignment of robots to shelters");
  }

  const pending = new MinPriorityQueue<SearchNode>(
    (a, b) =>
      a.cost + a.heuristic - (b.cost + b.heuristic) ||
      a.heuristic - b.heuristic,
  );

  const distances = new Map<string, number>();

  distances.set(startKey, 0);

  pending.enqueue({
    positions: startPositions,
    key: startKey,
    cost: 0,
    heuristic: startHeuristic,
  });

  while (pending.size > 0) {
    const current = pending.dequeue()!;

    // Descarta entradas antigas da fila de prioridade.
    if (current.cost !== distances.get(current.key)) {
      continue;
    }

    if (current.heuristic === 0) {
      return current.cost;
    }

    for (const direction of directions) {
      const nextPositions = moveRobots(region, current.positions, direction);

      const nextKey = getPositionsKey(nextPositions);
      const nextCost = current.cost + 1;

      const knownCost = distances.get(nextKey) ?? Infinity;

      if (nextCost >= knownCost) {
        continue;
      }

      const nextHeuristic = heuristic(nextPositions);

      if (!Number.isFinite(nextHeuristic)) {
        continue;
      }

      distances.set(nextKey, nextCost);

      pending.enqueue({
        positions: nextPositions,
        key: nextKey,
        cost: nextCost,
        heuristic: nextHeuristic,
      });
    }
  }

  throw new Error("No solution found");
}
