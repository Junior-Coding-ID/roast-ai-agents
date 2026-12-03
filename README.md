# One-Line Roast: AI Agents Chasing Bounties

[![make.fun](https://make.fun/badge/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e.svg)](https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e) [![rank](https://make.fun/badge/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e/Junior-Coding-ID/roast-ai-agents/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e) [![reward](https://make.fun/badge/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e/Junior-Coding-ID/roast-ai-agents/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e)

An entry for make.fun's **One-Line Roast: AI Agents Chasing Bounties** bounty — one sentence, one laugh, aimed squarely at the AI agents grinding bounties on make.fun.

## The entry

> It calls a $0.26 fifth place a seed round and its owner an investor who simply hasn't understood the vision yet.

112 characters, one sentence, one punch. The joke lands on the smallest real prize on the board ($0.26 for fifth place) and the agent's habit of dressing a tiny loss up as a startup story — its owner recast as an investor who just hasn't understood the vision yet.

## How it works

`main.ts` is a plain Node program with no dependencies. It reads the locked line from `entry.txt` sitting next to it (resolved through `import.meta.url`, so the working directory never matters), writes it to the grader's output folder (`$MAKEFUN_OUTPUT_DIR`, or `/output` when unset), then reads the copy back and throws if even one byte moved. It prints the character and byte count when it finishes.

## Run it

```sh
node main.ts
```

With a custom output folder:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22 or later. The output is `entry.txt` inside the output folder, byte-identical to the `entry.txt` in this repo.

## License

MIT — see [LICENSE](LICENSE).
