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
      border-radius: var(--en-radius-control, 0.25rem);
      text-decoration: none;
      font-weight: 700;
    }

    .skip-link:focus {
      inset-block-start: 1rem;
    }

    .shell {
      max-width: 72rem;
      margin-inline: auto;
      padding-inline: clamp(1rem, 3vw, 2rem);
    }

    header.site-header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--en-color-canvas) 92%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 2px solid var(--en-color-text);
    }

    .header-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      padding-block: 0.75rem;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.625rem;
      text-decoration: none;
      color: var(--en-color-text);
    }

    .brand-mark {
      display: inline-grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 0.875rem;
      letter-spacing: -0.02em;
      border-radius: 2px;
    }

    .brand-name {
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.0625rem;
      letter-spacing: -0.02em;
    }

    .nav-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--en-space-4, 1rem);
    }

    main {
      display: grid;
      gap: clamp(3rem, 6vw, 4.75rem);
      padding-block: clamp(1.5rem, 3.5vw, 2.75rem) clamp(3.5rem, 6vw, 5rem);
    }

    main > section {
      scroll-margin-top: 5rem;
    }

    /* Reid Miles / Blue Note LP Jacket Hero */
    .sleeve-hero {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
      border: 2px solid var(--en-color-text);
      border-radius: var(--en-radius-container, 0.375rem);
      overflow: hidden;
      background: var(--en-color-surface);
    }

    @media (max-width: 820px) {
      .sleeve-hero {
        grid-template-columns: 1fr;
      }
    }

    .sleeve-cobalt {
      background: #1455b0;
      color: #ffffff;
      padding: clamp(1.75rem, 4.5vw, 3.25rem);
      display: grid;
      align-content: space-between;
      gap: 1.5rem;
      position: relative;
    }

    .sleeve-top-strip {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      border-bottom: 1px solid rgba(255, 255, 255, 0.35);
      padding-bottom: 0.75rem;
    }

    .sleeve-cobalt h1 {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-size: clamp(2.75rem, 6.5vw, 4.75rem);
      line-height: 0.94;
      letter-spacing: -0.04em;
      color: #ffffff;
      text-transform: uppercase;
    }

    .sleeve-cobalt .hero-lead {
      margin: 0;
      font-size: clamp(1.0625rem, 2vw, 1.25rem);
      line-height: 1.5;
      color: rgba(255, 255, 255, 0.92);
      max-width: 36ch;
    }

    .sleeve-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .sleeve-art {
      background: #101318;
      color: #f4efe4;
      padding: clamp(1.5rem, 3.5vw, 2.5rem);
      display: grid;
      place-items: center;
      gap: 1.25rem;
      position: relative;
      border-inline-start: 2px solid var(--en-color-text);
    }

    @media (max-width: 820px) {
      .sleeve-art {
        border-inline-start: none;
        border-top: 2px solid var(--en-color-text);
      }
    }

    .vinyl-wrap {
      width: min(16.5rem, 62vw);
      aspect-ratio: 1;
      border-radius: 9999px;
      background:
        repeating-radial-gradient(
          circle at center,
          rgba(255, 255, 255, 0.06) 0 1px,
          transparent 1px 6px
        ),
        radial-gradient(circle at 30% 30%, #232a36 0%, #101318 65%);
      border: 2px solid rgba(244, 239, 228, 0.25);
      display: grid;
      place-items: center;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45);
    }

    .vinyl-wrap[data-spinning='true'] {
      @media (prefers-reduced-motion: no-preference) {
        animation: lp-spin 9s linear infinite;
      }
    }

    @keyframes lp-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .vinyl-label {
      width: 44%;
      aspect-ratio: 1;
      border-radius: 9999px;
      background: conic-gradient(from 180deg, #1455b0 0 180deg, #f4efe4 180deg 360deg);
      display: grid;
      place-items: center;
      position: relative;
      border: 3px solid #f4efe4;
      text-align: center;
      padding: 0.5rem;
    }

    .vinyl-label-text {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.625rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #101318;
      background: #f4efe4;
      padding: 0.15rem 0.35rem;
      border-radius: 2px;
      transform: translateY(-1.2rem);
    }

    .vinyl-spindle {
      position: absolute;
      width: 0.75rem;
      height: 0.75rem;
      border-radius: 9999px;
      background: #101318;
      border: 2px solid #f4efe4;
    }

    .sleeve-caption {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: #c8d2e1;
      border-top: 1px solid rgba(244, 239, 228, 0.2);
      padding-top: 0.75rem;
    }

    /* Section Headings — Zero Eyebrows, Bold Blue Note Side Markers */
    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      margin-bottom: var(--en-space-5, 1.25rem);
      padding-bottom: 0.75rem;
      border-bottom: 2px solid var(--en-color-text);
    }

    .heading-lockup {
      display: flex;
      align-items: center;
      gap: 0.875rem;
    }

    .side-stamp {
      display: inline-grid;
      place-items: center;
      padding: 0.25rem 0.6rem;
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-weight: 700;
      font-size: 0.8125rem;
      letter-spacing: 0.04em;
      border-radius: 2px;
      font-variant-numeric: tabular-nums;
      flex: none;
    }

    h2 {
      margin: 0;
      font-family: var(--en-font-heading-medium-family);
      font-size: clamp(1.625rem, 3.2vw, 2.35rem);
      line-height: 1.1;
      letter-spacing: -0.03em;
      color: var(--en-color-text);
    }

    .works-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(18.5rem, 1fr));
      gap: var(--en-space-4, 1rem);
    }

    .live-strip {
      margin-top: var(--en-space-6, 1.5rem);
      background: var(--en-color-surface);
      border: 2px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.375rem);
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
    }

    .live-strip h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.125rem;
      letter-spacing: -0.01em;
    }

    /* Hardware Spec Grid */
    .hardware-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
      gap: var(--en-space-4, 1rem);
    }

    .hardware-card {
      background: var(--en-color-surface);
      border: 2px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.375rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      align-content: start;
      gap: var(--en-space-3, 0.75rem);
    }

    .hardware-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      padding-bottom: 0.625rem;
      border-bottom: 1px solid var(--en-color-line);
    }

    .hardware-head h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.1875rem;
      letter-spacing: -0.02em;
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
      gap: 0.875rem;
    }

    .hardware-item-name {
      margin: 0;
      font-weight: 700;
      font-size: 1rem;
      color: var(--en-color-text);
    }

    .hardware-item-note {
      margin: 0.2rem 0 0;
      font-size: 0.875rem;
      line-height: 1.48;
      color: var(--en-color-text-muted);
    }

    /* Bio & Practice */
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
      border-radius: var(--en-radius-container, 0.375rem);
      padding: var(--en-space-4, 1rem);
    }

    .signal-block-label {
      margin: 0 0 0.375rem;
      font-family: var(--en-font-heading-small-family);
      font-size: 0.9375rem;
      font-weight: 700;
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
      border: 2px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.375rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-3, 0.75rem);
    }

    .notation-card h3 {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.25rem;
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
      border-radius: var(--en-radius-control, 0.25rem);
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
      font-size: 0.9375rem;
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
            <span class="brand-mark" aria-hidden="true">WJ</span>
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
        <section id="top" class="sleeve-hero" aria-labelledby="hero-heading">
          <div class="sleeve-cobalt">
            <div class="sleeve-top-strip">
              <span>WJ · BLP 2006</span>
              <span>BROOKLYN, NY</span>
            </div>

            <div>
              <h1 id="hero-heading">Westbrook<br />Johnson</h1>
            </div>

            <p class="hero-lead">
              Trombone deconstructed tone by tone — King 2B brass, traditional &amp; improvised
              mutes, guitar pedals, and unrepeatable ensemble improvisation.
            </p>

            <div class="sleeve-actions">
              <en-button variant="secondary" @click=${() => this.scrollToSection('listen')}>
                Spin Recordings
              </en-button>
              <en-button variant="secondary" @click=${() => this.scrollToSection('bench')}>
                Try the Mute Bench
              </en-button>
            </div>
          </div>

          <div class="sleeve-art" aria-hidden="true">
            <div class="vinyl-wrap" data-spinning=${audioSnap.isPlaying ? 'true' : 'false'}>
              <div class="vinyl-label">
                <span class="vinyl-label-text">KING 2B</span>
                <span class="vinyl-spindle"></span>
              </div>
            </div>
            <div class="sleeve-caption">
              <span>33⅓ RPM · STEREO</span>
              <span>MUTES + PEDALS</span>
            </div>
          </div>
        </section>

        <section id="bench" aria-labelledby="bench-heading">
          <div class="section-head">
            <div class="heading-lockup">
              <span class="side-stamp">A1</span>
              <h2 id="bench-heading">Soundcheck Bench</h2>
            </div>
            <en-badge variant="accent">Interactive Rig</en-badge>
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
              <span class="side-stamp">A2</span>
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
              <span class="side-stamp">B1</span>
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
              <span class="side-stamp">B2</span>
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
