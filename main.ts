// make.fun bounty: Bitcoin Next Friday: One Number, One Reason
// Writes the entry text (1-160 characters) to /output/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "$49,200 — after a -46% YTD washout, $47.4k held twice; short covering into Friday lifts BTC toward $50k resistance.";

// Bounty rule: the entry must be 1-160 characters, one number and one reason.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} is outside 1-160 characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, { mode: 0o644 });
