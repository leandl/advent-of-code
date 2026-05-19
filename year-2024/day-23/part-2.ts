import { bronKerbosch, buildGraph, Connection } from "./utils";

export function part2Run(edges: Connection[]) {
  const graph = buildGraph(edges);

  const P = new Set(graph.keys());
  const R = new Set<string>();
  const X = new Set<string>();

  const best = { value: new Set<string>() };

  bronKerbosch(R, P, X, graph, best);

  return Array.from(best.value).sort().join(",");
}
