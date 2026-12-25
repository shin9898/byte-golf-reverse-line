import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
for (const name of readdirSync(INPUT)) {
  const lines = readFileSync(INPUT + '/' + name, 'utf8').split('\n');
  if (!lines.at(-1)) lines.pop();
  writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + name.replace('in', 'out'), lines.map((line) => [...line].reverse().join('') + '\n').join(''));
}
