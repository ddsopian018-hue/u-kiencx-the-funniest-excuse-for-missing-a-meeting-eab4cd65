import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

/* Defrosting My Only Alibi — one-line meeting excuse. */

const excuse =
  "Sorry, my toddler froze my car keys inside a lasagna, and I spent forty minutes defrosting my only alibi.";

const WORD_LIMIT = 20;
const CHAR_LIMIT = 150;

function checkEntry(text: string): void {
  if (!text.trim()) {
    throw new Error("excuse is empty; there is nothing to submit");
  }
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > WORD_LIMIT) {
    throw new Error(`excuse runs to ${words.length} words; the cap is ${WORD_LIMIT}`);
  }
  if (text.length > CHAR_LIMIT) {
    throw new Error(`excuse is ${text.length} characters; the cap is ${CHAR_LIMIT}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must stay on a single line");
  }
}

checkEntry(excuse);

const destination = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${excuse}\n`, "utf8");
