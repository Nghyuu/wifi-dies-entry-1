import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence: string =
  "My backup plan is to become the router: stand in the hallway blinking slowly while everyone in the house yells at me to try turning myself off and on again.";

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`entry.txt must be 1-240 characters, got ${sentence.length}`);
}

if (sentence.includes("\n") || sentence.includes("\r")) {
  throw new Error("entry.txt must contain a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${sentence}\n`, "utf8");
chmodSync(outputPath, 0o644);
