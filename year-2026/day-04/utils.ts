const UNKNOWN = "?";

export function minimumSequenceLength(sequence: string): number {
  for (let length = 1; length < sequence.length; length++) {
    let isSequenceValid = true;
    let cache = new Map<number, string>();
    for (let index = length; index < sequence.length; index++) {
      const indexSubstring = index % length;

      const currentChar = sequence[index];

      if (!cache.has(indexSubstring)) {
        if (sequence[indexSubstring] !== UNKNOWN) {
          cache.set(indexSubstring, sequence[indexSubstring]);
        } else if (sequence[index] !== UNKNOWN) {
          cache.set(indexSubstring, sequence[index]);
        }
      }

      const currentCharInSubstring = cache.get(indexSubstring) ?? UNKNOWN;
      if (currentChar !== UNKNOWN && currentChar !== currentCharInSubstring) {
        isSequenceValid = false;
        break;
      }
    }

    if (isSequenceValid) {
      return length;
    }
  }

  return sequence.length;
}
