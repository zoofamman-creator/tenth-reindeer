import { mkdirSync, writeFileSync } from "node:fs";

// The name first, then Santa's reason in his own voice: one picture of the bad landing, then why he wants it.
const line =
  "Wobble, because she has never once landed properly. The other nine touch down like snowfall; she arrives like a dropped sack of sleigh bells. I chose her for exactly that: every child lying awake on Christmas Eve deserves to hear one good thump on the roof.";

const takenNames = /\b(dasher|dancer|prancer|vixen|comet|cupid|donner|blitzen|rudolph)\b/i;
if (line.length > 280) throw new Error(`too long: ${line.length} characters`);
if (line.includes("\n")) throw new Error("more than one line");
if (takenNames.test(line)) throw new Error("uses one of the nine names");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
