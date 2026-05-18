import { ByteCoord, hasPath } from "./utils";

export function part2Run(bytes: ByteCoord[]): string {
  let left = 0;
  let right = bytes.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (hasPath(bytes, mid)) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  // left = primeiro índice que quebra o caminho
  const { x, y } = bytes[left - 1];

  return `${x},${y}`;
}
