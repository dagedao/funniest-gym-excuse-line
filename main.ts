// funniest-gym-excuse-line: writes one line — the funniest excuse for
// skipping the gym today — to entry.txt and exits immediately.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was about to leave for the gym when my couch pinned me for the three-count.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote entry.txt (${LINE.length + 1} chars): ${LINE}`);
