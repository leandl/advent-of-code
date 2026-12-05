# 🎄 Advent of Code

Minhas soluções para o [Advent of Code](https://adventofcode.com/), de **2015 até 2026**, escritas em **TypeScript** e executadas com **[Bun](https://bun.sh/)**.

## 📊 Progresso

| Ano  | Estrelas | Pasta                      |
| ---- | -------- | -------------------------- |
| 2015 | ⭐ 50/50 | [`year-2015`](./year-2015) |
| 2016 | ⭐ 50/50 | [`year-2016`](./year-2016) |
| 2017 | ⭐ 50/50 | [`year-2017`](./year-2017) |
| 2018 | ⭐ 50/50 | [`year-2018`](./year-2018) |
| 2019 | ⭐ 50/50 | [`year-2019`](./year-2019) |
| 2020 | ⭐ 50/50 | [`year-2020`](./year-2020) |
| 2021 | ⭐ 50/50 | [`year-2021`](./year-2021) |
| 2022 | ⭐ 50/50 | [`year-2022`](./year-2022) |
| 2023 | ⭐ 50/50 | [`year-2023`](./year-2023) |
| 2024 | ⭐ 50/50 | [`year-2024`](./year-2024) |
| 2025 | ⭐ 24/24 | [`year-2025`](./year-2025) |
| 2026 | ⭐ 10/24 | [`year-2026`](./year-2026) |

> A partir de 2025 o Advent of Code passou a ter 12 dias (24 estrelas) por edição.

## 🛠️ Tecnologias

- [Bun](https://bun.sh/) — runtime, gerenciador de pacotes e executor de TypeScript
- [TypeScript](https://www.typescriptlang.org/)

## 📁 Estrutura do projeto

```
.
├── utils/                  # Funções auxiliares compartilhadas entre todos os anos
│   ├── functions.ts        # Helpers genéricos (md5, pipe, memo, combinações...)
│   ├── min-heap.ts         # Estrutura de dados: Min-Heap (fila de prioridade)
│   ├── parser.ts           # Parsers de grid, números e listas
│   ├── queue.ts            # Estrutura de dados: Fila
│   └── read-input.ts       # Leitura do input (data.txt) de cada dia
├── year-2015/
│   ├── day-01/
│   │   ├── index.ts        # Ponto de entrada: lê o input e executa as duas partes
│   │   ├── part-1.ts       # Solução da parte 1
│   │   ├── part-2.ts       # Solução da parte 2
│   │   ├── utils.ts        # (opcional) Utilitários compartilhados entre part-1 e part-2
│   │   ├── data.txt        # Input do puzzle
│   │   └── data-test.txt   # Exemplo do enunciado (para testar a solução)
│   ├── day-02/
│   └── ...
├── ...
├── year-2025/
├── year-2026/
└── README.md
```

### Arquivos de cada dia

| Arquivo         | Descrição                                                                       |
| --------------- | ------------------------------------------------------------------------------- |
| `index.ts`      | Lê o input, chama `part1Run` e `part2Run` e imprime os resultados               |
| `part-1.ts`     | Exporta `part1Run(lines)` com a solução da parte 1                              |
| `part-2.ts`     | Exporta `part2Run(lines)` com a solução da parte 2                              |
| `utils.ts`      | _Opcional._ Funções usadas tanto na parte 1 quanto na parte 2                   |
| `data.txt`      | Input pessoal do puzzle (copiado do site do Advent of Code)                     |
| `data-test.txt` | Exemplo do enunciado, usado para validar a solução antes de rodar no input real |

## 🚀 Como executar

### 1. Instale o Bun

```bash
curl -fsSL https://bun.sh/install | bash
```

### 2. Clone o repositório e instale as dependências

```bash
git clone <url-do-repositorio>
cd <nome-do-repositorio>
bun install
```

### 3. Rode um dia específico

```bash
bun run year-2025/day-01/index.ts
```

Saída esperada:

```
Result Part 1:  <resultado>
Result Part 2:  <resultado>
```

## 🧩 Exemplo de `index.ts`

```ts
import { readInputLines } from "../../utils/read-input";
import { part1Run } from "./part-1";
import { part2Run } from "./part-2";

const lines = await readInputLines("year-2025", "day-01");
// Para testar com o exemplo do enunciado (data-test.txt), use:
// const lines = await readInputLines("year-2025", "day-01", "data-test");

const resultPart1 = part1Run(lines);
console.log("Result Part 1: ", resultPart1);

const resultPart2 = part2Run(lines);
console.log("Result Part 2: ", resultPart2);
```

## ➕ Adicionando um novo dia

1. Crie a pasta `year-AAAA/day-DD/` (com dois dígitos no dia, ex.: `day-05`).
2. Adicione os arquivos:
   - `index.ts` (copie o exemplo acima ajustando `"year-AAAA"` e `"day-DD"`)
   - `part-1.ts` exportando `part1Run`
   - `part-2.ts` exportando `part2Run`
   - `data.txt` com o input do puzzle
   - `data-test.txt` com o exemplo do enunciado
   - `utils.ts` _(apenas se precisar compartilhar código entre as partes)_
3. Execute com `bun run year-AAAA/day-DD/index.ts`.

Template mínimo para `part-1.ts` / `part-2.ts`:

```ts
export function part1Run(lines: string[]): number {
  // TODO: implementar solução
  return 0;
}
```

```ts
export function part2Run(lines: string[]): number {
  // TODO: implementar solução
  return 0;
}
```

## 🧰 Utilitários (`utils/`)

Funções e estruturas de dados reutilizáveis entre todos os anos e dias.
Utilitários que servem apenas a um dia específico devem ficar no `utils.ts` dentro da pasta do próprio dia.

### `read-input.ts` — leitura de inputs

Todas as funções recebem o ano e o dia (ex.: `"year-2025"`, `"day-01"`) e um `filename` opcional (padrão: `"data"`).

| Função                                      | Retorno                  | Descrição                                                                |
| ------------------------------------------- | ------------------------ | ------------------------------------------------------------------------ |
| `readInputLines(year, day, filename?)`      | `Promise<string[]>`      | Lê o arquivo `.txt` e separa por linhas (`\n` ou `\r\n`)                 |
| `readInputContent(year, day, filename?)`    | `Promise<string>`        | Lê o arquivo `.txt` inteiro como string                                  |
| `readInputLineByLine(year, day, filename?)` | `AsyncGenerator<string>` | Lê o arquivo `.txt` em _stream_, linha a linha (bom para inputs grandes) |
| `readInputJSON<T>(year, day, filename?)`    | `Promise<T>`             | Lê e faz o parse de um arquivo `.json`                                   |

```ts
const lines = await readInputLines("year-2025", "day-01");
const raw = await readInputContent("year-2025", "day-02");

for await (const line of readInputLineByLine("year-2025", "day-03")) {
  // processa linha por linha
}
```

> ⚠️ Se o `data.txt` terminar com uma quebra de linha, `readInputLines` retorna uma string vazia como último elemento. Lembre-se de tratar isso (ex.: `lines.filter(Boolean)`) quando necessário.

### `parser.ts` — parsing de entradas

| Função                               | Descrição                                                                                 |
| ------------------------------------ | ----------------------------------------------------------------------------------------- |
| `parseGrid(lines, parser?)`          | Converte linhas em uma matriz (`Grid<T>`). O `parser` opcional recebe `(char, row, col)`  |
| `createGridFactory(lines, parser?)`  | Retorna uma função que gera um **novo** grid a cada chamada (útil quando o grid é mutado) |
| `parseNumbers(str, separator = ",")` | Converte uma string separada por `separator` em `number[]`                                |
| `parseNumbers(lines)`                | Converte um array de strings em `number[]`                                                |
| `parseList(str, separator = ",")`    | Separa uma string em `string[]` (aceita `string` ou `RegExp` como separador)              |

```ts
const grid = parseGrid(lines); // Grid<string>
const numericGrid = parseGrid(lines, (char) => Number(char)); // Grid<number>

const makeGrid = createGridFactory(lines);
const gridA = makeGrid(); // cópia independente
const gridB = makeGrid(); // outra cópia independente

const nums = parseNumbers("1,2,3"); // [1, 2, 3]
const nums2 = parseNumbers(lines); // ["4", "5"] -> [4, 5]
```

### `functions.ts` — helpers genéricos

| Função                      | Descrição                                                                            |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `updateData(data, newData)` | Retorna um novo objeto mesclando `data` com `newData` (imutável)                     |
| `getCombinations(arr, k)`   | _Generator_ que produz todas as combinações de `k` elementos de `arr`, sem repetição |
| `md5(input)`                | Retorna o hash MD5 (hex) da string                                                   |
| `pipe(...fns)`              | Compõe funções da esquerda para a direita (tipado para até 3 funções)                |
| `memo(fn)`                  | Memoiza uma função usando `JSON.stringify(args)` como chave de cache                 |

```ts
for (const combo of getCombinations([1, 2, 3, 4], 2)) {
  console.log(combo); // [1,2], [1,3], [1,4], [2,3], [2,4], [3,4]
}

const hash = md5("abcdef609043"); // útil para o 2015 / dia 04

const total = pipe(parseNumbers, (nums: number[]) =>
  nums.reduce((a, b) => a + b, 0),
)(lines);

const fib = memo((n: number): number => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
```

> `memo` usa `JSON.stringify` nos argumentos, então não funciona bem com `Map`, `Set` ou argumentos não serializáveis.

### Estruturas de dados

| Arquivo       | Descrição                                                     |
| ------------- | ------------------------------------------------------------- |
| `min-heap.ts` | Min-Heap, usado como fila de prioridade (Dijkstra, A\*, etc.) |
| `queue.ts`    | Fila (FIFO), usada em BFS e simulações                        |

## 📜 Sobre o Advent of Code

O [Advent of Code](https://adventofcode.com/) é um calendário de Advent com puzzles de programação criado por [Eric Wastl](http://was.tl/), liberados todos os dias de dezembro. Cada puzzle possui duas partes e um input único para cada participante.

> Por orientação do autor, os inputs dos puzzles não devem ser compartilhados publicamente. Se for o caso, adicione os arquivos `data.txt` ao `.gitignore`.

## 📝 Licença

Distribuído sob a licença MIT. Veja o arquivo `LICENSE` para mais informações.
