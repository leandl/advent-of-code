import { IntcodeComputer } from "../intcode-computer";
import { createBufferOutputs, createPacketQueues } from "./utils";

type BufferOutput = number[];

export function part1Run(program: number[]) {
  const computers = new Array(50)
    .fill(null)
    .map(() => new IntcodeComputer([...program]));

  const outputBuffersByComputer = createBufferOutputs(computers.length);
  const packetQueuesByComputer = createPacketQueues(computers.length);

  for (
    let networkAddress = 0;
    networkAddress < computers.length;
    networkAddress++
  ) {
    const computer = computers[networkAddress];
    computer.provideInput(networkAddress);
  }

  while (true) {
    for (
      let networkAddress = 0;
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
        return y;
      }

      const targetPacketQueues = packetQueuesByComputer[destinationAddress];
      targetPacketQueues.enqueue([x, y]);
    }
  }
}
