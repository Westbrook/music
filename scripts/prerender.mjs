#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const tsxBin = join(repoRoot, 'node_modules', '.bin', 'tsx');

execFileSync(tsxBin, [join(__dirname, 'prerender-entry.ts')], {
  cwd: repoRoot,
  stdio: 'inherit',
});
