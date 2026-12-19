import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, my toddler froze my car keys inside a lasagna, and I spent forty minutes defrosting my only alibi.";

if (
  line.includes("\n") ||
  line.trim().split(/\s+/).length > 20 ||
  line.length > 150
) {
  throw new Error("entry line exceeds the competition limits");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
