import { mkdirSync, writeFileSync } from "node:fs";

// Final: a clear name, then Santa's own reason, one line, well under 280 chars.
const line =
  "Pudding! I chose him because he hums carols the whole flight, and I've noticed my sleigh climbs higher whenever somebody up front is happy.";

if (line.length > 280 || line.includes("\n")) throw new Error("bad line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
