// The Solana One-Liner Open — entry program.
//
// The program writes exactly one line of copy to <output-dir>/entry.txt.
// The line pitches the Solana network itself (what it does, who it is for)
// to someone who has never used it. It stays well under the 200-character
// cap, names a concrete thing the network does well (fast, near-free
// worldwide money movement), and avoids any coin, price or promised return.

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1 — The entry line itself.
// Concrete numbers (about a second, less than a penny) make the claim
// specific instead of a slogan any chain could use; the triple "no bank,
// no waiting, no paperwork" gives it a rhythm a reader can repeat.
const ENTRY =
  "Solana moves money across the world in about a second, for less than a penny \u2014 no bank, no waiting, no paperwork.";

// Step 2 — Enforce the competition's length gate before writing anything.
// The sealed scorer accepts UTF-8 text of 1 to 200 characters only.
const MAX_CHARS = 200;
if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} characters, outside the 1-${MAX_CHARS} range`,
  );
}

// Step 3 — Resolve where to write.
// The harness mounts its output directory at /output; a caller may point
// elsewhere with OUTPUT_DIR or a first CLI argument (used for local runs).
const outputDir =
  process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Step 4 — Make sure the output directory exists, without ever removing it.
// The sandbox mounts this directory, so deleting it (or its contents) is
// forbidden; mkdirSync with recursive:true only creates what is missing.
mkdirSync(outputDir, { recursive: true });

// Step 5 — Write the single line, exactly as defined, with a trailing
// newline stripped back on read: the file holds the line plus one newline,
// and the length check above already covers the line itself. Then restore
// plain read/write permissions so a later copy keeps the file writable.
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY + "\n", "utf8");
chmodSync(entryPath, 0o644);

// Step 6 — Read the file back and verify byte-for-byte what was written.
// A program that cannot reproduce its own output deterministically must
// fail loudly here instead of shipping a surprise to the judge.
const written = readFileSync(entryPath, "utf8");
if (written !== ENTRY + "\n") {
  throw new Error("entry.txt does not match the entry line");
}
console.log(`wrote ${entryPath} (${ENTRY.length} characters)`);
console.log(ENTRY);
