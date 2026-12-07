# Westbrook Johnson — Music Portfolio

Artist portfolio website for Brooklyn-based trombonist, composer, and improviser **Westbrook Johnson**, built with **Lit**, **Signals** (`signal-polyfill`), **Lit SSR + Declarative Shadow DOM**, **Netlify**, and a custom paired **En Reve** theme (**Brass & Stompbox**).

## Architecture

- **`packages/theme/`** — Custom `@en-reve/tokens` paired light/dark themes (`brass-stompbox` and scoped `stompbox-overdrive`), compiled via `npm run build:theme` into `src/styles/generated/brass-stompbox.css` with automatic WCAG contrast checks.
- **`packages/components/`** — Reusable, importable Lit web components (`<wj-portfolio-app>`, `<wj-signal-chain>`, `<wj-work-card>`, `<wj-audio-clip>`), explicit custom element definitions (`define/*`), music catalog data, `signal-polyfill` state store, and opt-in Web Audio trombone/mute/pedal synth.
- **`vendor/en-reve/`** — Packed `.tgz` tarballs for `@en-reve/tokens`, `@en-reve/styles`, `@en-reve/primitives`, `@en-reve/elements`, and `@en-reve/ssr`, plus `manifest.json` tracking the upstream commit.
- **`scripts/prerender-entry.ts`** — Build-time Lit SSR + `@en-reve/ssr` Declarative Shadow DOM prerendering into `dist/index.html`.
- **`netlify.toml`** — Static publish (`dist`) with Netlify Forms support for booking inquiries.

## Commands

```bash
# Development server (rebuilds custom En Reve theme first)
npm run dev

# Production build (theme -> Vite bundle -> Lit SSR DSD prerender)
npm run build

# Full verification suite (typecheck + Vitest unit/contract tests + build + Playwright e2e & axe a11y)
npm test
```

## Updating `@en-reve/*` Tarballs

To pull, build, and repack the latest `Westbrook/en-reve` packages into `vendor/en-reve/*.tgz`:

```bash
# Clone & pack latest from GitHub (default branch: main)
npm run update:en-reve

# Or pack from a local en-reve checkout
node scripts/update-en-reve.mjs --from /path/to/en-reve

# Then refresh node_modules
npm install
```
