import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I presented next door to six empty chairs, and the office plant gave me a standing ovation.";

if (line.split(/\s+/).length > 20 || line.length > 150) {
  throw new Error("entry line exceeds the competition limits");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
