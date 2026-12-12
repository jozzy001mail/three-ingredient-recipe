// The 3-Ingredient Home Recipe That Tastes Expensive
// Writes ONE line (at most 160 characters): a 3-ingredient home recipe
// naming the ingredients and the trick, to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Draft: "Pasta, egg and cheese mixed together tastes like a fancy
// restaurant dish." Too vague: no exact ingredients, no trick.
// Revised to name spaghetti, egg yolk and parmesan, and the exact
// trick: off the heat, starchy water, toss until glossy silk. The
// "no cream" clause is the expensive-restaurant tell.
const LINE =
  "Spaghetti, egg yolk, parmesan: off the heat, toss steaming pasta with yolk, cheese and starchy water until glossy silk — no cream, all trattoria.";

const MAX_CHARS = 160;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    fail(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  // Guard: all three ingredients must be named up front.
  const lower = line.toLowerCase();
  for (const ingredient of ["spaghetti", "egg yolk", "parmesan"]) {
    if (!lower.includes(ingredient)) {
      fail(`line must name the ingredient: ${ingredient}`);
    }
  }
  // Guard: the elevating trick must stay — off the heat plus starchy
  // water is what makes the sauce glossy instead of scrambled.
  if (!lower.includes("off the heat")) fail("line must keep the off-heat trick");
  if (!lower.includes("starchy water")) fail("line must keep the starchy water");
  if (!lower.includes("glossy silk")) fail("line must keep the glossy silk result");
  // Second pass after running it: guard the "no cream" tell too — it is
  // the clause that signals trattoria technique over a shortcut sauce,
  // and a future edit must not quietly drop it.
  if (!lower.includes("no cream")) fail("line must keep the no-cream tell");
  if (!line.endsWith(".")) fail("line must end with a period");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line + "\n", "utf8");
  chmodSync(outPath, 0o644);
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
