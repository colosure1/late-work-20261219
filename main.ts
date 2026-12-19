// Late-to-work excuse entry: writes one funny line under 160 characters.
// Deadpan escalation: the alarm clock negotiates like a union rep,
// and management, asleep at the table, signs whatever it slides over.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my alarm clock unionized overnight, negotiated a later start, and frankly management had no leverage.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry ready: ${line.length} characters, union contract ratified`);
