// Call the Bitcoin number — make.fun bounty
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// Writes one Bitcoin price forecast to /output/entry.txt:
// a definite price for 00:00 UTC on 8 December 2026, followed by
// one sentence of reasoning. The output is fully deterministic:
// a fixed string, no clock, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Bitcoin trades at $41,900 at 00:00 UTC on 8 December 2026. " +
  "After falling 3.32% in 24 hours to $43,188, thin weekend liquidity " +
  "and continued spot selling push the price through the $42,500 support " +
  "level toward $41,900.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate: the entry must be 1–280 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1–280 character gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
