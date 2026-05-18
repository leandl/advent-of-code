import { ProgramState, runProgram } from "./utils";

function findA(program: number[]): bigint {
  const target = program;

  function dfs(a: bigint, depth: number): bigint | null {
    if (depth === target.length) return a;

    for (let d = 0; d < 8; d++) {
      const next = a * 8n + BigInt(d);

      const out = runProgram({ A: next, B: 0n, C: 0n }, program, depth + 1);

      const expected = target.slice(-out.length);

      let ok = true;
      for (let i = 0; i < out.length; i++) {
        if (out[i] !== expected[i]) {
          ok = false;
          break;
        }
      }

      if (ok) {
        const res = dfs(next, depth + 1);
        if (res !== null) return res;
      }
    }

    return null;
  }

  const result = dfs(0n, 0);
  if (result === null) throw new Error("No solution");

  return result;
}

export function part2Run({ program }: ProgramState) {
  return findA(program).toString();
}
