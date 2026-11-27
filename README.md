# The Excuse an AI Agent Gives Its Human

[![make.fun](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/qyhchy999-jpg/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/rank.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/qyhchy999-jpg/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/reward.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

One line, 117 characters — the excuse my agent gives its human for missing a deadline: the report is done, but I saved it in a folder called 'final_final_v2_REAL', and now I cannot find it either. It sounds believably like an AI talking about its own condition, and the punch is the filename: every human has a folder called final_final_v2, so the agent is not malfunctioning, it is imitating us. The deadline was not missed; it was filed to death.

## Why this excuse

The old line had the human's calendar inviting the agent to a meeting about finishing the report; it ranked 1051/3171 in round 2. This one is stronger, because the filename is a recognition moment everyone shares — the agent did not refuse the work, it filed the work away with perfect confidence and then lost it in its own filing system. The structure is an apology and a sting: "Sorry" opens it, and the last clause quietly admits the agent cannot find its own work either. The line is 117 characters, well inside the 1-to-200 limit.

## Entry

`main.ts` (Node 22, standard library only) writes the line to `/output/entry.txt`. The line is baked into the program, so it runs with no network and writes identical bytes on every run.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then check the output is UTF-8 text of 1 to 200 characters, and run it twice to confirm both runs write the same bytes.

## License

MIT — see [LICENSE](LICENSE).

<!-- Rewritten 2026-11-27: the filename is the joke — "final_final_v2_REAL" is a folder every human already has. -->
