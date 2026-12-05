enum CommandType {
  APPEND = "APPEND",
  MULTIPLY = "MULTIPLY",
  DIVIDE = "DIVIDE",
  REPLACE = "REPLACE",
  OCTAL = "OCTAL",
  BACKSPACE = "BACKSPACE",
}

export type Command = {
  type: CommandType;
  execute: (value: number) => number;
};

type CommandParser = {
  type: CommandType;
  pattern: RegExp;
  parse: (match: RegExpMatchArray) => Command;
};

const commandParsers: CommandParser[] = [
  {
    type: CommandType.MULTIPLY,
    pattern: /^\[\*(\d+)\]$/,
    parse: ([, multiplier]) => ({
      type: CommandType.MULTIPLY,
      execute: (value) => value * Number(multiplier),
    }),
  },
  {
    type: CommandType.DIVIDE,
    pattern: /^\[\/(\d+)\]$/,
    parse: ([, divisor]) => {
      const value = Number(divisor);

      if (value === 0) throw new Error("Division by zero");

      return {
        type: CommandType.DIVIDE,
        execute: (current) => Math.floor(current / value),
      };
    },
  },
  {
    type: CommandType.APPEND,
    pattern: /^\[(\d+)\]$/,
    parse: ([, digits]) => ({
      type: CommandType.APPEND,
      execute: (value) => Number(`${value || ""}${digits}`),
    }),
  },
  {
    type: CommandType.REPLACE,
    pattern: /^\[(\d+)->(\d+)\]$/,
    parse: ([, from, to]) => ({
      type: CommandType.REPLACE,
      execute: (value) => Number(String(value).replaceAll(from, to)),
    }),
  },
  {
    type: CommandType.OCTAL,
    pattern: /^\[oct\]$/,
    parse: () => ({
      type: CommandType.OCTAL,
      execute: (value) => Number(value.toString(8)),
    }),
  },
  {
    type: CommandType.BACKSPACE,
    pattern: /^\[bksp\]$/,
    parse: () => ({
      type: CommandType.BACKSPACE,
      execute: (value) => Math.floor(value / 10),
    }),
  },
];

function parseCommand(input: string): Command {
  for (const parser of commandParsers) {
    const match = input.match(parser.pattern);

    if (match) {
      return parser.parse(match);
    }
  }

  throw new Error(`Unknown command: ${input}`);
}

export function parseProgram(line: string): Command[] {
  return line.trim().split(/\s+/).filter(Boolean).map(parseCommand);
}
