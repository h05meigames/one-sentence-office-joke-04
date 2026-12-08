import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original office joke, exactly one sentence, under 200 characters.
// Angle: the access badge that outlived its own employee record.
const JOKE =
  "My access badge expired the week I got promoted, so security waves me in every morning while the system keeps inviting me to my own leaving party.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
