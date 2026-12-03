import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  blueNoteOverdrivePair,
  blueNoteSleevePair,
  emitPortfolioThemesCSS,
} from '../packages/theme/src/blue-note-sleeve.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const outFile = join(repoRoot, 'src', 'styles', 'generated', 'blue-note-sleeve.css');

const diagnostics = [
  ...blueNoteSleevePair.light.diagnostics,
  ...blueNoteSleevePair.dark.diagnostics,
  ...blueNoteOverdrivePair.light.diagnostics,
  ...blueNoteOverdrivePair.dark.diagnostics,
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
console.log('Emitted custom Blue Note En Reve themes -> src/styles/generated/blue-note-sleeve.css');
