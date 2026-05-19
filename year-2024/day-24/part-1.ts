import { applyOp, Circuit } from "./utils";

export function part1Run({ gates, initialWires: wires }: Circuit) {
  const remaining = new Set(gates);

  while (remaining.size > 0) {
    let progressed = false;

    for (const gate of Array.from(remaining)) {
      if (wires.has(gate.leftInput) && wires.has(gate.rightInput)) {
        const result = applyOp(
          wires.get(gate.leftInput)!,
          wires.get(gate.rightInput)!,
          gate.operation,
        );

        wires.set(gate.outputWire, result);
        remaining.delete(gate);
        progressed = true;
      }
    }

    if (!progressed) {
      throw new Error(
        "Circuit has unresolved dependencies (cycle or missing inputs)",
      );
    }
  }

  // monta número a partir de zXX (LSB = z00)
  const zs = Array.from(wires.entries())
    .filter(([k]) => k.startsWith("z"))
    .sort(([a], [b]) => a.localeCompare(b));

  let binary = "";
  for (const [, value] of zs) {
    binary = value + binary; // z00 é o bit menos significativo
  }

  return parseInt(binary, 2);
}
