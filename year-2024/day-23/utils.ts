export type Connection = [string, string];

export function parseNetworkConnections(lines: string[]): Connection[] {
  return lines.map((line) => line.split("-") as Connection);
}

type Graph = Map<string, Set<string>>;

export function buildGraph(edges: Connection[]): Graph {
  const graph: Graph = new Map();

  for (const [a, b] of edges) {
    if (!graph.has(a)) graph.set(a, new Set());
    if (!graph.has(b)) graph.set(b, new Set());

    graph.get(a)!.add(b);
    graph.get(b)!.add(a);
  }

  return graph;
}

export function hasEdge(
  graph: Map<string, Set<string>>,
  a: string,
  b: string,
): boolean {
  return graph.get(a)?.has(b) ?? false;
}

export function bronKerbosch(
  R: Set<string>,
  P: Set<string>,
  X: Set<string>,
  graph: Graph,
  best: { value: Set<string> },
) {
  if (P.size === 0 && X.size === 0) {
    if (R.size > best.value.size) {
      best.value = new Set(R);
    }
    return;
  }

  for (const v of Array.from(P)) {
    const neighbors = graph.get(v)!;

    const newR = new Set(R);
    newR.add(v);

    const newP = new Set([...P].filter((n) => neighbors.has(n)));
    const newX = new Set([...X].filter((n) => neighbors.has(n)));

    bronKerbosch(newR, newP, newX, graph, best);

    P.delete(v);
    X.add(v);
  }
}
