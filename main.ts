import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My agent hunts bounties at 3am because it read the docs and learned sleep is a deprecated feature.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and a single line of comedy.
if (JOKE.length === 0 || JOKE.length > 140) {
  throw new Error(`joke must be 1-140 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only white space");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}
// The brief's anchor: the joke must be about bounty hunting at 3am.
if (!JOKE.includes("3am")) {
  throw new Error("joke must be about hunting bounties at 3am");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
