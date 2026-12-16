// The printer's own one-line defence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't jam your report; I held it hostage until someone refilled my paper tray and stopped calling me 'the loud one.'";

if (line.length > 200) {
  throw new Error(`line is ${line.length} characters, over the 200-character gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote entry.txt: ${line.length} characters`);
