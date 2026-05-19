import { buildGraph, Connection, hasEdge } from "./utils";

export function part1Run(edges: Connection[]) {
  const graph = buildGraph(edges);

  const nodes = Array.from(graph.keys());
  const triangles = new Set<string>();

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      for (let k = j + 1; k < nodes.length; k++) {
        const a = nodes[i],
          b = nodes[j],
          c = nodes[k];

        if (
          hasEdge(graph, a, b) &&
          hasEdge(graph, b, c) &&
          hasEdge(graph, a, c)
        ) {
          const tri = [a, b, c].sort().join(",");
          triangles.add(tri);
        }
      }
    }
  }

  let count = 0;

  for (const tri of triangles) {
    const [a, b, c] = tri.split(",");
    if (a.startsWith("t") || b.startsWith("t") || c.startsWith("t")) {
      count++;
    }
  }

  return count;
}
