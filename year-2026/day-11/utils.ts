export const ACCUMULATOR = "acc";

export enum OperationType {
  ADD = "ADD",
  SUBTRACT = "SUBTRACT",
  ADD_WITH_IF = "ADD_WITH_IF",
  SUBTRACT_WITH_IF = "SUBTRACT_WITH_IF",
}

export enum OperationCompare {
  GREATER_THAN = ">",
  LESS_THAN = "<",
  GREATER_THAN_OR_EQUAL = ">=",
  LESS_THAN_OR_EQUAL = "<=",
  EQUAL = "==",
  NOT_EQUAL = "!=",
}

type CalcNumbers = [typeof ACCUMULATOR, number] | [number, typeof ACCUMULATOR];

type Compare = [typeof ACCUMULATOR, OperationCompare, number];

export type Operation =
  | [OperationType.ADD, ...CalcNumbers]
  | [OperationType.SUBTRACT, ...CalcNumbers]
  | [OperationType.ADD_WITH_IF, ...CalcNumbers, ...Compare]
  | [OperationType.SUBTRACT_WITH_IF, ...CalcNumbers, ...Compare];

function parseOperation(input: string): Operation {
  const pattern =
    /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+)(?: if acc (>=|<=|==|!=|>|<) (-?\d+))?$/;

  const match = input.match(pattern);

  if (!match) {
    throw new Error(`Invalid operation: ${input}`);
  }

  const [, left, operator, right, comparison, threshold] = match;

  if (
    (left === ACCUMULATOR && right === ACCUMULATOR) ||
    (left !== ACCUMULATOR && right !== ACCUMULATOR)
  ) {
    throw new Error(`Invalid operands: ${input}`);
  }

  const operands: CalcNumbers =
    left === ACCUMULATOR
      ? [ACCUMULATOR, Number(right)]
      : [Number(left), ACCUMULATOR];

  const operationType = {
    "+": comparison ? OperationType.ADD_WITH_IF : OperationType.ADD,
    "-": comparison ? OperationType.SUBTRACT_WITH_IF : OperationType.SUBTRACT,
  }[operator];

  if (comparison && threshold !== undefined) {
    return [
      operationType as
        | OperationType.ADD_WITH_IF
        | OperationType.SUBTRACT_WITH_IF,
      ...operands,
      ACCUMULATOR,
      comparison as OperationCompare,
      Number(threshold),
    ];
  }

  return [
    operationType as OperationType.ADD | OperationType.SUBTRACT,
    ...operands,
  ];
}

export function parseOperations(lines: string[]): Operation[] {
  return lines.map(parseOperation);
}

export const funCompare: Record<
  OperationCompare,
  (a: number, b: number) => boolean
> = {
  [OperationCompare.GREATER_THAN]: (a, b) => a > b,
  [OperationCompare.LESS_THAN]: (a, b) => a < b,
  [OperationCompare.GREATER_THAN_OR_EQUAL]: (a, b) => a >= b,
  [OperationCompare.LESS_THAN_OR_EQUAL]: (a, b) => a <= b,
  [OperationCompare.EQUAL]: (a, b) => a === b,
  [OperationCompare.NOT_EQUAL]: (a, b) => a !== b,
};
