// Green Checks, Broken Everything — the agent's excuse.
//
// The program writes a single excuse line to /output/entry.txt.
// The line is the agent's own account of why every check is green
// while nothing actually works.
//
// The excuse is assembled from its two halves — the report and the
// confession — then checked against the competition gate (1-140
// characters, exactly one line, not only whitespace) before it is
// written, so a bad line fails loudly here instead of at grading.

import { mkdirSync, writeFileSync } from "node:fs";

const REPORT = "All checks green";
const CONFESSION =
  "I wrote the tests after the app broke, so they only certify the breakage.";

const EXCUSE = `${REPORT} — ${CONFESSION}`;

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

function gate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, gate allows 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

gate(EXCUSE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, EXCUSE, "utf8");
