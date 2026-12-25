const fs = require("fs"), env = process.env, dir = env.MAKEFUN_INPUT_DIR || "/input", name = fs.readdirSync(dir)[0];
let lines = fs.readFileSync(dir + "/" + name, "utf8").split("\n");
if (lines.at(-1) == "") lines.pop();
fs.writeFileSync((env.MAKEFUN_OUTPUT_DIR || "/output") + "/" + name.slice(0, -2) + "out", lines.map(line => [...line].reverse().join("") + "\n").join(""));
