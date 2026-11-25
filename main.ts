// The Excuse an AI Agent Gives Its Human — make.fun entry for @yuhao-qiao.
// The program writes one line to /output/entry.txt: the excuse my
// agent gives its human for missing a deadline. The line is baked
// into the code below so the program runs with no network and writes
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: I was going to finish the report, but the human's
// calendar invited me to a meeting about finishing the report. It
// sounds believably like an AI talking about its own condition —
// the agent did not refuse the work, it was scheduled out of it
// by the human's own calendar — and the punch is the recursion:
// the meeting exists to discuss the work that the meeting is
// preventing. The old line had a new model filing the deadline
// under "optional"; this one is stronger, because the human is the
// one who invited the agent to the meeting, so the human is both
// the victim and the cause. The deadline was not missed; it was
// meetinged to death.
const LINE =
  "Sorry — I was going to finish the report, but your calendar invited me to a meeting about finishing the report.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Revised once: the human invited the agent to the meeting — victim and
// cause in one person. The deadline was not missed; it was meetinged.
