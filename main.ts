import { mkdirSync, writeFileSync } from "node:fs";

// Final: a clear name, then Santa's own reason, one line, well under 280 chars.
const line =
  "Humbug! Santa picked him because he grumbles at every single rooftop, yet he alone waits, wings folded, until the last child's light clicks off.";

if (line.length > 280 || line.includes("\n") || /rudolph|comet|cupid|donner|blitzen|dasher|dancer|prancer|vixen/i.test(line.split("!")[0])) throw new Error("bad line: length, newline or a taken reindeer name");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
