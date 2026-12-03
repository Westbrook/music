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
  type WorkCategory,
} from './data/catalog.js';
import {
  createAudioManager,
  type CentralAudioManager,
} from './audio/audio-manager.js';
import {
  createPortfolioStore,
  type AppearanceMode,
  type BioViewMode,
  type PortfolioStore,
} from './state/portfolio-state.js';

const STORAGE_KEY = 'color-scheme';

const CATEGORY_OPTIONS: readonly { value: WorkCategory; label: string }[] = [
  { value: 'all', label: 'All Works' },
  { value: 'albums', label: 'Albums' },
  { value: 'solo', label: 'Solo & Notation' },
  { value: 'ensembles', label: 'Ensembles' },
  { value: 'live', label: 'Live Audio' },
];

export class WjPortfolioApp extends LitElement {
  private readonly store: PortfolioStore = createPortfolioStore();
  private readonly audio: CentralAudioManager = createAudioManager();
  private unsubscribeAudio: (() => void) | null = null;
  private storageListener: ((e: StorageEvent) => void) | null = null;
  private contactSubmitted = false;

  static properties = {
    contactSubmitted: { type: Boolean, state: true },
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
      gap: 0.5rem;
      text-decoration: none;
      color: var(--en-color-text);
    }

    .brand-oval {
      display: inline-grid;
      place-items: center;
      padding: 0.125rem 0.55rem;
      border: 1.5px solid var(--en-color-text);
      border-radius: 9999px;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.04em;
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
    }

    main {
      display: grid;
      gap: clamp(3.5rem, 7vw, 5.5rem);
      padding-block: clamp(1.5rem, 3vw, 2.75rem) clamp(4rem, 7vw, 6rem);
    }

    main > section {
      scroll-margin-top: 5rem;
    }

    /* Reid Miles / Blue Note Poster Hero
     * Draws directly from Unity (split giant type + tumbling red circles),
     * Destination... Out! (daring white space + tilted OUT! stamp + stacked red/black condensed type),
     * Out to Lunch! (pipe-separated credit strip + oval catalog emblem + wide heavy quote + cyan panel),
     * and Cafe Bohemia (edge-to-edge vermilion display energy).
     */
    .poster-hero {
      position: relative;
      display: grid;
      gap: 0;
      border-bottom: 2px solid var(--en-color-text);
      padding-bottom: clamp(1.75rem, 3.5vw, 2.75rem);
    }

    .poster-upper {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      gap: 1.5rem;
      padding-top: clamp(0.5rem, 2vw, 1.5rem);
    }

    @media (max-width: 720px) {
      .poster-upper {
        grid-template-columns: 1fr;
      }
    }

    .poster-stamps {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 1.25rem;
      padding-top: 0.25rem;
    }

    @media (max-width: 720px) {
      .poster-stamps {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
      }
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

    /* Destination... Out! playfully tilted stamp */
    .tilted-stamp {
      display: inline-grid;
      justify-items: center;
      gap: 0.25rem;
      padding: 0.65rem 1rem;
      background: var(--en-color-text);
      color: var(--en-color-canvas);
      transform: rotate(-11deg);
      transform-origin: center;
      box-shadow: 6px 6px 0 var(--en-color-action);
    }

    .tilted-stamp strong {
      font-family: var(--en-font-heading-large-family);
      font-size: clamp(1.75rem, 3vw, 2.5rem);
      line-height: 0.88;
      letter-spacing: -0.02em;
    }

    .tilted-stamp span {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.6875rem;
      letter-spacing: 0.12em;
    }

    /* Unity + Cafe Bohemia + Destination... Out! monumental stacked typography */
    .monumental-lockup {
      display: grid;
      gap: 0.15rem;
    }

    .word-row {
      display: flex;
      align-items: center;
      gap: clamp(0.75rem, 2vw, 1.75rem);
      flex-wrap: wrap;
    }

    .poster-hero h1 {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(4.25rem, 12.5vw, 9.75rem);
      line-height: 0.82;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .poster-surname {
      display: block;
      color: var(--en-color-action);
    }

    /* Unity's 4 tumbling vermilion circles */
    .unity-dots {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.35rem;
      align-self: center;
      padding-block: 0.25rem;
    }

    .unity-dot {
      width: clamp(1.25rem, 2.8vw, 2.35rem);
      height: clamp(1.25rem, 2.8vw, 2.35rem);
      border-radius: 9999px;
      background: var(--en-color-action);
    }

    .unity-dot:nth-child(2) {
      transform: translateX(22%);
    }

    .unity-dot:nth-child(3) {
      transform: translateX(-18%);
    }

    .unity-dots[data-playing='true'] .unity-dot {
      @media (prefers-reduced-motion: no-preference) {
        animation: unity-pulse 1.1s ease-in-out infinite alternate;
      }
    }

    .unity-dots[data-playing='true'] .unity-dot:nth-child(2) {
      animation-delay: 0.18s;
    }

    .unity-dots[data-playing='true'] .unity-dot:nth-child(3) {
      animation-delay: 0.36s;
    }

    .unity-dots[data-playing='true'] .unity-dot:nth-child(4) {
      animation-delay: 0.54s;
    }

    @keyframes unity-pulse {
      from {
        transform: scale(0.88);
        opacity: 0.85;
      }
      to {
        transform: scale(1.06);
        opacity: 1;
      }
    }

    /* Out to Lunch! pipe-separated condensed credit strip */
    .credit-strip {
      margin-top: clamp(1.25rem, 2.5vw, 2rem);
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
      margin: 0;
      font-family: 'Syne', var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(1.75rem, 4vw, 3rem);
      line-height: 0.96;
      letter-spacing: -0.03em;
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
      color: var(--en-color-text-muted);
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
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

    .heading-lockup {
      display: flex;
      align-items: baseline;
      gap: 0.75rem;
    }

    .side-index {
      font-family: var(--en-font-heading-medium-family);
      font-weight: 800;
      font-size: clamp(1.5rem, 3vw, 2.25rem);
      line-height: 1;
      color: var(--en-color-action);
      font-variant-numeric: tabular-nums;
    }

    h2 {
      margin: 0;
      font-family: var(--en-font-heading-medium-family);
      font-weight: 800;
      font-size: clamp(2rem, 4.5vw, 3.25rem);
      line-height: 0.92;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    /* Cafe Bohemia Contact-Sheet Grid */
    .works-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18.5rem, 1fr));
      gap: var(--en-space-4, 1rem);
    }

    .live-strip {
      margin-top: var(--en-space-6, 1.5rem);
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-3, 0.75rem);
    }

    .live-strip-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-2, 0.5rem);
      padding-bottom: 0.5rem;
      border-bottom: 1px solid var(--en-color-line);
    }

    .live-strip h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.375rem;
      text-transform: uppercase;
      letter-spacing: 0.01em;
    }

    /* Hardware Modernist 3-Column Print Sheet */
    .hardware-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      border: 1px solid var(--en-color-line);
      background: var(--en-color-line);
      gap: 1px;
    }

    @media (max-width: 820px) {
      .hardware-grid {
        grid-template-columns: 1fr;
      }
    }

    .hardware-card {
      background: var(--en-color-surface);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      align-content: start;
      gap: var(--en-space-4, 1rem);
    }

    .hardware-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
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
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
      gap: var(--en-space-5, 1.25rem);
      align-items: start;
    }

    @media (max-width: 820px) {
      .practice-grid {
        grid-template-columns: 1fr;
      }
    }

    .notation-card {
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-3, 0.75rem);
    }

    .notation-card h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.625rem;
      text-transform: uppercase;
      line-height: 1;
    }

    .notation-card p {
      margin: 0;
      line-height: 1.6;
      color: var(--en-color-text);
    }

    .notation-diagram {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      padding: var(--en-space-3, 0.75rem);
      background: var(--en-color-surface-subtle);
      border: 1px dashed var(--en-color-boundary);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      text-align: center;
      color: var(--en-color-text-muted);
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

    .drawer-meta {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      color: var(--en-color-text-muted);
    }

    .drawer-heading {
      margin: 0 0 0.35rem;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.0625rem;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .drawer-prose {
      margin: 0;
      line-height: 1.6;
    }

    .track-list {
      margin: 0;
      padding-inline-start: 1.35rem;
      display: grid;
      gap: 0.35rem;
      font-variant-numeric: tabular-nums;
    }

    .drawer-links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--en-space-3, 0.75rem);
    }

    form.contact-form {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    this.unsubscribeAudio = this.audio.subscribe(() => {
      this.requestUpdate();
    });
    if (typeof window !== 'undefined') {
      this.syncInitialAppearance();
      this.storageListener = (event: StorageEvent) => {
        if (event.key === STORAGE_KEY) {
          this.syncInitialAppearance();
        }
      };
      window.addEventListener('storage', this.storageListener);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsubscribeAudio?.();
    this.unsubscribeAudio = null;
    this.audio.dispose();
    if (typeof window !== 'undefined' && this.storageListener) {
      window.removeEventListener('storage', this.storageListener);
      this.storageListener = null;
    }
  }

  private syncInitialAppearance(): void {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    const next: AppearanceMode =
      stored === 'light' || stored === 'dark' ? stored : 'auto';
    this.store.appearance.set(next);
    this.applyDocumentAppearance(next);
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

  private handleMuteChange(event: CustomEvent<{ mute: MuteId }>): void {
    this.store.muteId.set(event.detail.mute);
    this.requestUpdate();
  }

  private handlePedalChange(event: CustomEvent<{ pedal: PedalId }>): void {
    this.store.pedalId.set(event.detail.pedal);
    this.requestUpdate();
  }

  private handleSlideChange(event: CustomEvent<{ position: number }>): void {
    this.store.slidePosition.set(event.detail.position);
    this.requestUpdate();
  }

  private handlePlaySynth(
    event: CustomEvent<{ mute: MuteId; pedal: PedalId; slidePosition: number }>,
  ): void {
    const mute = this.store.currentMute.get();
    const pedal = this.store.currentPedal.get();
    const subtitle = `${mute.label} → ${pedal.label} · ${this.store.slideNoteLabel.get()}`;
    this.audio.playSynth(event.detail.mute, event.detail.pedal, event.detail.slidePosition, subtitle);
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

  private handleCategoryChange(event: Event): void {
    const raw = this.readChangeValue(event);
    if (!raw) return;
    this.store.activeCategory.set(raw as WorkCategory);
    this.requestUpdate();
  }

  private handleOpenLinerNotes(event: CustomEvent<{ workId: string }>): void {
    this.store.selectedWorkId.set(event.detail.workId);
    this.requestUpdate();
  }

  private handleLinerDrawerChange(event: Event): void {
    const custom = event as CustomEvent<{ proposed?: boolean; open?: boolean }>;
    const nextOpen = custom.detail?.proposed ?? custom.detail?.open;
    if (nextOpen === false) {
      this.store.selectedWorkId.set(null);
      this.requestUpdate();
    }
  }

  private openContactDrawer(): void {
    this.contactSubmitted = false;
    this.store.contactOpen.set(true);
    this.requestUpdate();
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
    const data = new FormData(form);
    const body = new URLSearchParams();
    for (const [key, value] of data.entries()) {
      body.append(key, String(value));
    }
    if (typeof fetch !== 'undefined') {
      void fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      }).catch(() => {
        // Static preview fallback: still acknowledge cleanly.
      });
    }
    this.contactSubmitted = true;
    form.reset();
  }

  private scrollToSection(id: string): void {
    const target = this.renderRoot.querySelector(`#${id}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  override render() {
    const filteredWorks = this.store.filteredWorks.get();
    const selectedWork = this.store.selectedWork.get();
    const bioView = this.store.bioView.get();
    const appearance = this.store.appearance.get();
    const audioSnap = this.audio.snapshot.get();
    const synthPlaying = audioSnap.activeTrack?.kind === 'synth' && audioSnap.isPlaying;

    return html`
      <header class="site-header">
        <a class="skip-link" href="#main-content">Skip to content</a>
        <div class="shell header-inner">
          <a class="brand" href="#top">
            <span class="brand-oval" aria-hidden="true">2006</span>
            <span class="brand-name">Westbrook Johnson</span>
          </a>

          <nav class="nav-links" aria-label="Primary">
            <en-link href="#bench" size="small">Soundcheck</en-link>
            <en-link href="#listen" size="small">Works</en-link>
            <en-link href="#rig" size="small">Hardware</en-link>
            <en-link href="#about" size="small">Bio &amp; Scores</en-link>
            <en-link href="#connect" size="small">Connect</en-link>
          </nav>

          <en-segmented-control
            size="small"
            label="Color appearance"
            .value=${appearance}
            @en-change=${this.handleAppearanceChange}
          >
            <en-segmented-item value="auto" label="Auto">Auto</en-segmented-item>
            <en-segmented-item value="light" label="Daylight">Daylight</en-segmented-item>
            <en-segmented-item value="dark" label="Midnight">Midnight</en-segmented-item>
          </en-segmented-control>
        </div>
      </header>

      <main id="main-content" class="shell">
        <section id="top" class="poster-hero" aria-labelledby="hero-heading">
          <div class="poster-upper">
            <div class="monumental-lockup">
              <h1 id="hero-heading">
                <span class="word-row">
                  <span>WESTBROOK</span>
                  <span
                    class="unity-dots"
                    data-playing=${audioSnap.isPlaying ? 'true' : 'false'}
                    aria-hidden="true"
                  >
                    <span class="unity-dot"></span>
                    <span class="unity-dot"></span>
                    <span class="unity-dot"></span>
                    <span class="unity-dot"></span>
                  </span>
                </span>
                <span class="poster-surname">JOHNSON</span>
              </h1>
            </div>

            <div class="poster-stamps" aria-hidden="true">
              <div class="bn-emblem">
                <span class="bn-stereo-box">STEREO · BROOKLYN</span>
                <div class="bn-oval-row">
                  <span class="bn-oval">2006</span>
                  <span>TROMBONE</span>
                </div>
              </div>

              <div class="tilted-stamp">
                <strong>OUT!</strong>
                <span>KING 2B · LIVE</span>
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
            <p class="wide-motto">‘TONE BY TONE!’</p>
            <div class="hero-cta-col">
              <p class="hero-lead">
                Deconstructing the trombone with traditional &amp; improvised mutes, guitar
                effects pedals, written scores, and unrepeatable Brooklyn ensemble improvisation.
              </p>
              <div class="hero-actions">
                <en-button variant="primary" @click=${() => this.scrollToSection('listen')}>
                  Spin Recordings
                </en-button>
                <en-button variant="secondary" @click=${() => this.scrollToSection('bench')}>
                  Try the Mute Bench
                </en-button>
              </div>
            </div>
          </div>
        </section>

        <section id="bench" aria-labelledby="bench-heading">
          <div class="section-head">
            <div class="heading-lockup">
              <span class="side-index">A1</span>
              <h2 id="bench-heading">Soundcheck Bench</h2>
            </div>
            <en-badge variant="accent">King 2B · Live DSP</en-badge>
          </div>

          <wj-signal-chain
            .mute=${this.store.muteId.get()}
            .pedal=${this.store.pedalId.get()}
            .slidePosition=${this.store.slidePosition.get()}
            .slideNoteLabel=${this.store.slideNoteLabel.get()}
            .synthPlaying=${synthPlaying}
            @wj-mute-change=${this.handleMuteChange}
            @wj-pedal-change=${this.handlePedalChange}
            @wj-slide-change=${this.handleSlideChange}
            @wj-play-synth=${this.handlePlaySynth}
          ></wj-signal-chain>
        </section>

        <section id="listen" aria-labelledby="listen-heading">
          <div class="section-head">
            <div class="heading-lockup">
              <span class="side-index">A2</span>
              <h2 id="listen-heading">Recorded &amp; Live Works</h2>
            </div>

            <en-segmented-control
              size="small"
              label="Filter musical works"
              .value=${this.store.activeCategory.get()}
              @en-change=${this.handleCategoryChange}
            >
              ${CATEGORY_OPTIONS.map(
                (opt) => html`
                  <en-segmented-item value=${opt.value} label=${opt.label}>
                    ${opt.label}
                  </en-segmented-item>
                `,
              )}
            </en-segmented-control>
          </div>

          <div
            class="works-grid"
            @wj-open-liner-notes=${this.handleOpenLinerNotes}
          >
            ${filteredWorks.map(
              (work) => html`<wj-work-card .work=${work}></wj-work-card>`,
            )}
          </div>

          ${ALL_LIVE_CLIPS.length > 0
            ? html`
                <div
                  class="live-strip"
                  aria-label="Live audio excerpts"
                  @wj-play-clip=${this.handlePlayClip}
                >
                  <div class="live-strip-head">
                    <h3>Live NYC Excerpts · transparency kestra</h3>
                    <en-badge variant="accent">Direct Audio</en-badge>
                  </div>
                  ${ALL_LIVE_CLIPS.map(
                    (clip) => html`
                      <wj-audio-clip
                        .clip=${clip}
                        ?active=${audioSnap.activeTrack?.id === clip.id}
                        ?playing=${audioSnap.activeTrack?.id === clip.id && audioSnap.isPlaying}
                      ></wj-audio-clip>
                    `,
                  )}
                </div>
              `
            : ''}
        </section>

        <section id="rig" aria-labelledby="rig-heading">
          <div class="section-head">
            <div class="heading-lockup">
              <span class="side-index">B1</span>
              <h2 id="rig-heading">The Hardware</h2>
            </div>
            <en-button size="small" variant="secondary" @click=${() => this.scrollToSection('bench')}>
              Audition on Bench ↑
            </en-button>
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
            <div class="heading-lockup">
              <span class="side-index">B2</span>
              <h2 id="about-heading">Tone by Tone</h2>
            </div>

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
            <article class="notation-card">
              <en-badge variant="accent">Custom Notation</en-badge>
              <h3>“Three Roads Diverged”</h3>
              <p>
                Premiered during Westbrook’s 2009 solo trombone debut at Freddy’s Backroom in
                Brooklyn, <em>Three Roads Diverged</em> was conceptualized using a custom
                notation system that gives equal weight to written composition and in-the-moment
                improvisation on every single note.
              </p>
              <div class="notation-diagram" aria-hidden="true">
                <span>WRITTEN PITCH<br />&amp; STRUCTURE</span>
                <span>⇄<br />EQUAL WEIGHT</span>
                <span>LIVE TIMBRE<br />&amp; CHOICE</span>
              </div>
            </article>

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
                  ${link.label} ↗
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
        .open=${selectedWork !== null}
        label=${selectedWork?.title ?? 'Liner Notes'}
        description=${selectedWork ? `${selectedWork.ensemble} · ${selectedWork.year}` : ''}
        @en-change=${this.handleLinerDrawerChange}
      >
        ${selectedWork
          ? html`
              <div class="drawer-stack" @wj-play-clip=${this.handlePlayClip}>
                <p class="drawer-meta">${selectedWork.role}</p>
                <p class="drawer-prose">${selectedWork.linerNotes}</p>

                ${selectedWork.personnel
                  ? html`
                      <div>
                        <h3 class="drawer-heading">Personnel</h3>
                        <p class="drawer-prose">${selectedWork.personnel}</p>
                      </div>
                    `
                  : ''}
                ${selectedWork.tracks?.length
                  ? html`
                      <div>
                        <h3 class="drawer-heading">Tracklist</h3>
                        <ol class="track-list">
                          ${selectedWork.tracks.map((track) => html`<li>${track}</li>`)}
                        </ol>
                      </div>
                    `
                  : ''}
                ${selectedWork.audioClips?.length
                  ? html`
                      <div class="drawer-stack">
                        <h3 class="drawer-heading">Live Audio Excerpts</h3>
                        ${selectedWork.audioClips.map(
                          (clip) => html`
                            <wj-audio-clip
                              .clip=${clip}
                              ?active=${audioSnap.activeTrack?.id === clip.id}
                              ?playing=${audioSnap.activeTrack?.id === clip.id &&
                              audioSnap.isPlaying}
                            ></wj-audio-clip>
                          `,
                        )}
                      </div>
                    `
                  : ''}

                <div class="drawer-links">
                  ${selectedWork.links.map(
                    (link) => html`
                      <en-link href=${link.href} target="_blank" rel="noopener noreferrer">
                        ${link.label} ↗
                      </en-link>
                    `,
                  )}
                </div>
              </div>
            `
          : ''}
      </en-drawer>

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
              <div class="drawer-stack">
                <en-badge variant="success">Message Sent</en-badge>
                <p class="drawer-prose">
                  Thanks for reaching out — Westbrook will get back to you soon.
                </p>
                <en-button
                  variant="secondary"
                  @click=${() => {
                    this.store.contactOpen.set(false);
                    this.requestUpdate();
                  }}
                >
                  Close
                </en-button>
              </div>
            `
          : html`
              <form
                class="contact-form"
                name="booking"
                method="POST"
                data-netlify="true"
                @submit=${this.handleContactSubmit}
              >
                <input type="hidden" name="form-name" value="booking" />
                <en-text-field
                  label="Your name"
                  name="name"
                  required
                  placeholder="Alex Rivera"
                ></en-text-field>
                <en-text-field
                  label="Email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                ></en-text-field>
                <en-textarea
                  label="Message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell me about the gig, recording session, or project..."
                ></en-textarea>
                <en-button variant="primary" type="submit">Send Inquiry</en-button>
              </form>
            `}
      </en-drawer>
    `;
  }
}
