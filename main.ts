// The Funniest Lazy One-Liner — make.fun entry.
// The program writes one lazy one-liner to /output/entry.txt.
// The line is fixed, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My to-do list has one item: get motivated. It's been there so long it started paying rent.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// The gate: 1 to 200 characters, one line, not only whitespace.
// Fail loudly instead of handing in an invalid entry.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

checkLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
