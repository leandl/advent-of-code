import { MinPriorityQueue } from "../../utils/min-priority-queue";
import { Grid, parseGrid } from "../../utils/parsers";

export type RoomId = string;

export type Room = {
  recursive: Grid<string>;
  mundane: Grid<string>;
};

export type RoomCollection = Map<RoomId, Room>;

export enum Direction {
  NORTH,
  SOUTH,
  WEST,
  EAST,
}

type Position = {
  row: number;
  col: number;
};

type Edge = {
  to: number;
  weight: number;
};

export type Graph = Grid<Edge>;

// distances[from][to] = menor distância entre duas portas.
// Infinity significa que não existe caminho.
type DoorDistances = Grid<number>;

type RoomDistances = Map<RoomId, DoorDistances>;

const ROOM_SIZE = 19;
const ROOM_CENTER = Math.floor(ROOM_SIZE / 2);
const DIRECTION_COUNT = 4;
const MOVEMENT_COST = 1;

export const RECURSIVE_EXPANSIONS = 8;
export const INITIAL_ROOM = "T";

const DIRECTIONS: Record<Direction, Position> = {
  [Direction.NORTH]: { row: -1, col: 0 },
  [Direction.SOUTH]: { row: 1, col: 0 },
  [Direction.WEST]: { row: 0, col: -1 },
  [Direction.EAST]: { row: 0, col: 1 },
};

const DIRECTION_LIST = [
  Direction.NORTH,
  Direction.SOUTH,
  Direction.WEST,
  Direction.EAST,
];

const OPPOSITE_DIRECTION: Record<Direction, Direction> = {
  [Direction.NORTH]: Direction.SOUTH,
  [Direction.SOUTH]: Direction.NORTH,
  [Direction.WEST]: Direction.EAST,
  [Direction.EAST]: Direction.WEST,
};

const ROOM_PATTERN =
  /Room "(.+)":\s*\n((?:[^\r\n]+\r?\n){19})\s*\r?\n((?:[.#]+(?:\r?\n|$)){19})/g;

export function parseRooms(input: string): RoomCollection {
  const rooms: RoomCollection = new Map();

  for (const match of input.matchAll(ROOM_PATTERN)) {
    const [, id, recursiveInput, mundaneInput] = match;

    if (rooms.has(id)) {
      throw new Error(`Duplicate room: ${id}`);
    }

    rooms.set(id, {
      recursive: parseGrid(recursiveInput.trim().split(/\r?\n/)),
      mundane: parseGrid(mundaneInput.trim().split(/\r?\n/)),
    });
  }

  return rooms;
}

function createGraph(nodeCount: number): Graph {
  return Array.from({ length: nodeCount }, () => []);
}

function addEdge(graph: Graph, from: number, to: number, weight: number): void {
  graph[from].push({ to, weight });
  graph[to].push({ to: from, weight });
}

type QueueItem = {
  node: number;
  distance: number;
};

function dijkstra(graph: Graph, source: number): number[] {
  const distances = new Array<number>(graph.length).fill(Infinity);
  const queue = new MinPriorityQueue<QueueItem>(
    (a, b) => a.distance - b.distance,
  );

  distances[source] = 0;
  queue.enqueue({ node: source, distance: 0 });

  while (queue.size > 0) {
    const current = queue.dequeue()!;

    if (current.distance !== distances[current.node]) {
      continue;
    }

    for (const edge of graph[current.node]) {
      const nextDistance = current.distance + edge.weight;

      if (nextDistance >= distances[edge.to]) {
        continue;
      }

      distances[edge.to] = nextDistance;
      queue.enqueue({ node: edge.to, distance: nextDistance });
    }
  }

  return distances;
}

function getDoorPosition(direction: Direction): Position {
  const offset = DIRECTIONS[direction];

  return {
    row: ROOM_CENTER * (1 + offset.row),
    col: ROOM_CENTER * (1 + offset.col),
  };
}

function getCellId(row: number, col: number): number {
  return row * ROOM_SIZE + col;
}

function getDoorNodeId(row: number, col: number, direction: Direction): number {
  return getCellId(row, col) * DIRECTION_COUNT + direction;
}

function calculateDoorDistances(
  graph: Graph,
  doorNodes: number[],
): DoorDistances {
  const distances: DoorDistances = Array.from({ length: DIRECTION_COUNT }, () =>
    new Array<number>(DIRECTION_COUNT).fill(Infinity),
  );

  for (const from of DIRECTION_LIST) {
    const nodeDistances = dijkstra(graph, doorNodes[from]);

    for (const to of DIRECTION_LIST) {
      if (from === to) {
        continue;
      }

      distances[from][to] = nodeDistances[doorNodes[to]];
    }
  }

  return distances;
}

function buildMundaneGraph(room: Room): {
  graph: Graph;
  doorNodes: number[];
} {
  const graph = createGraph(ROOM_SIZE * ROOM_SIZE);

  for (let row = 0; row < ROOM_SIZE; row++) {
    for (let col = 0; col < ROOM_SIZE; col++) {
      if (room.mundane[row][col] === "#") {
        continue;
      }

      const current = getCellId(row, col);

      for (const direction of DIRECTION_LIST) {
        const offset = DIRECTIONS[direction];

        const nextRow = row + offset.row;
        const nextCol = col + offset.col;

        if (
          nextRow < 0 ||
          nextRow >= ROOM_SIZE ||
          nextCol < 0 ||
          nextCol >= ROOM_SIZE ||
          room.mundane[nextRow][nextCol] === "#"
        ) {
          continue;
        }

        const next = getCellId(nextRow, nextCol);

        // Adiciona cada aresta apenas uma vez.
        if (current < next) {
          addEdge(graph, current, next, MOVEMENT_COST);
        }
      }
    }
  }

  const doorNodes = DIRECTION_LIST.map((direction) => {
    const position = getDoorPosition(direction);

    return getCellId(position.row, position.col);
  });

  return { graph, doorNodes };
}

function calculateMundaneDistances(rooms: RoomCollection): RoomDistances {
  const result: RoomDistances = new Map();

  for (const [id, room] of rooms) {
    const { graph, doorNodes } = buildMundaneGraph(room);

    result.set(id, calculateDoorDistances(graph, doorNodes));
  }

  return result;
}

function buildRecursiveGraph(
  room: Room,
  distances: RoomDistances,
): {
  graph: Graph;
  doorNodes: number[];
} {
  const graph = createGraph(ROOM_SIZE * ROOM_SIZE * DIRECTION_COUNT);

  for (let row = 0; row < ROOM_SIZE; row++) {
    for (let col = 0; col < ROOM_SIZE; col++) {
      const childRoomId = room.recursive[row][col];
      const childDistances = distances.get(childRoomId);

      if (!childDistances) {
        throw new Error(`Unknown room: ${childRoomId}`);
      }

      const cellId = getCellId(row, col);
      const nodeOffset = cellId * DIRECTION_COUNT;

      // Conexões internas da sala filha.
      for (const from of DIRECTION_LIST) {
        for (const to of DIRECTION_LIST) {
          if (from >= to) {
            continue;
          }

          const weight = childDistances[from][to];

          if (!Number.isFinite(weight)) {
            continue;
          }

          addEdge(graph, nodeOffset + from, nodeOffset + to, weight);
        }
      }

      // Conexões entre salas vizinhas e validação das bordas.
      for (const direction of DIRECTION_LIST) {
        const offset = DIRECTIONS[direction];

        const nextRow = row + offset.row;
        const nextCol = col + offset.col;

        const isInside =
          nextRow >= 0 &&
          nextRow < ROOM_SIZE &&
          nextCol >= 0 &&
          nextCol < ROOM_SIZE;

        if (isInside) {
          const nextCellId = getCellId(nextRow, nextCol);

          // Adiciona cada conexão entre salas apenas uma vez.
          if (cellId < nextCellId) {
            const nextNodeOffset = nextCellId * DIRECTION_COUNT;

            addEdge(
              graph,
              nodeOffset + direction,
              nextNodeOffset + OPPOSITE_DIRECTION[direction],
              MOVEMENT_COST,
            );
          }

          continue;
        }
      }
    }
  }

  const doorNodes = DIRECTION_LIST.map((direction) => {
    const position = getDoorPosition(direction);

    return getDoorNodeId(position.row, position.col, direction);
  });

  return { graph, doorNodes };
}

export function calculateRecursiveDistances(
  rooms: RoomCollection,
  expansions: number,
): RoomDistances {
  let distances = calculateMundaneDistances(rooms);

  // A expansão inicial corresponde à iteração zero.
  for (let iteration = 0; iteration <= expansions; iteration++) {
    const nextDistances: RoomDistances = new Map();

    for (const [id, room] of rooms) {
      const { graph, doorNodes } = buildRecursiveGraph(room, distances);

      nextDistances.set(id, calculateDoorDistances(graph, doorNodes));
    }

    distances = nextDistances;
  }

  return distances;
}
