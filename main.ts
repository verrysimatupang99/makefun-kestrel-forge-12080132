import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const prediction = 'In 2027, an autonomous AI agent will earn a $10M USDC bounty for a $100M DeFi zero-day it discovers and proves on a mainnet fork.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), prediction, 'utf8');
