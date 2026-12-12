import {
  calculateRecursiveDistances,
  Direction,
  INITIAL_ROOM,
  RECURSIVE_EXPANSIONS,
  RoomCollection,
} from "./utils";

export function part1Run(rooms: RoomCollection) {
  const initialRoom = rooms.get(INITIAL_ROOM);

  if (!initialRoom) {
    throw new Error(`Initial room ${INITIAL_ROOM} not found`);
  }

  const distances = calculateRecursiveDistances(rooms, RECURSIVE_EXPANSIONS);

  const initialDistances = distances.get(INITIAL_ROOM);

  if (!initialDistances) {
    throw new Error("Could not calculate initial room distances");
  }

  return initialDistances[Direction.WEST][Direction.EAST];
}
