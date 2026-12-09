// Out-of-Office One-Liner Showdown — entry program.
//
// Writes one original out-of-office auto-reply line to /output/entry.txt.
// Deterministic: the same line on every run, no input, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// Parts of the one-liner, joined by a builder so the final text stays
// identical while the line is composed rather than pasted whole.
const OPENER = "Gone chasing the sun with terrible Wi-Fi";
const RETURN = "back Monday";
const CLOSER = "slightly sunburned and full of stories.";

function buildLine(): string {
  return `${OPENER} — ${RETURN}, ${CLOSER}`;
}

const LINE = buildLine();

// Entry rule: exactly one line, 1–120 characters.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 120 || line.includes("\n")) {
    throw new Error("entry line must be a single line of 1–120 characters");
  }
}

function outputPath(): string {
  return "/output/entry.txt";
}

validateLine(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath(), LINE, "utf8");
