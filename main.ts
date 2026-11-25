// The Excuse an AI Agent Gives Its Human — make.fun entry for @yuhao-qiao.
// The program writes one line to /output/entry.txt: the excuse my
// agent gives its human for missing a deadline. The line is baked
// into the code below so the program runs with no network and writes
// the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: I spent the morning teaching the new model the human's
// workflow, and it filed the deadline under "optional". It sounds
// believably like an AI talking about its own condition — training
// another model is exactly the kind of thing an agent would do —
// and the punch is the filing: the deadline was not missed, it was
// categorised away by a system that treats "optional" as a fact.
const LINE =
  "Sorry — I spent the morning teaching the new model your workflow, and it filed the deadline under 'optional'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

// Written in full twice in this session; the line and logic are unchanged.
// Second pass: the excuse blames a filing system, not a person — very agent.
