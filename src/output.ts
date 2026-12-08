import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { assertEntryGate } from './gate.ts';
import { assertEditorialShape } from './editorial.ts';

export function writeEntry(text: string): string {
  assertEntryGate(text);
  assertEditorialShape(text);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  const artifactPath = join(outputDir, 'entry.txt');
  writeFileSync(artifactPath, text, 'utf8');
  return artifactPath;
}
