// The End Is Nigh: Funniest Doomsday Prediction — make.fun entry.
// Writes one line: the day the world ends and a short funny reason, to /output/entry.txt.
// Gate: UTF-8, 1 to 200 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "February 30, 2027: the calendar finally adds the day we kept postponing everything to, and every meeting ever moved to 'some other day' happens at once.";

const MAX_CHARS = 200;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("prediction is only white space");
  if (chars > MAX_CHARS) throw new Error(`prediction is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) throw new Error("prediction must be one line");
}

checkGate(PREDICTION);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
console.log(`wrote ${[...PREDICTION].length} chars`);
