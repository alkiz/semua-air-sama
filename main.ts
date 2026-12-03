// semua-air-sama — make.fun one-liner entry.
// "Apakah semua air sama?" — one line, Bahasa Indonesia.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt under the grader).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 137 characters, 23 words — inside the kit gate of 1-140 characters.
const LINE =
  "Tidak. Air Rp4.500 dari warung Bu Tini rasanya lebih suci daripada air isi ulang, karena yang satu dibeli pakai uang jajan terakhir saya.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, mirroring the sealed scorer: UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`LINE fails the gate: ${chars} characters (must be 1-140).`);
}
if (words < 2) {
  throw new Error(`LINE fails the gate: only ${words} word(s), need a real sentence.`);
}
if (LINE.includes("\n")) {
  throw new Error("LINE must be a single line.");
}

// Write inside the output directory; never delete it (the grader owns it).
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
