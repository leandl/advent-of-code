import {
  ACCUMULATOR,
  Operation,
  OperationCompare,
  OperationType,
} from "./utils";

type Interval = {
  min: number;
  max: number;
};

function normalize(intervals: Interval[]): Interval[] {
  if (intervals.length === 0) return [];

  const sorted = [...intervals].sort((a, b) => a.min - b.min);
  const result: Interval[] = [];

  for (const current of sorted) {
    const last = result[result.length - 1];

    if (!last || current.min > last.max + 1) {
      result.push({ ...current });
      continue;
    }

    last.max = Math.max(last.max, current.max);
  }

  return result;
}

function intersect(first: Interval[], second: Interval[]): Interval[] {
  const result: Interval[] = [];

  const a = normalize(first);
  const b = normalize(second);

  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    const min = Math.max(a[i].min, b[j].min);
    const max = Math.min(a[i].max, b[j].max);

    if (min <= max) {
      result.push({ min, max });
    }

    if (a[i].max < b[j].max) {
      i++;
    } else {
      j++;
    }
  }

  return result;
}

function getComparisonIntervals(
  comparison: OperationCompare,
  threshold: number,
): Interval[] {
  switch (comparison) {
    case OperationCompare.LESS_THAN:
      return [{ min: -Infinity, max: threshold - 1 }];

    case OperationCompare.GREATER_THAN:
      return [{ min: threshold + 1, max: Infinity }];

    case OperationCompare.LESS_THAN_OR_EQUAL:
      return [{ min: -Infinity, max: threshold }];

    case OperationCompare.GREATER_THAN_OR_EQUAL:
      return [{ min: threshold, max: Infinity }];

    case OperationCompare.EQUAL:
      return [{ min: threshold, max: threshold }];

    case OperationCompare.NOT_EQUAL:
      return [
        { min: -Infinity, max: threshold - 1 },
        { min: threshold + 1, max: Infinity },
      ];
  }
}

function getInverseOperation(
  intervals: Interval[],
  operation: Operation,
): Interval[] {
  const [type, left, right] = operation;

  return intervals.map(({ min, max }) => {
    if (type === OperationType.ADD || type === OperationType.ADD_WITH_IF) {
      const constant = left === ACCUMULATOR ? right : left;

      return {
        min: min - (constant as number),
        max: max - (constant as number),
      };
    }

    if (left === ACCUMULATOR) {
      const constant = right as number;

      return {
        min: min + constant,
        max: max + constant,
      };
    }

    const constant = left as number;

    return {
      min: constant - max,
      max: constant - min,
    };
  });
}

function invertOperation(
  intervals: Interval[],
  operation: Operation,
): Interval[] {
  const [type] = operation;

  const isConditional =
    type === OperationType.ADD_WITH_IF ||
    type === OperationType.SUBTRACT_WITH_IF;

  if (!isConditional) {
    return getInverseOperation(intervals, operation);
  }

  const comparison = operation[4];
  const threshold = operation[5];

  const condition = getComparisonIntervals(comparison, threshold);

  const opposite: Record<OperationCompare, OperationCompare> = {
    [OperationCompare.LESS_THAN]: OperationCompare.GREATER_THAN_OR_EQUAL,

    [OperationCompare.GREATER_THAN]: OperationCompare.LESS_THAN_OR_EQUAL,

    [OperationCompare.LESS_THAN_OR_EQUAL]: OperationCompare.GREATER_THAN,

    [OperationCompare.GREATER_THAN_OR_EQUAL]: OperationCompare.LESS_THAN,

    [OperationCompare.EQUAL]: OperationCompare.NOT_EQUAL,

    [OperationCompare.NOT_EQUAL]: OperationCompare.EQUAL,
  };

  // Caminho em que a instrução foi executada.
  const executed = intersect(
    getInverseOperation(intervals, operation),
    condition,
  );

  // Caminho em que a instrução não foi executada.
  const skipped = intersect(
    intervals,
    getComparisonIntervals(opposite[comparison], threshold),
  );

  return normalize([...executed, ...skipped]);
}

export function part2Run(operations: Operation[]): number {
  let possibleIntervals: Interval[] = [{ min: 2026, max: 2026 }];

  for (let i = operations.length - 1; i >= 0; i--) {
    possibleIntervals = invertOperation(possibleIntervals, operations[i]);
  }

  return possibleIntervals.reduce(
    (total, interval) => total + interval.max - interval.min + 1,
    0,
  );
}
