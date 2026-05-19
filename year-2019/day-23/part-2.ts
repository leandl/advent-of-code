import { IntcodeComputer } from "../intcode-computer";
import { createBufferOutputs, createPacketQueues, Packet } from "./utils";

const NETWORK_ADDRESS_INITIAL_COMPUTER = 0;

export function part2Run(program: number[]) {
  let NAT_PACKET: Packet | null = null;

  const seenNatY = new Set<number>();

  const computers = new Array(50)
    .fill(null)
    .map(() => new IntcodeComputer([...program]));

  const outputBuffersByComputer = createBufferOutputs(computers.length);
  const packetQueuesByComputer = createPacketQueues(computers.length);

  for (
    let networkAddress = NETWORK_ADDRESS_INITIAL_COMPUTER;
    networkAddress < computers.length;
    networkAddress++
  ) {
    const computer = computers[networkAddress];
    computer.provideInput(networkAddress);
  }

  while (true) {
    let idleCount = 0;

    for (
      let networkAddress = NETWORK_ADDRESS_INITIAL_COMPUTER;
      networkAddress < computers.length;
      networkAddress++
    ) {
      const computer = computers[networkAddress];
      const bufferoutput = outputBuffersByComputer[networkAddress];
      const packetQueue = packetQueuesByComputer[networkAddress];

      const response = computer.run();

      if (response.type === "halt") {
        continue;
      }

      if (response.type === "need_input") {
        if (packetQueue.isEmpty()) {
          computer.provideInput(-1);
          idleCount += 1;
        } else {
          const [x, y] = packetQueue.dequeue()!;

          computer.provideInput(x);
          computer.provideInput(y);
        }

        continue;
      }

      if (response.type !== "output") {
        continue;
      }

      bufferoutput.push(response.value);
      if (bufferoutput.length < 3) {
        continue;
      }

      const y = bufferoutput.pop()!;
      const x = bufferoutput.pop()!;
      const destinationAddress = bufferoutput.pop()!;

      if (destinationAddress === 255) {
        NAT_PACKET = [x, y];
        continue;
      }

      const targetPacketQueues = packetQueuesByComputer[destinationAddress];
      targetPacketQueues.enqueue([x, y]);
    }

    const allQueuesEmpty = packetQueuesByComputer.every((q) => q.isEmpty());

    if (idleCount === computers.length && allQueuesEmpty) {
      if (NAT_PACKET) {
        const [x, y] = NAT_PACKET;

        const targetPacketQueues =
          packetQueuesByComputer[NETWORK_ADDRESS_INITIAL_COMPUTER];
        targetPacketQueues.enqueue([x, y]);

        if (seenNatY.has(y)) {
          return y;
        }

        seenNatY.add(y);
      }
    }
  }
}
