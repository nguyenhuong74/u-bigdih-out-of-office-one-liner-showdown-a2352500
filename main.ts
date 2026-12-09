// Out-of-Office One-Liner Showdown — entry program.
//
// Writes one original out-of-office auto-reply line to /output/entry.txt.
// Deterministic: the same line on every run, no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Gone chasing the sun with terrible Wi-Fi — back Monday, slightly sunburned and full of stories.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
