// Reverse every line: code points of each line in opposite order,
// lines in the order they came, one LF after every line. An empty
// input has no line and gives an empty answer file.
import * as fs from "node:fs";
import * as path from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir).sort()[0];
const text = fs.readFileSync(path.join(inDir, name), "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();
const answer = lines
  .map((line) => [...line].reverse().join("") + "\n")
  .join("");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, ".out")), answer);
