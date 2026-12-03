import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry contract: exactly one joke, one line, 1-200 chars, UTF-8.
// The gate rejects anything else, so the text is fixed here, not built.
const JOKE =
  "My cubicle neighbour takes every call on speaker, so I've learned his divorce timeline, his passwords, and his fantasy football team.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
