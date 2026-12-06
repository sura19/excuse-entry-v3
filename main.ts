import { mkdirSync, writeFileSync } from "node:fs";

// One spoken line, blurted the instant production is gone. The laugh
// turns at the very end: a mundane grocery list — milk, eggs — and,
// apparently, the entire production database. The list escalates from
// the ordinary to the catastrophic in a single breath, which is what
// makes it sound like something said out loud before thinking.
const LINE =
  "I was clearing old items off my grocery list \u2014 milk, eggs, and apparently the entire production database.";

function isSingleLine(text: string): boolean {
  // No line breaks, no surrounding whitespace, and no control
  // characters at all: the gate reads one clean spoken line.
  return !/[\r\n]/.test(text) && !/[\u0000-\u001f]/.test(text) && text === text.trim();
}

const chars = Array.from(LINE).length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}
if (!isSingleLine(LINE)) {
  throw new Error("entry must be one line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8" });
