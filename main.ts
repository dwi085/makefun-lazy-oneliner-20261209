// The Funniest Lazy One-Liner — writes one lazy joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I bought a standing desk, then sat on the floor next to it to keep it company.";

const MAX_CHARS = 200;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  console.error(`Line must be 1-${MAX_CHARS} characters, got ${LINE.length}.`);
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Line must be a single non-blank line.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
