import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the plausible list of symptoms a boss would accept.
const SYMPTOMS = "I can't come in: my fever is 102, my voice is gone,";
// Punchline: the immune system called in sick first.
const PUNCHLINE = "and my immune system filed for PTO before I could.";

const ENTRY = `${SYMPTOMS} ${PUNCHLINE}`;

// Bounty rules (program/v1): 1-160 characters on a single line.
const MAX_CHARS = 160;

function validate(text: string): void {
  const chars = [...text].length; // count code points, not UTF-16 units
  if (text.trim().length === 0) throw new Error("entry is empty or whitespace-only");
  if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} > ${MAX_CHARS} characters`);
  if (/[\r\n\u2028\u2029]/.test(text)) throw new Error("entry must be a single line");
}

validate(ENTRY);

// Write the entry with no trailing newline, so the file holds exactly one line.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
