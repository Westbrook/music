// Always install @en-reve/ssr BEFORE importing any Lit or En Reve element definitions.
import '@en-reve/ssr/install.js';

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const { html } = await import('lit');
const { renderToString } = await import('@en-reve/ssr');
await import('../packages/components/src/define/wj-portfolio-app.ts');

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const distIndex = join(repoRoot, 'dist', 'index.html');

const templateHtml = readFileSync(distIndex, 'utf8');
const rendered = await renderToString(html`<wj-portfolio-app></wj-portfolio-app>`);

const startMarker = '<!--SSR_START-->';
const endMarker = '<!--SSR_END-->';
const startIdx = templateHtml.indexOf(startMarker);
const endIdx = templateHtml.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
  throw new Error('Could not find <!--SSR_START-->...<!--SSR_END--> markers in dist/index.html');
}

const nextHtml =
  templateHtml.slice(0, startIdx + startMarker.length) +
  rendered +
  templateHtml.slice(endIdx);

writeFileSync(distIndex, nextHtml, 'utf8');
console.log(
  `Prerendered <wj-portfolio-app> with Declarative Shadow DOM (${rendered.length} bytes) -> dist/index.html`,
);
