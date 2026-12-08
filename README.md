# One Bold Line: Crypto and AI Predictions for 2027

A node22 program that writes one falsifiable prediction about AI agents underwriting undercollateralized DeFi credit to `/output/entry.txt`.

## Entry

By Q4 2027, Aave-approved AI agents will underwrite over $1B of stablecoin loans at 75% collateralization, keeping the default rate under 2% by scoring on-chain wallet histories.

The line is built around a named adoption milestone, a dated checkpoint, three measurable market thresholds, and a causal mechanism: transparent wallet histories give AI underwriters a credit signal that only exists because the lending market is on-chain.

## Structure

- `main.ts` — entrypoint.
- `src/prediction.ts` — the single judged line.
- `src/gate.ts` — local enforcement of the 1–200 character, one-line artifact contract.
- `src/output.ts` — writes UTF-8 `entry.txt` into `MAKEFUN_OUTPUT_DIR`, falling back to `/output`.

## Verification

Run exactly in the node22 harness shape:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/kestrel-final-verify/out1 /opt/node22/bin/node main.ts
```

Fresh verification with Node v22.23.4 produced exit 0 in two independent output directories. `entry.txt` was deterministic, UTF-8, one line, 178 characters and 178 bytes, with no trailing newline.

[![make.fun · u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/verrysimatupang99/makefun-kestrel-forge-12080132/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/leaderboard?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/verrysimatupang99/makefun-kestrel-forge-12080132/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
