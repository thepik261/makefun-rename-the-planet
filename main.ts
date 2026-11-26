// Rename the Planet — make.fun bounty u-motasimfuad-rename-the-planet-094b0369
// Writes one funny new name for a planet, plus the why, in a single line
// under 200 characters, to /output/entry.txt (or $ENTRY_OUTPUT).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Rename Mars \u201cThe Red Flag\u201d \u2014 it had oceans, ghosted them, and still acts like it\u2019s the prize.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true, mode: 0o755 });
writeFileSync(out, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
