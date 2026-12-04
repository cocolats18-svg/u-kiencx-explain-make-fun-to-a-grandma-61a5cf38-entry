import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const explanation =
  "Grandma, picture a friendly fair: people and their robot helpers build clever little things, enter them in contests, and judges score them out in the open — and the best ones win real pocket money!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), explanation, "utf8");
