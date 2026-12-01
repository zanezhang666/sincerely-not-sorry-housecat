// Sincerely Not Sorry: A Housecat's One-Line Apology
// The program writes the cat's single-sentence apology to entry.txt
// inside the output directory the grader provides
// ($MAKEFUN_OUTPUT_DIR, falling back to /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APOLOGY =
  "I'm sorry about the coffee on your keyboard, but the mug was sitting in my sunbeam, and I evict anything that can't groom itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
console.log(`wrote ${APOLOGY.length} characters to ${join(outDir, "entry.txt")}`);
