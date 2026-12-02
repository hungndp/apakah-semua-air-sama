import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Apakah semua air sama? — one line, Indonesian, first person.
// Same H2O either way; the twist is social, not chemical: cheap bottled
// water refreshes, free tap water makes the neighbours suspect I'm poor.
// One mechanism (tap vs bottled), one scene (the neighbours watching),
// precise number (Rp3.000), twist word last: "miskin".
const TEXT =
  "Tidak: sama-sama H2O, tapi air botol Rp3.000 bikin segar, air keran gratis bikin tetangga curiga aku miskin.";

// Kit gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Single line, no trailing newline.
const MAX_CHARS = 140;

if (TEXT.length < 1 || TEXT.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${TEXT.length}`);
}
if (!TEXT.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  throw new Error("entry must be a single line");
}

function clearDir(dir: string): void {
  // Clear only the CONTENTS, never the dir itself: the grader runs on a
  // read-only filesystem and the output dir itself must survive.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  clearDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
}

main();
