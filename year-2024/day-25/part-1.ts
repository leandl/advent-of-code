import { LockKeyData } from "./utils";

export function part1Run({
  keyHeights,
  lockHeights,
  schematicHeight,
}: LockKeyData) {
  const max = schematicHeight - 2; // espaço útil

  let count = 0;

  for (const lock of lockHeights) {
    for (const key of keyHeights) {
      let fits = true;

      for (let i = 0; i < lock.length; i++) {
        if (lock[i] + key[i] > max) {
          fits = false;
          break;
        }
      }

      if (fits) count++;
    }
  }

  return count;
}
