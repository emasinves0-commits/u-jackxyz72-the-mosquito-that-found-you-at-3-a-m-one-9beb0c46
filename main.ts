// The Mosquito That Found You at 3 A.M.: One Line (make.fun)
// Entry program: writes the mosquito's one line to /output/entry.txt.
// The sealed gate wants UTF-8 text of 1 to 100 characters, so this
// program checks the cap itself and fails loudly instead of silently
// shipping an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "3:12 a.m., down your CPAP hose I came and bit the mole your doctor circled — second opinion.";

const MAX_CHARS = 100;
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const length = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, outside the 1-${MAX_CHARS} gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must stay a single line");
}

// The brief's first criterion: the line must name the time, the place
// in the room and the spot it bit. Guard all three so a future edit
// cannot quietly drop one and lose to every compliant entry.
const REQUIRED = ["3:12 a.m.", "CPAP hose", "mole"];
for (const token of REQUIRED) {
  if (!ENTRY.includes(token)) {
    throw new Error(`entry is missing required detail: ${token}`);
  }
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
console.log(`wrote ${length} chars / ${bytes} bytes to ${OUT_FILE}`);
