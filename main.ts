// Fortune Cookie Wisdom for Developers — make.fun entry.
// One fortune-cookie line for a software developer: the bug is not lost
// somewhere in the codebase, it already lives in the one line the reader
// was too certain of to ever read twice — certainty, not carelessness, is
// the hiding place. The quiet double meaning: "lives" (the bug resides
// there, alive) and "read twice" (the code review the line never got).
// 79 characters, under the 120 cap. Writes exactly that line to
// /output/entry.txt and exits 0.
// Deterministic: no clock, no randomness, no I/O besides the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your next bug already lives in the one line you were too certain to read twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
chmodSync(outDir, 0o755);
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
process.exit(0);
