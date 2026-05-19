type LogicOp = "AND" | "OR" | "XOR";

type WireName = string;
type WireValue = 0 | 1;

type WireState = Map<WireName, WireValue>;

export type Gate = {
  leftInput: WireName;
  rightInput: WireName;
  operation: LogicOp;
  outputWire: WireName;
};

export type Circuit = {
  initialWires: WireState;
  gates: Gate[];
};

function parseWireLine(line: string): [WireName, WireValue] {
  const [name, value] = line.split(": ");
  return [name, Number(value) as WireValue];
}

function parseGateLine(line: string): Gate {
  const [left, outputWire] = line.split(" -> ");
  const [leftInput, operation, rightInput] = left.split(" ");

  return {
    leftInput,
    rightInput,
    operation: operation as LogicOp,
    outputWire,
  };
}

export function parseCircuit(input: string): Circuit {
  const [wireSection, gateSection] = input.trim().split("\n\n");

  const initialWires: WireState = new Map(
    wireSection.split("\n").map(parseWireLine),
  );

  const gates: Gate[] = gateSection.split("\n").map(parseGateLine);

  return {
    initialWires,
    gates,
  };
}

export function applyOp(a: number, b: number, op: LogicOp): WireValue {
  switch (op) {
    case "AND":
      return a & b ? 1 : 0;
    case "OR":
      return a | b ? 1 : 0;
    case "XOR":
      return a ^ b ? 1 : 0;
  }
}
