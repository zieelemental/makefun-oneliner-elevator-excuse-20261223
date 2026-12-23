// The Funniest One-Line Excuse Your Elevator Gave for Stopping Between Floors
// Deterministic, dependency-free, no network: writes the single excuse line
// to entry.txt in $MAKEFUN_OUTPUT_DIR (falling back to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "I stopped between 4 and 5 because the corgi from 4B noses my alarm bell " +
  "every morning like I'm his doorbell, and I am officially not home.";

if (excuse.length < 1 || excuse.length > 160 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-160 characters, got ${excuse.length}`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
