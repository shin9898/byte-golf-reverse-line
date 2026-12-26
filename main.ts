import fs from 'fs'
const input = process.env.MAKEFUN_INPUT_DIR || '/input'
for (const name of fs.readdirSync(input)) {
  const lines = fs.readFileSync(input + '/' + name, 'utf8').split('\n')
  if (!lines.at(-1)) lines.pop()
  fs.writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + '/' + name.replace('in', 'out'), lines.map(line => [...line].reverse().join('') + '\n').join(''))
}
