const LOCATION_AT_REGEX = /^([A-Z]+) is at (-?\d+),(-?\d+)$/;
const LOCATION_OFFSET_REGEX =
  /^([A-Z]+) is ([+-]?\d+),([+-]?\d+) from ([A-Z]+)$/;
const LOCATION_BETWEEN_REGEX = /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/;

type Position = {
  x: number;
  y: number;
};

enum CommandType {
  LOCATION_AT = "LOCATION_AT",
  LOCATION_OFFSET = "LOCATION_OFFSET",
  LOCATION_BETWEEN = "LOCATION_BETWEEN",
}

type CommandLocationAt = {
  type: CommandType.LOCATION_AT;
  id: string;
  position: Position;
};

type CommandLocationOffset = {
  type: CommandType.LOCATION_OFFSET;
  id: string;
  offset: Position;
  referenceId: string;
};

type CommandLocationBetween = {
  type: CommandType.LOCATION_BETWEEN;
  id: string;
  referenceIds: [string, string];
};

export type Command =
  | CommandLocationAt
  | CommandLocationOffset
  | CommandLocationBetween;

function parseLocationAt(line: string): CommandLocationAt | null {
  const match = LOCATION_AT_REGEX.exec(line);

  if (!match) return null;

  const [, id, x, y] = match;

  return {
    type: CommandType.LOCATION_AT,
    id,
    position: {
      x: Number(x),
      y: Number(y),
    },
  };
}

function parseLocationOffset(line: string): CommandLocationOffset | null {
  const match = LOCATION_OFFSET_REGEX.exec(line);

  if (!match) return null;

  const [, id, x, y, referenceId] = match;

  return {
    type: CommandType.LOCATION_OFFSET,
    id,
    offset: {
      x: Number(x),
      y: Number(y),
    },
    referenceId,
  };
}

function parseLocationBetween(line: string): CommandLocationBetween | null {
  const match = LOCATION_BETWEEN_REGEX.exec(line);

  if (!match) return null;

  const [, id, firstReferenceId, secondReferenceId] = match;

  return {
    type: CommandType.LOCATION_BETWEEN,
    id,
    referenceIds: [firstReferenceId, secondReferenceId],
  };
}

function parseCommand(line: string): Command {
  const parsers = [parseLocationAt, parseLocationOffset, parseLocationBetween];

  for (const parser of parsers) {
    const command = parser(line);

    if (command) return command;
  }

  throw new Error(`Invalid command: ${line}`);
}

export function parseCommands(lines: string[]): Command[] {
  return lines.map(parseCommand);
}

type Equation = {
  coefficients: Map<string, bigint>;
  x: bigint;
  y: bigint;
};

function abs(value: bigint): bigint {
  return value < 0n ? -value : value;
}

function gcd(a: bigint, b: bigint): bigint {
  a = abs(a);
  b = abs(b);

  while (b !== 0n) {
    [a, b] = [b, a % b];
  }

  return a;
}

function addTerm(
  coefficients: Map<string, bigint>,
  id: string,
  value: bigint,
): void {
  const coefficient = (coefficients.get(id) ?? 0n) + value;

  if (coefficient === 0n) {
    coefficients.delete(id);
  } else {
    coefficients.set(id, coefficient);
  }
}

function normalize(equation: Equation): Equation {
  const { coefficients, x, y } = equation;

  let divisor = gcd(x, y);

  for (const coefficient of coefficients.values()) {
    divisor = gcd(divisor, coefficient);
  }

  if (divisor === 0n) {
    return {
      coefficients: new Map(),
      x: 0n,
      y: 0n,
    };
  }

  const normalizedCoefficients = new Map<string, bigint>();

  for (const [id, coefficient] of coefficients) {
    if (coefficient !== 0n) {
      normalizedCoefficients.set(id, coefficient / divisor);
    }
  }

  return {
    coefficients: normalizedCoefficients,
    x: x / divisor,
    y: y / divisor,
  };
}

function ruleToEquation(command: Command): Equation {
  const coefficients = new Map<string, bigint>();

  switch (command.type) {
    case CommandType.LOCATION_AT:
      addTerm(coefficients, command.id, 1n);

      return normalize({
        coefficients,
        x: BigInt(command.position.x),
        y: BigInt(command.position.y),
      });

    case CommandType.LOCATION_OFFSET:
      addTerm(coefficients, command.id, 1n);
      addTerm(coefficients, command.referenceId, -1n);

      return normalize({
        coefficients,
        x: BigInt(command.offset.x),
        y: BigInt(command.offset.y),
      });

    case CommandType.LOCATION_BETWEEN: {
      const [firstReferenceId, secondReferenceId] = command.referenceIds;

      addTerm(coefficients, command.id, 2n);
      addTerm(coefficients, firstReferenceId, -1n);
      addTerm(coefficients, secondReferenceId, -1n);

      return normalize({
        coefficients,
        x: 0n,
        y: 0n,
      });
    }
  }
}

function eliminate(
  equation: Equation,
  pivotId: string,
  pivotEquation: Equation,
): Equation {
  const a = equation.coefficients.get(pivotId)!;
  const b = pivotEquation.coefficients.get(pivotId)!;

  const divisor = gcd(a, b);

  const factorA = b / divisor;
  const factorB = a / divisor;

  const coefficients = new Map<string, bigint>();

  for (const [id, coefficient] of equation.coefficients) {
    addTerm(coefficients, id, coefficient * factorA);
  }

  for (const [id, coefficient] of pivotEquation.coefficients) {
    addTerm(coefficients, id, -(coefficient * factorB));
  }

  return normalize({
    coefficients,
    x: equation.x * factorA - pivotEquation.x * factorB,
    y: equation.y * factorA - pivotEquation.y * factorB,
  });
}

function reduceEquation(
  equation: Equation,
  basis: Map<string, Equation>,
): Equation {
  while (true) {
    const pivotId = [...equation.coefficients.keys()].find((id) =>
      basis.has(id),
    );

    if (!pivotId) return equation;

    equation = eliminate(equation, pivotId, basis.get(pivotId)!);
  }
}

function pickPivot(
  coefficients: Map<string, bigint>,
  targetId: string,
): string | undefined {
  return (
    [...coefficients.keys()].find((id) => id !== targetId) ??
    (coefficients.has(targetId) ? targetId : undefined)
  );
}

function insertRule(
  command: Command,
  targetId: string,
  basis: Map<string, Equation>,
): void {
  const equation = reduceEquation(ruleToEquation(command), basis);

  if (equation.coefficients.size === 0) {
    if (equation.x !== 0n || equation.y !== 0n) {
      throw new Error("Inconsistent location constraints.");
    }

    return;
  }

  const pivotId = pickPivot(equation.coefficients, targetId);

  if (pivotId) {
    basis.set(pivotId, equation);
  }
}

function buildBasis(
  commands: Command[],
  targetId: string,
): Map<string, Equation> {
  const basis = new Map<string, Equation>();

  for (const command of commands) {
    insertRule(command, targetId, basis);
  }

  return basis;
}

function locate(targetId: string, commands: Command[]): Position | undefined {
  const basis = buildBasis(commands, targetId);
  const equation = basis.get(targetId);

  if (!equation || equation.coefficients.size !== 1) {
    return undefined;
  }

  const coefficient = equation.coefficients.get(targetId)!;

  if (equation.x % coefficient !== 0n || equation.y % coefficient !== 0n) {
    throw new Error("Location does not have integer coordinates.");
  }

  return {
    x: Number(equation.x / coefficient),
    y: Number(equation.y / coefficient),
  };
}

export function resolveLocation(targetId: string, commands: Command[]): string {
  const position = locate(targetId, commands);

  if (!position) {
    throw new Error(`Unable to resolve location: ${targetId}`);
  }

  return `${position.x},${position.y}`;
}
