import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  brassStompboxPair,
  emitPortfolioThemesCSS,
  stompboxOverdrivePair,
} from '../packages/theme/src/brass-stompbox.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const outFile = join(repoRoot, 'src', 'styles', 'generated', 'brass-stompbox.css');

const diagnostics = [
  ...brassStompboxPair.light.diagnostics,
  ...brassStompboxPair.dark.diagnostics,
  ...stompboxOverdrivePair.light.diagnostics,
  ...stompboxOverdrivePair.dark.diagnostics,
];

if (diagnostics.length > 0) {
  console.error('Theme diagnostics detected:');
  for (const diag of diagnostics) {
    console.error(` - [${diag.code}] ${diag.tokens.join(' / ')}: ${diag.message}`);
  }
  process.exit(1);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, emitPortfolioThemesCSS(), 'utf8');
console.log(`Emitted custom En Reve themes -> src/styles/generated/brass-stompbox.css`);
