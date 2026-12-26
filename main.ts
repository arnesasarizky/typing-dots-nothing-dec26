import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "47 seconds of typing dots, then nothing. I put my phone face-down and said 'haha same' to my cat, who'd heard the whole rehearsal.";

if (!entry.trim()) throw new Error("entry is blank");
if (entry.includes("\n") || entry.includes("\r")) throw new Error("entry must be one line");
const count = [...entry].length;
if (count < 1 || count > 140) throw new Error(`entry length ${count} outside 1-140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry + "\n") throw new Error("read-back mismatch");
console.log(`wrote ${outPath} (${count} chars)`);
console.log(entry);
