import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Day three status: still compiling, 87% since Tuesday. I have named " +
  "the progress bar Kevin. We are in a committed relationship now, and " +
  "neither of us is going anywhere.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
