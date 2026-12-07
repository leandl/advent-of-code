import { Grid } from "../../utils/parsers";

const REGEX_CONNECTION = /^(\d+)-(\d+(?:,\d+)*)$/;

type Connection = [number, number[]];

function parseConnection(line: string): Connection {
  const match = REGEX_CONNECTION.exec(line);

  if (!match) {
    throw new Error(`Invalid connection: "${line}"`);
  }

  const [, main, connections] = match;

  return [Number(main), connections.split(",").map(Number)];
}

function parseConnections(lines: string[]): Connection[] {
  return lines.map(parseConnection);
}

export type GraphConnection = Map<number, Set<number>>;

export function generateGraphConnection(lines: string[]): GraphConnection {
  const connections = parseConnections(lines);
  const graph = new Map<number, Set<number>>();

  for (const [main, subConnections] of connections) {
    if (!graph.has(main)) {
      graph.set(main, new Set());
    }

    for (const connection of subConnections) {
      if (!graph.has(connection)) {
        graph.set(connection, new Set());
      }

      graph.get(main)!.add(connection);
      graph.get(connection)!.add(main);
    }
  }

  return graph;
}

type Position = {
  row: number;
  col: number;
};

function getRequiredConnections(position: Position, gridSize: number): number {
  let required = 4;

  if (position.row === 0 || position.row === gridSize - 1) {
    required--;
  }

  if (position.col === 0 || position.col === gridSize - 1) {
    required--;
  }

  return required;
}

function findStartingCorner(graph: GraphConnection): number {
  for (const [id, connections] of graph) {
    if (connections.size === 2) {
      return id;
    }
  }

  throw new Error("Could not find a grid corner");
}

function findCandidate(
  graph: GraphConnection,
  used: Set<number>,
  neighbors: number[],
  requiredConnections: number,
): number | undefined {
  const candidates = new Map<number, number>();

  for (const neighbor of neighbors) {
    const connections = graph.get(neighbor);

    if (!connections) {
      throw new Error(`Missing connections for ${neighbor}`);
    }

    for (const candidate of connections) {
      if (used.has(candidate)) {
        continue;
      }

      candidates.set(candidate, (candidates.get(candidate) ?? 0) + 1);
    }
  }

  for (const [candidate, count] of candidates) {
    if (
      count === neighbors.length &&
      graph.get(candidate)?.size === requiredConnections
    ) {
      return candidate;
    }
  }

  return undefined;
}

export function generateGrid(graph: GraphConnection): Grid<number | null> {
  const gridSize = Math.sqrt(graph.size);

  if (!Number.isInteger(gridSize)) {
    throw new Error("Invalid grid size");
  }

  const grid: Grid<number | null> = Array.from({ length: gridSize }, () =>
    Array<number | null>(gridSize).fill(null),
  );

  const start = findStartingCorner(graph);
  const startConnections = [...graph.get(start)!];

  grid[0][0] = start;
  grid[0][1] = startConnections[0];
  grid[1][0] = startConnections[1];

  const used = new Set<number>([
    start,
    startConnections[0],
    startConnections[1],
  ]);

  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      if (grid[row][col] !== null) {
        continue;
      }

      const neighbors: number[] = [];

      if (col > 0) {
        neighbors.push(grid[row][col - 1]!);
      }

      if (row > 0) {
        neighbors.push(grid[row - 1][col]!);
      }

      const position = { row, col };

      const candidate = findCandidate(
        graph,
        used,
        neighbors,
        getRequiredConnections(position, gridSize),
      );

      if (candidate === undefined) {
        throw new Error(`Could not find light at (${row}, ${col})`);
      }

      grid[row][col] = candidate;
      used.add(candidate);
    }
  }

  return grid;
}

type Coordinate = {
  x: number;
  y: number;
};

function findPosition(grid: Grid<number | null>, id: number): Position {
  for (let row = 0; row < grid.length; row++) {
    const col = grid[row].indexOf(id);

    if (col !== -1) {
      return { row, col };
    }
  }

  throw new Error(`Light ${id} not found`);
}

export function transformCoordinates(
  grid: Grid<number | null>,
  targetId: number,
): Coordinate {
  const p1 = findPosition(grid, 1);
  const p2 = findPosition(grid, 2);
  const p3 = findPosition(grid, 3);
  const target = findPosition(grid, targetId);

  // Coordenadas conhecidas do enunciado.
  const c1 = { x: 47, y: 30 };
  const c2 = { x: 29, y: 59 };
  const c3 = { x: 56, y: 35 };

  // Vetores relativos na grade.
  const dr2 = p2.row - p1.row;
  const dc2 = p2.col - p1.col;

  const dr3 = p3.row - p1.row;
  const dc3 = p3.col - p1.col;

  // Determinante para resolver o sistema linear.
  const determinant = dr2 * dc3 - dr3 * dc2;

  if (determinant === 0) {
    throw new Error("Reference lights are collinear");
  }

  // Deslocamento em X por linha e coluna.
  const rowX = ((c2.x - c1.x) * dc3 - (c3.x - c1.x) * dc2) / determinant;

  const colX = (dr2 * (c3.x - c1.x) - dr3 * (c2.x - c1.x)) / determinant;

  // Deslocamento em Y por linha e coluna.
  const rowY = ((c2.y - c1.y) * dc3 - (c3.y - c1.y) * dc2) / determinant;

  const colY = (dr2 * (c3.y - c1.y) - dr3 * (c2.y - c1.y)) / determinant;

  // Diferença entre a posição alvo e a primeira referência.
  const deltaRow = target.row - p1.row;
  const deltaCol = target.col - p1.col;

  return {
    x: Math.round(c1.x + deltaRow * rowX + deltaCol * colX),
    y: Math.round(c1.y + deltaRow * rowY + deltaCol * colY),
  };
}
