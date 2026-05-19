import { Circuit, Gate } from "./utils";

type GateEx = Gate & {
  paste: string;
  forward: string;
};

export function part2Run({ gates }: Circuit): string {
  const gatesByOutput = new Map<string, GateEx>();
  const gatesByInput = new Map<string, GateEx[]>();

  for (const g of gates) {
    const gate: GateEx = { ...g, paste: "", forward: "" };

    gatesByOutput.set(g.outputWire, gate);

    for (const input of [g.leftInput, g.rightInput]) {
      if (!gatesByInput.has(input)) {
        gatesByInput.set(input, []);
      }
      gatesByInput.get(input)!.push(gate);
    }
  }

  const misplaced = new Set<string>();

  const xySlots = gates.filter(
    (g) =>
      (g.leftInput.startsWith("x") || g.leftInput.startsWith("y")) &&
      (g.rightInput.startsWith("x") || g.rightInput.startsWith("y")),
  ).length;

  const findForward = (wire: string): string => {
    if (wire.startsWith("z")) return "FINAL";

    const next = gatesByInput.get(wire) ?? [];
    return next
      .map((g) => g.operation)
      .sort()
      .join("-");
  };

  let current: GateEx[] = [];

  for (const gate of gatesByOutput.values()) {
    if (!gate.leftInput.match(/^[xy]/) || !gate.rightInput.match(/^[xy]/))
      continue;

    gate.paste = "xy";
    gate.forward = findForward(gate.outputWire);

    current.push(gate);
  }

  while (misplaced.size < 8) {
    const patterns = new Map<string, string[]>();

    for (const gate of current) {
      const pattern = `${gate.paste} . ${gate.operation} . ${gate.forward}`;

      if (isSpecialCase(gate, pattern, xySlots)) continue;

      if (!patterns.has(pattern)) {
        patterns.set(pattern, []);
      }

      patterns.get(pattern)!.push(gate.outputWire);
    }

    for (const wires of patterns.values()) {
      if (wires.length <= 8) {
        for (const w of wires) misplaced.add(w);
      }
    }

    // próximo nível
    const next: GateEx[] = [];

    for (const gate of current) {
      const out = gate.outputWire;

      if (out.startsWith("z")) continue;
      if (misplaced.has(out)) continue;

      const children = gatesByInput.get(out) ?? [];

      for (const child of children) {
        if (child.paste) continue;

        child.paste = `${gate.paste} ${gate.operation}`;
        child.forward = findForward(child.outputWire);

        next.push(child);
      }
    }

    current = next;
  }

  return [...misplaced].sort().join(",");
}

function isSpecialCase(
  gate: GateEx,
  pattern: string,
  xySlots: number,
): boolean {
  if (pattern === "xy . XOR . FINAL") {
    return gate.leftInput.endsWith("00");
  }

  if (pattern === "xy . AND . AND-XOR") {
    return gate.leftInput.endsWith("00");
  }

  if (pattern === "xy AND . OR . FINAL") {
    if (!gate.outputWire.startsWith("z")) return false;

    const zIndex = Number(gate.outputWire.slice(1));
    return zIndex === Math.floor(xySlots / 2);
  }

  return false;
}
