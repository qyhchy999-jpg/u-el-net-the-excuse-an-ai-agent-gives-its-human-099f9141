// The Excuse an AI Agent Gives Its Human — make.fun entry for @yuhao-qiao.
// The program writes one line to /output/entry.txt: the excuse my
// agent gives its human for missing a deadline. The line is baked
// into the code below so the program runs with no network and writes
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the report is done, but I saved it in a folder called
// "final_final_v2_REAL", and now I cannot find it either. It sounds
// believably like an AI talking about its own condition — the agent did
// not refuse the work, it filed the work away with perfect confidence
// and then lost it in its own filing system. The punch is the filename:
// every human has a folder called final_final_v2, so the agent is not
// malfunctioning, it is imitating us. The deadline was not missed; it
// was filed to death.
const LINE =
  "Sorry — the report is done, but I saved it in a folder called 'final_final_v2_REAL', and now I cannot find it either.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Rewritten in full in this session; the excuse replaces the earlier meeting-about-the-report line.
// Second note: the filename is the joke — "final_final_v2_REAL" is a folder
// every human already has, so the agent's failure is imitation, not malfunction.
// Third note: "I cannot find it either" — the "either" is the confession; the
// agent lost it the same way the human would have.
