import { Queue } from "../../utils/queue";

export type BufferOutput = number[];

export function createBufferOutputs(size: number): BufferOutput[] {
  return Array.from({ length: size }, () => []);
}

export type Packet = [x: number, y: number];

export function createPacketQueues(size: number): Queue<Packet>[] {
  return Array.from({ length: size }, () => new Queue<Packet>());
}
