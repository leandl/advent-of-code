import { ACCUMULATOR, funCompare, Operation, OperationType } from "./utils";

export function part1Run(operations: Operation[]): number {
  let acc = 2026;

  for (const operation of operations) {
    const [op, v1InOperation, v2InOperation] = operation;

    const v1 = v1InOperation === ACCUMULATOR ? acc : v1InOperation;
    const v2 = v2InOperation === ACCUMULATOR ? acc : v2InOperation;

    if (
      op === OperationType.ADD_WITH_IF ||
      op === OperationType.SUBTRACT_WITH_IF
    ) {
      const opCompare = operation[4];
      const vCompare = operation[5];

      if (!funCompare[opCompare](acc, vCompare)) {
        continue;
      }
    }

    switch (op) {
      case OperationType.ADD:
      case OperationType.ADD_WITH_IF:
        acc = v1 + v2;
        break;

      case OperationType.SUBTRACT:
      case OperationType.SUBTRACT_WITH_IF:
        acc = v1 - v2;
        break;
    }
  }

  return acc;
}
