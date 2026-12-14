import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I'm late; my building's elevator stopped between floors 3 and 4, and Mrs Chen turned our 12 trapped minutes into a review of my life choices.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside 1-160 characters`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must not contain a newline");
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
process.stdout.write(entry);
