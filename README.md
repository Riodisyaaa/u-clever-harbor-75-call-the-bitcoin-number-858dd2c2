# Call the Bitcoin number

[![Bounty](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Riodisyaaa/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard)
[![Reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/Riodisyaaa/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

[Bounty page](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

## What this is

One Bitcoin price call for **00:00 UTC on 8 December 2026**: a definite price
number plus one sentence of reasoning. The program writes the call to
`/output/entry.txt`.

## The call

> Bitcoin trades at $41,900 at 00:00 UTC on 8 December 2026. After falling
> 3.32% in 24 hours to $43,188, thin weekend liquidity and continued spot
> selling push the price through the $42,500 support level toward $41,900.

**Anchor:** Bitcoin was $43,188 on 6 December 2026 (07:49 WIB / 00:49 UTC),
down 3.32% in the previous 24 hours. The call is about 39 hours ahead of that
anchor. The reasoning is a continuation of the slide: momentum plus thin
weekend liquidity breaks the $42,500 support, landing near $41,900 — a further
~3% down, the same order of magnitude as the prior day's move, so the driver
fits the size and direction of the move it implies.

## How to run

Requires Node 22.18+ (the grader runs Node 22.23.4, which runs TypeScript
directly):

```sh
node main.ts
```

This writes `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` if set). The
output is fully deterministic: a fixed string, no clock, no network, no
randomness — running it twice produces byte-identical output.

## Files

- `main.ts` — the entrypoint; writes the forecast to `/output/entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — entry owner wallet
