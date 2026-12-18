// The Funniest Excuse for Missing a Meeting (make.fun)
// Writes one short excuse line to entry.txt in the output directory.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Revised excuse: shorter, specific, and deadpan — one idea, punchline last.
// The employee calmly blames a past self who delegated to a future self,
// and that future self has now quit, leaving nobody responsible.
const LINE =
  "Sorry, I filed this meeting under 'future me's problem,' and future me has just quit.";

function check(line: string): void {
  if (line.length < 1 || line.length > 150) {
    throw new Error(`entry line must be 1-150 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must not contain a newline");
  }
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    throw new Error(`entry line must be at most 20 words, got ${words.length}`);
  }
}

check(LINE);

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${LINE.length} characters to ${outFile}`);
