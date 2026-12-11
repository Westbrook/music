import { LitElement, css, html } from 'lit';
import {
  ALL_LIVE_CLIPS,
  ARTIST_BIO_FULL,
  BIO_SIGNAL_BLOCKS,
  HARDWARE_RIG,
  MUSIC_EXTERNAL_LINKS,
  type AudioClipRef,
  type MuteId,
  type PedalId,
} from './data/catalog.js';
import {
  createAudioManager,
  type CentralAudioManager,
} from './audio/audio-manager.js';
import {
  MOOD_OPTIONS,
  createPortfolioStore,
  type AppearanceMode,
  type BioViewMode,
  type MoodId,
  type PortfolioStore,
} from './state/portfolio-state.js';
import { UnityDotsController } from './motion/unity-dots-controller.js';
import { iconArrowUp, iconArrowUpRight } from './icons.js';

const STORAGE_KEY = 'color-scheme';
const MOOD_STORAGE_KEY = 'wj-mood';
const CONTACT_EMAIL = 'kwjtrio@gmail.com';

export class WjPortfolioApp extends LitElement {
  private readonly store: PortfolioStore = createPortfolioStore();
  private readonly audio: CentralAudioManager = createAudioManager();
  private readonly unityDots = new UnityDotsController();
  private unsubscribeAudio: (() => void) | null = null;
  private storageListener: ((e: StorageEvent) => void) | null = null;
  private colorSchemeQuery: MediaQueryList | null = null;
  private colorSchemeListener: ((e: MediaQueryListEvent) => void) | null = null;
  private globalKeydownListener: ((e: KeyboardEvent) => void) | null = null;
  private contactSubmitted = false;
  private contactMailtoHref = '';
  private appearanceMenuOpen = false;
  private dotsPaused = false;
  private dotsReady = false;
  private systemPrefersDark = false;

  static properties = {
    contactSubmitted: { type: Boolean, state: true },
    contactMailtoHref: { type: String, state: true },
    appearanceMenuOpen: { type: Boolean, state: true },
    dotsPaused: { type: Boolean, state: true },
    dotsReady: { type: Boolean, state: true },
    systemPrefersDark: { type: Boolean, state: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--en-color-text);
      background: var(--en-color-canvas);
      min-height: 100dvh;
    }

    .skip-link {
      position: absolute;
      inset-block-start: -999px;
      inset-inline-start: 1rem;
      z-index: 100;
      padding: 0.5rem 0.875rem;
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      text-decoration: none;
      font-weight: 700;
    }

    .skip-link:focus {
      inset-block-start: 1rem;
    }

    .shell {
      max-width: 74rem;
      margin-inline: auto;
      padding-inline: clamp(1rem, 3vw, 2.25rem);
    }

    header.site-header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--en-color-canvas) 94%, transparent);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--en-color-line);
    }

    .header-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      padding-block: 0.65rem;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      color: var(--en-color-text);
    }

    .brand-name {
      font-family: var(--en-font-heading-small-family);
      font-weight: 800;
      font-size: 1.1875rem;
      letter-spacing: 0.02em;
      text-transform: uppercase;
    }

    .nav-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--en-space-4, 1rem);
      margin-inline-start: auto;
    }

    @media (max-width: 720px) {
      .header-inner {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        column-gap: 0.75rem;
        row-gap: 0.45rem;
        padding-block: 0.5rem 0.45rem;
      }

      .nav-links {
        grid-column: 1 / -1;
        order: 3;
        margin-inline-start: calc(-1 * clamp(1rem, 3vw, 2.25rem));
        margin-inline-end: calc(-1 * clamp(1rem, 3vw, 2.25rem));
        padding-inline: clamp(1rem, 3vw, 2.25rem);
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        white-space: nowrap;
        gap: 1rem;
        padding-top: 0.45rem;
        border-top: 1px solid var(--en-color-line);
      }

      .nav-links::-webkit-scrollbar {
        display: none;
      }
    }

    .appearance-control {
      position: relative;
    }

    .appearance-trigger {
      anchor-name: --appearance-trigger;
    }

    .appearance-popover {
      position-anchor: --appearance-trigger;
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      color: var(--en-color-text);
      padding: 0.85rem;
      max-width: calc(100vw - 1.5rem);
      box-sizing: border-box;
      overscroll-behavior: contain;
      transform-origin: top right;
      @media (prefers-reduced-motion: no-preference) {
        transition:
          opacity 150ms var(--wj-ease-out, ease-out),
          transform 150ms var(--wj-ease-out, ease-out),
          display 150ms allow-discrete,
          overlay 150ms allow-discrete;
      }
    }

    .appearance-popover:popover-open {
      display: grid;
      gap: 0.85rem;
      opacity: 1;
      transform: scale(1) translateY(0);

      @starting-style {
        opacity: 0;
        transform: scale(0.95) translateY(-4px);
      }
    }

    @supports (position-area: block-end) {
      .appearance-popover {
        inset: auto;
        margin: 0.5rem 0 0 0;
        position-area: block-end span-inline-start;
        position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
      }
    }

    .mood-picker {
      display: grid;
      gap: 0.55rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    .mood-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .mood-label {
      font-family: var(--en-font-heading-small-family);
      font-size: 0.8125rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .mood-swatches {
      display: grid;
      grid-template-columns: repeat(6, 2.5rem);
      justify-content: space-between;
      gap: 0.5rem;
    }

    .mood-swatch {
      appearance: none;
      width: 2.5rem;
      height: 2.5rem;
      padding: 0;
      border: 2px solid var(--en-color-line);
      cursor: pointer;
      position: relative;
      transition:
        border-color 140ms var(--wj-ease-out, ease-out),
        transform 120ms var(--wj-ease-out, ease-out);
    }

    .mood-swatch:active {
      transform: scale(0.95);
    }

    .mood-swatch:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 2px;
    }

    .mood-swatch[aria-pressed='true'] {
      border-color: var(--en-color-text);
    }

    .mood-swatch[aria-pressed='true']::after {
      content: '';
      position: absolute;
      inset: 5px;
      border: 2px solid var(--en-color-on-action);
    }

    #about en-segmented-control::part(options) {
      background: transparent;
      border: none;
      padding: 0.25rem 0;
      gap: 0.45rem;
      overflow: visible;
    }

    #about en-segmented-control::part(option) {
      background: transparent;
      border: none;
      border-bottom: 2px solid var(--en-color-line);
      color: var(--en-color-text);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      transition:
        background-color 150ms var(--wj-ease-out, ease-out),
        color 150ms var(--wj-ease-out, ease-out),
        border-color 150ms var(--wj-ease-out, ease-out),
        transform 120ms var(--wj-ease-out, ease-out);
    }

    #about en-segmented-control::part(option):active {
      transform: scale(0.97);
    }

    #about en-segmented-control::part(option-selected) {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-bottom-color: var(--en-color-action);
    }

    main {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: clamp(3.5rem, 7vw, 5.5rem);
      padding-block: 0 clamp(4rem, 7vw, 6rem);
    }

    main > section {
      min-width: 0;
      scroll-margin-top: 5rem;
    }

    .poster-hero {
      position: relative;
      display: grid;
      gap: 0;
      border-bottom: 2px solid var(--en-color-text);
      padding-bottom: clamp(1.75rem, 3.5vw, 2.75rem);
    }

    .poster-upper {
      position: relative;
      overflow: hidden;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      gap: 1.5rem;
      padding-top: clamp(2rem, 5vw, 4.25rem);
      padding-bottom: clamp(1.25rem, 2.5vw, 2rem);
    }

    @media (max-width: 720px) {
      .poster-upper {
        grid-template-columns: 1fr;
        row-gap: clamp(2.5rem, 7vw, 3.5rem);
      }
    }

    .poster-stamps {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      align-self: end;
      justify-self: end;
      gap: 0.55rem;
    }

    /* Delicate Out to Lunch! / Unity catalog badge */
    .bn-emblem {
      display: grid;
      justify-items: end;
      gap: 0.2rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.6875rem;
      letter-spacing: 0.08em;
      color: var(--en-color-text-muted);
    }

    .bn-stereo-box {
      border: 1px solid var(--en-color-text-muted);
      padding: 0.1rem 0.4rem;
      font-weight: 600;
    }

    .bn-oval-row {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }

    .bn-oval {
      border: 1px solid var(--en-color-text-muted);
      border-radius: 9999px;
      padding: 0.1rem 0.5rem;
      font-weight: 600;
    }

    .dots-motion-btn {
      position: relative;
      appearance: none;
      min-inline-size: 6.75rem;
      background: var(--en-color-canvas);
      border: 1px solid var(--en-color-boundary);
      color: var(--en-color-text-muted);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.65rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 0.25rem 0.5rem;
      cursor: pointer;
      transition:
        color 140ms var(--wj-ease-out, ease-out),
        border-color 140ms var(--wj-ease-out, ease-out),
        transform 120ms var(--wj-ease-out, ease-out);
    }

    .dots-motion-btn::before {
      content: '';
      position: absolute;
      inset: -10px;
    }

    .dots-motion-btn:active {
      transform: scale(0.96);
    }

    .dots-motion-btn:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 2px;
    }

    @media (hover: hover) and (pointer: fine) {
      .dots-motion-btn:hover {
        color: var(--en-color-text);
        border-color: var(--en-color-text);
      }
    }

    /* Unity + Cafe Bohemia + Destination... Out! monumental stacked typography */
    .monumental-lockup {
      position: relative;
      z-index: 1;
      display: grid;
      gap: 0.15rem;
      pointer-events: none;
    }

    .poster-hero h1 {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(4.25rem, 12.5vw, 9.75rem);
      line-height: 0.82;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      text-wrap: balance;
      color: var(--en-color-text);
      pointer-events: auto;
    }

    .poster-first,
    .poster-surname {
      display: block;
      width: fit-content;
      text-box: trim-both cap alphabetic;
    }

    .poster-surname {
      color: var(--en-color-action);
      margin-top: 0.08em;
    }

    /* Unity's 4 kinetic circles bouncing within .poster-upper whitespace */
    .unity-dots {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0;
      transition: opacity 240ms var(--wj-ease-out, ease-out);
    }

    .unity-dots[data-ready='true'] {
      opacity: 1;
    }

    .unity-dot {
      position: absolute;
      top: 0;
      left: 0;
      width: clamp(1.15rem, 2.6vw, 2.25rem);
      height: clamp(1.15rem, 2.6vw, 2.25rem);
      border-radius: 9999px;
      background: var(--en-color-action);
      will-change: transform;
    }

    /* Out to Lunch! pipe-separated condensed credit strip */
    .credit-strip {
      padding-block: 0.6rem;
      border-top: 1px solid var(--en-color-text);
      border-bottom: 1px solid var(--en-color-text);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: clamp(0.9375rem, 1.8vw, 1.25rem);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--en-color-text);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 1rem;
    }

    .credit-sep {
      color: var(--en-color-action);
      font-weight: 400;
    }

    /* Wide heavy 'OUT TO LUNCH!' contrast bar + cyan editorial strip */
    .hero-bottom-band {
      margin-top: 1.25rem;
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
      gap: 1.5rem;
      align-items: center;
    }

    @media (max-width: 780px) {
      .hero-bottom-band {
        grid-template-columns: 1fr;
      }
    }

    .wide-motto {
      width: min-content;
      transform: rotate(-11deg);
      transform-origin: center;
      text-align: center;
      margin: 0 auto;
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(2.25rem, 5vw, 3.75rem);
      line-height: 0.9;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .hero-cta-col {
      display: grid;
      gap: 0.875rem;
      justify-items: start;
    }

    .hero-lead {
      margin: 0;
      font-size: 1rem;
      line-height: 1.55;
      text-wrap: pretty;
      color: var(--en-color-text-muted);
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .cta-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      min-height: 2.5rem;
      padding: 0.5rem 1rem;
      font-family: var(--en-font-ui-family, inherit);
      font-size: 0.9375rem;
      font-weight: 600;
      text-decoration: none;
      border: 1px solid var(--en-color-line);
      background: var(--en-color-surface);
      color: var(--en-color-text);
      transition:
        background-color 140ms var(--wj-ease-out, ease-out),
        color 140ms var(--wj-ease-out, ease-out),
        border-color 140ms var(--wj-ease-out, ease-out),
        transform 120ms var(--wj-ease-out, ease-out);
    }

    .cta-link[data-variant='primary'] {
      background: var(--en-color-action);
      border-color: var(--en-color-action);
      color: var(--en-color-on-action);
    }

    .cta-link[data-size='small'] {
      min-height: 2.125rem;
      padding: 0.35rem 0.75rem;
      font-size: 0.8125rem;
    }

    .cta-link:active {
      transform: scale(0.97);
    }

    .cta-link:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 2px;
    }

    @media (hover: hover) and (pointer: fine) {
      .cta-link:hover {
        border-color: var(--en-color-text);
        background: var(--en-color-surface-subtle);
      }

      .cta-link[data-variant='primary']:hover {
        background: var(--en-color-action);
        filter: brightness(1.06);
      }
    }

    .inline-icon-label {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }

    /* Section Headers — Zero Eyebrows, Bold Condensed Poster Rules */
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      margin-bottom: var(--en-space-5, 1.25rem);
      padding-bottom: 0.65rem;
      border-bottom: 2px solid var(--en-color-text);
    }

    h2 {
      margin: 0;
      font-family: var(--en-font-heading-medium-family);
      font-weight: 800;
      font-size: clamp(2rem, 4.5vw, 3.25rem);
      line-height: 0.92;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      text-wrap: balance;
      color: var(--en-color-text);
    }

    /* Hardware Modernist 3-Column Print Sheet with CSS subgrid aligned headers */
    .hardware-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      grid-template-rows: auto 1fr;
      border: 1px solid var(--en-color-line);
      background: var(--en-color-line);
      column-gap: 1px;
      row-gap: 0;
    }

    .hardware-card {
      background: var(--en-color-surface);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      grid-row: span 2;
      grid-template-rows: subgrid;
      row-gap: var(--en-space-4, 1rem);
    }

    @media (max-width: 820px) {
      .hardware-grid {
        grid-template-columns: 1fr;
        grid-template-rows: none;
        row-gap: 1px;
      }

      .hardware-card {
        grid-row: auto;
        grid-template-rows: auto 1fr;
      }
    }

    .hardware-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 0.75rem;
      padding-bottom: 0.625rem;
      border-bottom: 2px solid var(--en-color-text);
    }

    .hardware-head h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.5rem;
      text-transform: uppercase;
      line-height: 1;
    }

    .hardware-code {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--en-color-action-text);
    }

    .hardware-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 1rem;
    }

    .hardware-item-name {
      margin: 0;
      font-weight: 700;
      font-size: 1.0625rem;
      color: var(--en-color-text);
    }

    .hardware-item-note {
      margin: 0.2rem 0 0;
      font-size: 0.875rem;
      line-height: 1.5;
      color: var(--en-color-text-muted);
    }

    /* Asymmetric Editorial Bio & Practice Spread */
    .bio-prose {
      margin: 0;
      max-width: 66ch;
      font-size: 1.0625rem;
      line-height: 1.72;
      color: var(--en-color-text);
    }

    .signal-blocks {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
      gap: var(--en-space-3, 0.75rem);
    }

    .signal-block {
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-4, 1rem);
    }

    .signal-block-label {
      margin: 0 0 0.375rem;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.125rem;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .signal-block-value {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.5;
      color: var(--en-color-text);
    }

    .practice-grid {
      margin-top: var(--en-space-6, 1.5rem);
      display: grid;
      grid-template-columns: minmax(0, 0.58fr) minmax(16.5rem, 0.42fr);
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      align-items: stretch;
    }

    @media (max-width: 860px) {
      .practice-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .notation-col {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: clamp(1.25rem, 3vw, 2rem);
    }

    .practice-accent-bar {
      height: 0.75rem;
      background: var(--en-color-action);
      width: 100%;
    }

    .notation-head {
      display: grid;
      gap: 0.45rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    .notation-kicker {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .notation-col h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 800;
      font-size: clamp(1.65rem, 2.8vw, 2.15rem);
      text-transform: uppercase;
      line-height: 0.96;
      letter-spacing: -0.01em;
      color: var(--en-color-text);
    }

    .notation-col p {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.62;
      color: var(--en-color-text);
    }

    .notation-score-plate {
      background: #ffffff;
      color: #111214;
      border: 1px solid var(--en-color-line);
      padding: 0.65rem 0.75rem 0.5rem;
      overflow-x: auto;
    }

    .notation-score-plate music-staff {
      display: block;
      width: 100%;
    }

    .notation-diagram {
      margin-top: auto;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.7rem;
      font-weight: 600;
      line-height: 1.35;
      text-align: center;
      color: var(--en-color-text);
    }

    .notation-diagram span {
      padding: 0.6rem 0.4rem;
      display: grid;
      place-items: center;
    }

    .notation-diagram span + span {
      border-inline-start: 1px solid var(--en-color-line);
    }

    .notation-diagram .diagram-pivot {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      font-weight: 700;
    }

    .practice-notes-col {
      padding: clamp(1.25rem, 3vw, 1.75rem);
      display: grid;
      align-content: start;
      gap: 1.15rem;
      border-inline-end: 1px solid var(--en-color-line);
    }

    @media (max-width: 860px) {
      .practice-notes-col {
        border-inline-end: none;
        border-bottom: 2px solid var(--en-color-text);
      }
    }

    .practice-notes-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    .practice-notes-label {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--en-color-text-muted);
    }

    .practice-notes-col en-accordion-item p {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.62;
      color: var(--en-color-text);
    }

    footer.site-footer {
      border-top: 2px solid var(--en-color-text);
      background: var(--en-color-surface);
      padding-block: clamp(2rem, 4vw, 3rem);
    }

    .footer-inner {
      display: grid;
      gap: var(--en-space-5, 1.25rem);
    }

    .footer-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-4, 1rem);
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--en-space-4, 1rem);
    }

    .footer-meta {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
    }

    .drawer-stack {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }

    .drawer-prose {
      margin: 0;
      line-height: 1.6;
      text-wrap: pretty;
    }

    form.contact-form {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.unsubscribeAudio = this.audio.subscribe(() => {
      this.unityDots.setPlaying(this.audio.snapshot.get().isPlaying);
      this.requestUpdate();
    });
    if (typeof window !== 'undefined') {
      this.colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.systemPrefersDark = this.colorSchemeQuery.matches;
      this.colorSchemeListener = (event: MediaQueryListEvent) => {
        this.systemPrefersDark = event.matches;
        this.syncThemeColorMeta();
        this.requestUpdate();
      };
      this.colorSchemeQuery.addEventListener('change', this.colorSchemeListener);

      this.syncInitialAppearance();
      this.hydrateUrlState();

      this.storageListener = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY || event.key === MOOD_STORAGE_KEY) {
          this.syncInitialAppearance();
        }
      };
      window.addEventListener('storage', this.storageListener);

      this.globalKeydownListener = (event: KeyboardEvent) => {
        if (event.code !== 'Space' || event.metaKey || event.ctrlKey || event.altKey) return;
        if (!this.audio.snapshot.get().activeTrack) return;
        const path = event.composedPath();
        const inInteractive = path.some(
          (node) =>
            node instanceof HTMLElement &&
            /^(INPUT|TEXTAREA|SELECT|BUTTON|A|EN-BUTTON|EN-LINK|EN-TEXT-FIELD|EN-TEXTAREA|EN-SLIDER|EN-SEGMENTED-ITEM)$/.test(
              node.tagName,
            ),
        );
        if (inInteractive) return;
        event.preventDefault();
        void this.audio.togglePlayPause();
      };
      window.addEventListener('keydown', this.globalKeydownListener);
    }
  }

  override firstUpdated(): void {
    if (typeof window === 'undefined') return;
    const posterUpper = this.renderRoot.querySelector<HTMLElement>('.poster-upper');
    const dots = Array.from(this.renderRoot.querySelectorAll<HTMLElement>('.unity-dot'));
    const obstacles = Array.from(
      this.renderRoot.querySelectorAll<HTMLElement>(
        '.poster-first, .poster-surname, .dots-motion-btn, .bn-stereo-box, .bn-oval-row',
      ),
    );
    if (posterUpper && dots.length > 0) {
      this.unityDots.attach(posterUpper, dots, obstacles);
      this.dotsReady = true;
      if (typeof document !== 'undefined' && document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          this.unityDots.measure(false);
        });
      }
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unityDots.detach();
    this.unsubscribeAudio?.();
    this.unsubscribeAudio = null;
    this.audio.dispose();
    if (this.colorSchemeQuery && this.colorSchemeListener) {
      this.colorSchemeQuery.removeEventListener('change', this.colorSchemeListener);
      this.colorSchemeQuery = null;
      this.colorSchemeListener = null;
    }
    if (typeof window !== 'undefined' && this.storageListener) {
      window.removeEventListener('storage', this.storageListener);
      this.storageListener = null;
    }
    if (typeof window !== 'undefined' && this.globalKeydownListener) {
      window.removeEventListener('keydown', this.globalKeydownListener);
      this.globalKeydownListener = null;
    }
  }

  private toggleDotsMotion(): void {
    this.dotsPaused = !this.dotsPaused;
    this.unityDots.setPaused(this.dotsPaused);
  }

  private syncThemeColorMeta(): void {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    const canvas = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue('--en-color-canvas')
      .trim();
    if (canvas) {
      meta.content = canvas;
    }
  }

  private hydrateUrlState(): void {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const workId = params.get('work');
    if (workId && this.store.filteredWorks.get().some((w) => w.id === workId)) {
      this.store.selectedWorkId.set(workId);
    }
    const mute = params.get('mute') as MuteId | null;
    if (mute && ['open-bell', 'harmon', 'plunger', 'cd-r', 'chicago-stinger'].includes(mute)) {
      this.store.muteId.set(mute);
    }
    const pedal = params.get('pedal') as PedalId | null;
    if (pedal && ['bypass', 'boss-me-50', 'particle-1'].includes(pedal)) {
      this.store.pedalId.set(pedal);
    }
    const pos = Number(params.get('pos'));
    if (Number.isInteger(pos) && pos >= 1 && pos <= 7) {
      this.store.slidePosition.set(pos);
    }
  }

  private syncUrlState(): void {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      const selected = this.store.selectedWork.get();
      if (selected && selected.id !== this.store.filteredWorks.get()[0]?.id) {
        url.searchParams.set('work', selected.id);
      } else {
        url.searchParams.delete('work');
      }
      const mute = this.store.muteId.get();
      if (mute !== 'open-bell') url.searchParams.set('mute', mute);
      else url.searchParams.delete('mute');

      const pedal = this.store.pedalId.get();
      if (pedal !== 'bypass') url.searchParams.set('pedal', pedal);
      else url.searchParams.delete('pedal');

      const pos = this.store.slidePosition.get();
      if (pos !== 1) url.searchParams.set('pos', String(pos));
      else url.searchParams.delete('pos');

      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore restricted history contexts.
    }
  }

  private syncInitialAppearance(): void {
    let stored: string | null = null;
    let storedMood: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
      storedMood = window.localStorage.getItem(MOOD_STORAGE_KEY);
    } catch {
      stored = null;
      storedMood = null;
    }
    const next: AppearanceMode =
      stored === 'light' || stored === 'dark' ? stored : 'auto';
    this.store.appearance.set(next);
    this.applyDocumentAppearance(next);

    const prePaintMood =
      typeof document !== 'undefined'
        ? document.documentElement.getAttribute('data-wj-mood')
        : null;
    const matchedMood =
      MOOD_OPTIONS.find((m) => m.id === storedMood) ??
      MOOD_OPTIONS.find((m) => m.id === prePaintMood);
    const chosenMood: MoodId = matchedMood
      ? matchedMood.id
      : MOOD_OPTIONS[Math.floor(Math.random() * MOOD_OPTIONS.length)].id;
    this.store.mood.set(chosenMood);
    this.applyDocumentMood(chosenMood);
    this.requestUpdate();
  }

  private applyDocumentAppearance(mode: AppearanceMode): void {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-en-appearance', mode);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = mode === 'auto' ? 'light dark' : mode;
    }
    requestAnimationFrame(() => this.syncThemeColorMeta());
  }

  private applyDocumentMood(moodId: MoodId): void {
    if (typeof document === 'undefined') return;
    const option = MOOD_OPTIONS.find((m) => m.id === moodId) ?? MOOD_OPTIONS[0];
    document.documentElement.setAttribute('data-en-theme', option.themeName);
    document.documentElement.setAttribute('data-wj-mood', option.id);
    requestAnimationFrame(() => this.syncThemeColorMeta());
  }

  private handleSelectMood(moodId: MoodId): void {
    this.store.mood.set(moodId);
    this.applyDocumentMood(moodId);
    try {
      window.localStorage.setItem(MOOD_STORAGE_KEY, moodId);
    } catch {
      // Storage unavailable; mood still applied in-session.
    }
    this.requestUpdate();
  }

  private handleRandomMood(): void {
    const current = this.store.mood.get();
    const candidates = MOOD_OPTIONS.filter((m) => m.id !== current);
    const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? MOOD_OPTIONS[0];
    this.store.mood.set(pick.id);
    this.applyDocumentMood(pick.id);
    try {
      window.localStorage.removeItem(MOOD_STORAGE_KEY);
    } catch {
      // Storage unavailable.
    }
    this.requestUpdate();
  }

  private readChangeValue(event: Event): string | undefined {
    const custom = event as CustomEvent<{ proposed?: string; value?: string }>;
    return (
      custom.detail?.proposed ??
      custom.detail?.value ??
      (event.target as HTMLElement & { value?: string }).value
    );
  }

  private handleAppearanceChange(event: Event): void {
    const raw = this.readChangeValue(event);
    if (raw !== 'auto' && raw !== 'light' && raw !== 'dark') return;
    this.store.appearance.set(raw);
    this.applyDocumentAppearance(raw);
    try {
      if (raw === 'auto') {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, raw);
      }
    } catch {
      // Storage unavailable; appearance still applied in-session.
    }
    this.requestUpdate();
  }

  private buildSynthSubtitle(): string {
    const mute = this.store.currentMute.get();
    const pedal = this.store.currentPedal.get();
    return `${mute.label} → ${pedal.label} · ${this.store.slideNoteLabel.get()}`;
  }

  private handleMuteChange(event: CustomEvent<{ mute: MuteId }>): void {
    this.store.muteId.set(event.detail.mute);
    this.audio.refreshHeldSynth(
      event.detail.mute,
      this.store.pedalId.get(),
      this.store.slidePosition.get(),
      this.buildSynthSubtitle(),
    );
    this.syncUrlState();
    this.requestUpdate();
  }

  private handlePedalChange(event: CustomEvent<{ pedal: PedalId }>): void {
    this.store.pedalId.set(event.detail.pedal);
    this.audio.refreshHeldSynth(
      this.store.muteId.get(),
      event.detail.pedal,
      this.store.slidePosition.get(),
      this.buildSynthSubtitle(),
    );
    this.syncUrlState();
    this.requestUpdate();
  }

  private handleSlideChange(event: CustomEvent<{ position: number }>): void {
    this.store.slidePosition.set(event.detail.position);
    this.audio.updateSynthSlide(event.detail.position, this.buildSynthSubtitle());
    this.syncUrlState();
    this.requestUpdate();
  }

  private handlePlaySynth(
    event: CustomEvent<{ mute: MuteId; pedal: PedalId; slidePosition: number }>,
  ): void {
    this.audio.playSynth(
      event.detail.mute,
      event.detail.pedal,
      event.detail.slidePosition,
      this.buildSynthSubtitle(),
    );
  }

  private handleHoldSynth(
    event: CustomEvent<{ mute: MuteId; pedal: PedalId; slidePosition: number }>,
  ): void {
    this.audio.toggleHoldSynth(
      event.detail.mute,
      event.detail.pedal,
      event.detail.slidePosition,
      this.buildSynthSubtitle(),
    );
  }

  private handlePlayClip(event: CustomEvent<{ clip: AudioClipRef }>): void {
    void this.audio.playClip(event.detail.clip);
  }

  private handleSpinDefault(): void {
    const first = ALL_LIVE_CLIPS[0];
    if (first) {
      void this.audio.playClip(first);
    }
  }

  private handleBioViewChange(event: Event): void {
    const raw = this.readChangeValue(event);
    if (raw !== 'full' && raw !== 'deconstructed') return;
    this.store.bioView.set(raw as BioViewMode);
    this.requestUpdate();
  }

  private handleSelectWork(event: CustomEvent<{ workId: string }>): void {
    this.store.selectedWorkId.set(event.detail.workId);
    this.syncUrlState();
    this.requestUpdate();
  }

  private openContactDrawer(): void {
    this.contactSubmitted = false;
    this.contactMailtoHref = '';
    this.store.contactOpen.set(true);
    this.requestUpdate();
  }

  private closeContactDrawer(): void {
    this.store.contactOpen.set(false);
    this.requestUpdate();
  }

  private triggerContactSubmit(): void {
    const form = this.renderRoot.querySelector<HTMLFormElement>('#booking-form');
    if (!form) return;
    if (typeof form.requestSubmit === 'function') {
      form.requestSubmit();
    } else {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
  }

  private handleContactDrawerChange(event: Event): void {
    const custom = event as CustomEvent<{ proposed?: boolean; open?: boolean }>;
    const nextOpen = custom.detail?.proposed ?? custom.detail?.open;
    if (nextOpen === false) {
      this.store.contactOpen.set(false);
      this.requestUpdate();
    }
  }

  private handleContactSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const fields = Array.from(
      form.querySelectorAll<HTMLElement & { name?: string; value?: string }>(
        'en-text-field, en-textarea',
      ),
    );

    for (const field of fields) {
      const nativeControl = field.shadowRoot?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        'input, textarea',
      );
      if (nativeControl && !nativeControl.reportValidity()) {
        return;
      }
    }

    const values = new Map<string, string>();
    for (const field of fields) {
      const name = field.getAttribute('name') ?? field.name;
      if (name) {
        values.set(name, String(field.value ?? '').trim());
      }
    }

    const senderName = values.get('name') ?? '';
    const subject = values.get('subject') || 'Booking / Music Inquiry';
    const message = values.get('message') ?? '';
    const bodyText = senderName ? `${message}\n\n— ${senderName}` : message;

    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    this.contactMailtoHref = mailtoHref;
    this.contactSubmitted = true;

    if (typeof document !== 'undefined') {
      const anchor = document.createElement('a');
      anchor.href = mailtoHref;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }

    form.reset();
    this.requestUpdate();
  }

  private scrollToSection(id: string): void {
    const target = this.renderRoot.querySelector(`#${id}`);
    if (!target) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }

  private handleAnchorClick(event: Event, id: string): void {
    if (
      event instanceof MouseEvent &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    ) {
      return;
    }
    event.preventDefault();
    this.scrollToSection(id);
    if (typeof window !== 'undefined') {
      try {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${id}`);
      } catch {
        // Ignore history restrictions.
      }
    }
  }

  private toggleAppearanceMenu(): void {
    const panel = this.renderRoot.querySelector<HTMLElement>('#appearance-panel');
    if (panel && typeof panel.togglePopover === 'function') {
      panel.togglePopover();
    } else {
      this.appearanceMenuOpen = !this.appearanceMenuOpen;
    }
  }

  private handleAppearanceToggle(event: Event): void {
    const toggle = event as ToggleEvent;
    this.appearanceMenuOpen = toggle.newState === 'open';
  }

  override render() {
    const filteredWorks = this.store.filteredWorks.get();
    const selectedWork = this.store.selectedWork.get();
    const bioView = this.store.bioView.get();
    const appearance = this.store.appearance.get();
    const mood = this.store.mood.get();
    const moodThemeName = this.store.moodThemeName.get();
    const audioSnap = this.audio.snapshot.get();
    const synthPlaying = audioSnap.activeTrack?.kind === 'synth' && audioSnap.isPlaying;
    const synthHeld = synthPlaying && audioSnap.synthSustained;

    return html`
      <header class="site-header">
        <a
          class="skip-link"
          href="#main-content"
          @click=${(e: Event) => this.handleAnchorClick(e, 'main-content')}
        >
          Skip to content
        </a>
        <div class="shell header-inner">
          <a
            class="brand"
            href="#top"
            @click=${(e: Event) => this.handleAnchorClick(e, 'top')}
          >
            <span class="brand-name">Westbrook Johnson</span>
          </a>

          <nav class="nav-links" aria-label="Primary">
            <en-link
              href="#bench"
              size="small"
              @click=${(e: Event) => this.handleAnchorClick(e, 'bench')}
            >
              Soundcheck
            </en-link>
            <en-link
              href="#listen"
              size="small"
              @click=${(e: Event) => this.handleAnchorClick(e, 'listen')}
            >
              Works
            </en-link>
            <en-link
              href="#rig"
              size="small"
              @click=${(e: Event) => this.handleAnchorClick(e, 'rig')}
            >
              Hardware
            </en-link>
            <en-link
              href="#about"
              size="small"
              @click=${(e: Event) => this.handleAnchorClick(e, 'about')}
            >
              Bio &amp; Scores
            </en-link>
            <en-link
              href="#connect"
              size="small"
              @click=${(e: Event) => this.handleAnchorClick(e, 'connect')}
            >
              Connect
            </en-link>
          </nav>

          <div class="appearance-control">
            <en-button
              class="appearance-trigger"
              size="small"
              variant="secondary"
              aria-expanded=${this.appearanceMenuOpen ? 'true' : 'false'}
              aria-controls="appearance-panel"
              @click=${this.toggleAppearanceMenu}
            >
              Appearance
            </en-button>

            <div
              id="appearance-panel"
              popover="auto"
              class="appearance-popover"
              @toggle=${this.handleAppearanceToggle}
            >
              <en-segmented-control
                size="small"
                label="Color appearance"
                .value=${appearance}
                @en-change=${(e: Event) => {
                  this.handleAppearanceChange(e);
                }}
              >
                <en-segmented-item value="auto" label="Auto">Auto</en-segmented-item>
                <en-segmented-item value="light" label="Daylight">Daylight</en-segmented-item>
                <en-segmented-item value="dark" label="Midnight">Midnight</en-segmented-item>
              </en-segmented-control>

              <div class="mood-picker" role="group" aria-label="Mood picker">
                <div class="mood-header">
                  <span class="mood-label">Mood</span>
                  <en-button
                    size="small"
                    variant="secondary"
                    @click=${this.handleRandomMood}
                  >
                    Random
                  </en-button>
                </div>
                <div class="mood-swatches">
                  ${MOOD_OPTIONS.map(
                    (option) => html`
                      <button
                        type="button"
                        class="mood-swatch"
                        style=${`background: ${option.swatchHex};`}
                        aria-label=${option.label}
                        title=${option.label}
                        aria-pressed=${mood === option.id ? 'true' : 'false'}
                        @click=${() => this.handleSelectMood(option.id)}
                      ></button>
                    `,
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" class="shell">
        <section id="top" class="poster-hero" aria-labelledby="hero-heading">
          <div class="poster-upper">
            <div
              class="unity-dots"
              data-ready=${this.dotsReady ? 'true' : 'false'}
              data-playing=${audioSnap.isPlaying ? 'true' : 'false'}
              data-paused=${this.dotsPaused ? 'true' : 'false'}
              aria-hidden="true"
            >
              <span class="unity-dot"></span>
              <span class="unity-dot"></span>
              <span class="unity-dot"></span>
              <span class="unity-dot"></span>
            </div>

            <div class="monumental-lockup">
              <h1 id="hero-heading">
                <span class="poster-first">WESTBROOK</span>
                <span class="poster-surname">JOHNSON</span>
              </h1>
            </div>

            <div class="poster-stamps">
              <button
                type="button"
                class="dots-motion-btn"
                @click=${this.toggleDotsMotion}
              >
                ${this.dotsPaused ? 'Play Dots' : 'Pause Dots'}
              </button>
              <div class="bn-emblem" aria-hidden="true">
                <div class="bn-oval-row">
                  <span class="bn-oval">2006</span>
                  <span>TROMBONE</span>
                </div>
                <span class="bn-stereo-box">STEREO · BROOKLYN</span>
              </div>
            </div>
          </div>

          <div class="credit-strip" aria-label="Instrument and rig credits">
            <span>KING 2B TROMBONE</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>GIDDINGS CHUBASCO</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>HARMON · PLUNGER · CD-R · CHICAGO STINGER</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>BOSS ME-50</span>
            <span class="credit-sep" aria-hidden="true">|</span>
            <span>RED PANDA PARTICLE 1</span>
          </div>

          <div class="hero-bottom-band">
            <p class="wide-motto">TONE BY TONE!</p>
            <div class="hero-cta-col">
              <p class="hero-lead">
                Deconstructing the trombone with traditional &amp; improvised mutes, guitar
                effects pedals, written scores, and unrepeatable Brooklyn ensemble improvisation.
              </p>
              <div class="hero-actions">
                <a
                  class="cta-link"
                  data-variant="primary"
                  href="#listen"
                  @click=${(e: Event) => this.handleAnchorClick(e, 'listen')}
                >
                  Spin Recordings
                </a>
                <a
                  class="cta-link"
                  href="#bench"
                  @click=${(e: Event) => this.handleAnchorClick(e, 'bench')}
                >
                  Try the Mute Bench
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="bench" aria-labelledby="bench-heading">
          <div class="section-head">
            <h2 id="bench-heading">Soundcheck Bench</h2>
            <en-badge variant="accent">King 2B · Live DSP</en-badge>
          </div>

          <wj-signal-chain
            .mute=${this.store.muteId.get()}
            .pedal=${this.store.pedalId.get()}
            .slidePosition=${this.store.slidePosition.get()}
            .slideNoteLabel=${this.store.slideNoteLabel.get()}
            .synthPlaying=${synthPlaying}
            .synthHeld=${synthHeld}
            .pageTheme=${moodThemeName}
            .readWaveform=${(buf: Uint8Array<ArrayBuffer>) => this.audio.readSynthWaveform(buf)}
            @wj-mute-change=${this.handleMuteChange}
            @wj-pedal-change=${this.handlePedalChange}
            @wj-slide-change=${this.handleSlideChange}
            @wj-play-synth=${this.handlePlaySynth}
            @wj-hold-synth=${this.handleHoldSynth}
          ></wj-signal-chain>
        </section>

        <section id="listen" aria-labelledby="listen-heading">
          <div class="section-head">
            <h2 id="listen-heading">Recorded &amp; Live Works</h2>
          </div>

          <wj-liner-sheet
            .works=${filteredWorks}
            .selectedWork=${selectedWork}
            .audioSnap=${audioSnap}
            .colorScheme=${appearance === 'dark' || (appearance === 'auto' && this.systemPrefersDark)
              ? 'dark'
              : 'light'}
            @wj-select-work=${this.handleSelectWork}
            @wj-play-clip=${this.handlePlayClip}
            @wj-bandcamp-activate=${() => this.audio.stop()}
          ></wj-liner-sheet>
        </section>

        <section id="rig" aria-labelledby="rig-heading">
          <div class="section-head">
            <h2 id="rig-heading">The Hardware</h2>
            <a
              class="cta-link"
              data-size="small"
              href="#bench"
              @click=${(e: Event) => this.handleAnchorClick(e, 'bench')}
            >
              Audition on Bench ${iconArrowUp()}
            </a>
          </div>

          <div class="hardware-grid">
            ${HARDWARE_RIG.map(
              (group) => html`
                <article class="hardware-card">
                  <div class="hardware-head">
                    <h3>${group.category}</h3>
                    <span class="hardware-code">${group.code}</span>
                  </div>
                  <ul class="hardware-list">
                    ${group.items.map(
                      (item) => html`
                        <li>
                          <p class="hardware-item-name">${item.name}</p>
                          <p class="hardware-item-note">${item.note}</p>
                        </li>
                      `,
                    )}
                  </ul>
                </article>
              `,
            )}
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <div class="section-head">
            <h2 id="about-heading">Tone by Tone</h2>

            <en-segmented-control
              size="small"
              label="Biography view"
              .value=${bioView}
              @en-change=${this.handleBioViewChange}
            >
              <en-segmented-item value="full" label="Full Bio">Full Bio</en-segmented-item>
              <en-segmented-item value="deconstructed" label="Deconstructed">
                Deconstructed
              </en-segmented-item>
            </en-segmented-control>
          </div>

          ${bioView === 'full'
            ? html`<p class="bio-prose">${ARTIST_BIO_FULL}</p>`
            : html`
                <div class="signal-blocks">
                  ${BIO_SIGNAL_BLOCKS.map(
                    (block) => html`
                      <article class="signal-block">
                        <h3 class="signal-block-label">${block.label}</h3>
                        <p class="signal-block-value">${block.value}</p>
                      </article>
                    `,
                  )}
                </div>
              `}

          <div class="practice-grid">
            <div class="practice-notes-col">
              <div class="practice-accent-bar" aria-hidden="true"></div>
              <div class="practice-notes-head">
                <span class="practice-notes-label">Practice &amp; Lineage · Liner Notes</span>
                <en-badge variant="accent">Scores &amp; Method</en-badge>
              </div>

              <en-accordion multiple>
                <en-accordion-item
                  open
                  value="deconstructed-trombone"
                  label="The Deconstructed Trombone"
                  heading-level="3"
                >
                  <p>
                    From a King 2B and Giddings Chubasco mouthpiece through Harmon, Plunger,
                    CD-R, and Chicago Stinger mutes into a Boss ME-50 and Red Panda Particle 1,
                    Westbrook strips brass tone down to breath, overtones, and attack — then
                    reassembles it into live, unrepeatable textures.
                  </p>
                </en-accordion-item>
                <en-accordion-item
                  value="ensemble-lineage"
                  label="Improvising Ensembles &amp; Lineage"
                  heading-level="3"
                >
                  <p>
                    Active in Brooklyn’s creative music community since 2006, performing in
                    ensembles led by Patrick Brennan (<em>transparency kestra</em>,
                    <em>SOUNDWRDS</em>) and the late Karl Berger (<em>CMS Improvisers Orchestra</em>),
                    and leading The Karl Walters Jr Trio. Studied with Brian Drye, Josh Roseman,
                    Kitty Brazelton, Allen Shawn, Milford Graves, and Bruce Williamson.
                  </p>
                </en-accordion-item>
                <en-accordion-item
                  value="interdisciplinary"
                  label="Movement &amp; Collaborative Forms"
                  heading-level="3"
                >
                  <p>
                    Beyond jazz and experimental brass stages, Westbrook has developed
                    compositional improvisation for dance and percussion with choreographer Ava
                    Heller and percussionist Matthew Ferry, continuing Bennington’s tradition of
                    cross-disciplinary experimentation.
                  </p>
                </en-accordion-item>
              </en-accordion>
            </div>

            <article class="notation-col">
              <div class="notation-head">
                <h3>Three Roads Diverged</h3>
                <span class="notation-kicker">Custom Notation · 2009 · Brooklyn</span>
              </div>
              <p>
                Premiered during Westbrook’s 2009 solo trombone debut at Freddy’s Backroom in
                Brooklyn, <em>Three Roads Diverged</em> was conceptualized using a custom
                notation system that gives equal weight to written composition and in-the-moment
                improvisation on every single note.
              </p>
              <div class="notation-score-plate">
                <music-staff
                  notation="three-roads"
                  label="3 roads"
                  meter="4/4"
                  max-measures="2"
                  data-diagnostics-presentation="errors"
                  aria-label="Three Roads notation example: chosen reference pitch with written rhythm across higher, same, and lower roads"
                >
                  <music-measure>
                    <music-direction text="Top: higher · mid: same · bottom: lower"></music-direction>
                    <music-road direction="same" duration="quarter"></music-road>
                    <music-road direction="higher" duration="eighth"></music-road>
                    <music-road direction="higher" duration="eighth"></music-road>
                    <music-road direction="same" duration="quarter"></music-road>
                    <music-road direction="lower" duration="quarter"></music-road>
                  </music-measure>
                  <music-measure end-bar="final">
                    <music-direction text="Rests keep the reference pitch"></music-direction>
                    <music-road direction="lower" duration="quarter"></music-road>
                    <music-rest duration="quarter"></music-rest>
                    <music-road direction="higher" duration="quarter"></music-road>
                    <music-road direction="same" duration="quarter"></music-road>
                  </music-measure>
                </music-staff>
              </div>
              <div class="notation-diagram" aria-hidden="true">
                <span>TOP ROAD<br />ANY HIGHER PITCH</span>
                <span class="diagram-pivot">MIDDLE ROAD<br />SAME PITCH</span>
                <span>BOTTOM ROAD<br />ANY LOWER PITCH</span>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="connect" class="site-footer">
        <div class="shell footer-inner">
          <div class="footer-top">
            <h2>Booking, Ensembles &amp; Collaborations</h2>
            <en-button variant="primary" @click=${this.openContactDrawer}>
              Send an Inquiry
            </en-button>
          </div>

          <div class="footer-links" aria-label="External music links">
            ${MUSIC_EXTERNAL_LINKS.map(
              (link) => html`
                <en-link
                  href=${link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                >
                  ${link.label} ${iconArrowUpRight()}
                </en-link>
              `,
            )}
          </div>

          <p class="footer-meta">
            Westbrook Johnson · King 2B Trombone, Mutes &amp; Pedals · Brooklyn, NY
          </p>
        </div>
      </footer>

      <wj-now-playing
        .snapshot=${audioSnap}
        @wj-audio-toggle=${() => void this.audio.togglePlayPause()}
        @wj-audio-stop=${() => this.audio.stop()}
        @wj-audio-seek=${(e: CustomEvent<{ seconds: number }>) => this.audio.seek(e.detail.seconds)}
        @wj-audio-spin-default=${this.handleSpinDefault}
      ></wj-now-playing>

      <en-drawer
        placement="end"
        dismissible
        backdrop-dismiss
        .open=${this.store.contactOpen.get()}
        label="Booking &amp; Inquiries"
        description="Gigs, ensemble sessions, commissions, or saying hi in Brooklyn."
        @en-change=${this.handleContactDrawerChange}
      >
        ${this.contactSubmitted
          ? html`
              <div class="drawer-stack" aria-live="polite">
                <en-badge variant="success">Email Ready</en-badge>
                <p class="drawer-prose">
                  Your mail app should open a pre-filled draft to
                  <strong>${CONTACT_EMAIL}</strong>. If it didn’t open automatically, use the
                  link below.
                </p>
                <en-link href=${this.contactMailtoHref}>
                  Open Draft in Mail App ${iconArrowUpRight()}
                </en-link>
              </div>
              <en-button slot="footer" variant="secondary" @click=${this.closeContactDrawer}>
                Close
              </en-button>
            `
          : html`
              <form
                id="booking-form"
                class="contact-form"
                @submit=${this.handleContactSubmit}
              >
                <en-text-field
                  label="Your name"
                  name="name"
                  autocomplete="name"
                  required
                  placeholder="Alex Rivera"
                ></en-text-field>
                <en-text-field
                  label="Subject"
                  name="subject"
                  autocomplete="off"
                  placeholder="Booking / Music Inquiry"
                ></en-text-field>
                <en-textarea
                  label="Message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about the gig, recording session, or project…"
                ></en-textarea>
              </form>
              <en-button slot="footer" variant="secondary" @click=${this.closeContactDrawer}>
                Cancel
              </en-button>
              <en-button slot="footer" variant="primary" @click=${this.triggerContactSubmit}>
                Send Inquiry
              </en-button>
            `}
      </en-drawer>
    `;
  }
}
