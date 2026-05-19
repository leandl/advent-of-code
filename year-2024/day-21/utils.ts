const numeric: Record<string, string[]> = {
  "A to A": ["A"],
  "A to 0": ["<A"],
  "A to 1": ["^<<A"],
  "A to 2": ["^<A", "<^A"],
  "A to 3": ["^A"],
  "A to 4": ["^^<<A"],
  "A to 5": ["^^<A", "<^^A"],
  "A to 6": ["^^A"],
  "A to 7": ["^^^<<A"],
  "A to 8": ["^^^<A", "<^^^A"],
  "A to 9": ["^^^A"],

  "0 to A": [">A"],
  "0 to 0": ["A"],
  "0 to 1": ["^<A"],
  "0 to 2": ["^A"],
  "0 to 3": ["^>A", ">^A"],
  "0 to 4": ["^^<A"],
  "0 to 5": ["^^A"],
  "0 to 6": ["^^>A", ">^^A"],
  "0 to 7": ["^^^<A"],
  "0 to 8": ["^^^A"],
  "0 to 9": ["^^^>A", ">^^^A"],

  "1 to A": [">>vA"],
  "1 to 0": [">vA"],
  "1 to 1": ["A"],
  "1 to 2": [">A"],
  "1 to 3": [">>A"],
  "1 to 4": ["^A"],
  "1 to 5": ["^>A", ">^A"],
  "1 to 6": ["^>>A", ">>^A"],
  "1 to 7": ["^^A"],
  "1 to 8": ["^^>A", ">^^A"],
  "1 to 9": ["^^>>A", ">>^^A"],

  "2 to A": ["v>A", ">vA"],
  "2 to 0": ["vA"],
  "2 to 1": ["<A"],
  "2 to 2": ["A"],
  "2 to 3": [">A"],
  "2 to 4": ["^<A", "<^A"],
  "2 to 5": ["^A"],
  "2 to 6": ["^>A", ">^A"],
  "2 to 7": ["^^<A", "<^^A"],
  "2 to 8": ["^^A"],
  "2 to 9": ["^^>A", ">^^A"],

  "3 to A": ["vA"],
  "3 to 0": ["v<A", "<vA"],
  "3 to 1": ["<<A"],
  "3 to 2": ["<A"],
  "3 to 3": ["A"],
  "3 to 4": ["^<<A", "<<^A"],
  "3 to 5": ["^<A", "<^A"],
  "3 to 6": ["^A"],
  "3 to 7": ["^^<<A", "<<^^A"],
  "3 to 8": ["^^<A", "<^^A"],
  "3 to 9": ["^^A"],

  "4 to A": [">>vvA"],
  "4 to 0": [">vvA"],
  "4 to 1": ["vA"],
  "4 to 2": ["v>A", ">vA"],
  "4 to 3": ["v>>A", ">>vA"],
  "4 to 4": ["A"],
  "4 to 5": [">A"],
  "4 to 6": [">>A"],
  "4 to 7": ["^A"],
  "4 to 8": ["^>A", ">^A"],
  "4 to 9": ["^>>A", ">>^A"],

  "5 to A": ["vv>A", ">vvA"],
  "5 to 0": ["vvA"],
  "5 to 1": ["v<A", "<vA"],
  "5 to 2": ["vA"],
  "5 to 3": ["v>A", ">vA"],
  "5 to 4": ["<A"],
  "5 to 5": ["A"],
  "5 to 6": [">A"],
  "5 to 7": ["^<A", "<^A"],
  "5 to 8": ["^A"],
  "5 to 9": ["^>A", ">^A"],

  "6 to A": ["vvA"],
  "6 to 0": ["vv<A", "<vvA"],
  "6 to 1": ["v<<A", "<<vA"],
  "6 to 2": ["v<A", "<vA"],
  "6 to 3": ["vA"],
  "6 to 4": ["<<A"],
  "6 to 5": ["<A"],
  "6 to 6": ["A"],
  "6 to 7": ["^<<A", "<<^A"],
  "6 to 8": ["^<A", "<^A"],
  "6 to 9": ["^A"],

  "7 to A": [">>vvvA"],
  "7 to 0": [">vvvA"],
  "7 to 1": ["vvA"],
  "7 to 2": ["vv>A", ">vvA"],
  "7 to 3": ["vv>>A", ">>vvA"],
  "7 to 4": ["vA"],
  "7 to 5": ["v>A", ">vA"],
  "7 to 6": ["v>>A", ">>vA"],
  "7 to 7": ["A"],
  "7 to 8": [">A"],
  "7 to 9": [">>A"],

  "8 to A": ["vvv>A", ">vvvA"],
  "8 to 0": ["vvvA"],
  "8 to 1": ["vv<A", "<vvA"],
  "8 to 2": ["vvA"],
  "8 to 3": ["vv>A", ">vvA"],
  "8 to 4": ["v<A", "<vA"],
  "8 to 5": ["vA"],
  "8 to 6": ["v>A", ">vA"],
  "8 to 7": ["<A"],
  "8 to 8": ["A"],
  "8 to 9": [">A"],

  "9 to A": ["vvvA"],
  "9 to 0": ["vvv<A", "<vvvA"],
  "9 to 1": ["vv<<A", "<<vvA"],
  "9 to 2": ["vv<A", "<vvA"],
  "9 to 3": ["vvA"],
  "9 to 4": ["v<<A", "<<vA"],
  "9 to 5": ["v<A", "<vA"],
  "9 to 6": ["vA"],
  "9 to 7": ["<<A"],
  "9 to 8": ["<A"],
  "9 to 9": ["A"],
};

const dir: Record<string, string> = {
  "^ to ^": "A",
  "^ to v": "vA",
  "^ to <": "v<A",
  "^ to >": "v>A",
  "^ to A": ">A",
  "v to ^": "^A",
  "v to v": "A",
  "v to <": "<A",
  "v to >": ">A",
  "v to A": "^>A",
  "< to ^": ">^A",
  "< to v": ">A",
  "< to <": "A",
  "< to >": ">>A",
  "< to A": ">>^A",
  "> to ^": "<^A",
  "> to v": "<A",
  "> to <": "<<A",
  "> to >": "A",
  "> to A": "^A",
  "A to ^": "<A",
  "A to v": "<vA",
  "A to <": "v<<A",
  "A to >": "vA",
  "A to A": "A",
};

const memo = new Map<string, number>();

function expandLen(token: string, depth: number): number {
  if (depth === 0) return token.length;

  const key = token + "|" + depth;
  if (memo.has(key)) return memo.get(key)!;

  let total = 0;
  let cur = "A";

  for (const c of token) {
    const next = dir[`${cur} to ${c}`];
    total += expandLen(next, depth - 1);
    cur = c;
  }

  memo.set(key, total);
  return total;
}

function tokenize(seq: string): string[] {
  const res: string[] = [];
  let cur = "";
  for (const c of seq) {
    cur += c;
    if (c === "A") {
      res.push(cur);
      cur = "";
    }
  }
  return res;
}

function buildSequences(code: string): string[] {
  let seqs = [""];
  let cur = "A";

  for (const c of code) {
    const moves = numeric[`${cur} to ${c}`];
    const next: string[] = [];

    for (const m of moves) {
      for (const s of seqs) next.push(s + m);
    }

    seqs = next;
    cur = c;
  }

  return seqs;
}

function cost(code: string, depth: number): number {
  const seqs = buildSequences(code);
  let best = Infinity;

  for (const s of seqs) {
    let total = 0;
    const tokens = tokenize(s);

    for (const t of tokens) {
      total += expandLen(t, depth);
    }

    if (total < best) best = total;
  }

  return best;
}

export function solve(lines: string[], robots: number) {
  let sum = 0;

  for (const code of lines) {
    const c = cost(code, robots);
    const n = parseInt(code.replace(/^0+/, "").replace("A", ""));
    sum += c * n;
  }

  return sum;
}

export function part1Run(lines: string[]) {
  return solve(lines, 2);
}

export function part2Run(lines: string[]) {
  return solve(lines, 25);
}
