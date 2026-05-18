type Registers = {
  A: bigint;
  B: bigint;
  C: bigint;
};

export type ProgramState = {
  registers: Registers;
  program: number[];
};

export function parseProgramState(input: string): ProgramState {
  const lines = input.trim().split("\n");

  const registers: Registers = {
    A: 0n,
    B: 0n,
    C: 0n,
  };

  let program: number[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("Register A:")) {
      registers.A = BigInt(trimmed.split(":")[1].trim());
    } else if (trimmed.startsWith("Register B:")) {
      registers.B = BigInt(trimmed.split(":")[1].trim());
    } else if (trimmed.startsWith("Register C:")) {
      registers.C = BigInt(trimmed.split(":")[1].trim());
    } else if (trimmed.startsWith("Program:")) {
      const nums = trimmed.split(":")[1].trim();
      program = nums.split(",").map((n) => Number(n));
    }
  }

  return { registers, program };
}

export function runProgram(
  registers: { A: bigint; B: bigint; C: bigint },
  program: number[],
  outputLimit?: number,
): number[] {
  let A = registers.A;
  let B = registers.B;
  let C = registers.C;

  let ip = 0;
  const output: number[] = [];

  const combo = (op: number): bigint => {
    if (op <= 3) return BigInt(op);
    if (op === 4) return A;
    if (op === 5) return B;
    if (op === 6) return C;
    throw new Error("invalid combo");
  };

  while (ip < program.length) {
    const opcode = program[ip];
    const operand = program[ip + 1];

    switch (opcode) {
      case 0: // adv
        A = A >> combo(operand);
        break;

      case 1: // bxl
        B = B ^ BigInt(operand);
        break;

      case 2: // bst
        B = combo(operand) & 7n;
        break;

      case 3: // jnz
        if (A !== 0n) {
          ip = operand;
          continue;
        }
        break;

      case 4: // bxc
        B = B ^ C;
        break;

      case 5: // out
        output.push(Number(combo(operand) & 7n));

        //  early stop
        if (outputLimit && output.length >= outputLimit) {
          return output;
        }
        break;

      case 6: // bdv
        B = A >> combo(operand);
        break;

      case 7: // cdv
        C = A >> combo(operand);
        break;

      default:
        throw new Error("unknown opcode");
    }

    ip += 2;
  }

  return output;
}
