import { applyBytes, ByteCoord, createMap, HEIGHT, walk, WIDTH } from "./utils";

export function part1Run(bytes: ByteCoord[]) {
  const map = createMap();

  applyBytes(bytes, map, 1024);

  walk(map);

  return map[HEIGHT - 1][WIDTH - 1].distance;
}
