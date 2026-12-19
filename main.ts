import { mkdirSync, writeFileSync } from "node:fs";

// Final: a clear name, then Santa's own reason, one line, well under 280 chars.
const line =
  "Humbug! Santa chose him because he grumbles at every rooftop, yet he's the only reindeer who waits, wings folded, until the last child's light goes out.";

if (line.length > 280 || line.includes("\n")) throw new Error("bad line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
