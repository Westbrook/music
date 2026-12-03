import { LitElement, css, html } from 'lit';
import {
  ARTIST_BIO_FULL,
  BIO_SIGNAL_BLOCKS,
  MUSIC_EXTERNAL_LINKS,
  MUSICAL_WORKS,
  type SignalModeId,
  type WorkCategory,
} from './data/catalog.js';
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
      border-radius: var(--en-radius-control, 0.375rem);
      text-decoration: none;
      font-weight: 600;
    }

    .skip-link:focus {
      inset-block-start: 1rem;
    }

    .shell {
      max-width: 70rem;
      margin-inline: auto;
      padding-inline: clamp(1rem, 3vw, 2rem);
    }

    header.site-header {
      position: sticky;
      top: 0;
      z-index: 20;
      background: color-mix(in srgb, var(--en-color-canvas) 90%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--en-color-line);
    }

    .header-inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      padding-block: var(--en-space-3, 0.75rem);
    }

    .brand {
      display: inline-flex;
      align-items: baseline;
      gap: 0.625rem;
      text-decoration: none;
      color: var(--en-color-text);
    }

    .brand-name {
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.0625rem;
      letter-spacing: -0.01em;
    }

    .brand-tag {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-action-text);
      letter-spacing: 0.06em;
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
      gap: clamp(3rem, 6vw, 5rem);
      padding-block: clamp(2rem, 5vw, 4rem) clamp(3.5rem, 7vw, 5.5rem);
    }

    main > section {
      scroll-margin-top: 5rem;
    }

    .hero {
      display: grid;
      gap: var(--en-space-6, 1.5rem);
    }

    .hero-copy {
      display: grid;
      gap: var(--en-space-3, 0.75rem);
      max-width: 48rem;
    }

    .eyebrow {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    h1 {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-size: clamp(2.5rem, 6vw, 4.25rem);
      line-height: 1.04;
      letter-spacing: -0.03em;
      color: var(--en-color-text);
    }

    .hero-lead {
      margin: 0;
      font-size: clamp(1.125rem, 2.2vw, 1.375rem);
      line-height: 1.5;
      color: var(--en-color-text-muted);
      max-width: 42rem;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--en-space-3, 0.75rem);
      margin-top: var(--en-space-1, 0.25rem);
    }

    .section-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
      margin-bottom: var(--en-space-5, 1.25rem);
    }

    .section-kicker {
      margin: 0 0 0.25rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    h2 {
      margin: 0;
      font-family: var(--en-font-heading-medium-family);
      font-size: clamp(1.625rem, 3.2vw, 2.25rem);
      line-height: 1.18;
      letter-spacing: -0.02em;
      color: var(--en-color-text);
    }

    .bio-prose {
      margin: 0;
      max-width: 64ch;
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
      border-radius: var(--en-radius-container, 0.75rem);
      padding: var(--en-space-4, 1rem);
    }

    .signal-block-label {
      margin: 0 0 0.375rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--en-color-action-text);
    }

    .signal-block-value {
      margin: 0;
      font-size: 0.9375rem;
      line-height: 1.5;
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
      border: 1px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.75rem);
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
    }

    .practice-grid {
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
      border-radius: var(--en-radius-container, 0.75rem);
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
      border-radius: var(--en-radius-control, 0.375rem);
      background: var(--en-color-surface-subtle);
      border: 1px dashed var(--en-color-boundary);
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      text-align: center;
      color: var(--en-color-text-muted);
    }

    footer.site-footer {
      border-top: 1px solid var(--en-color-line);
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

  private handleAppearanceChange(event: Event): void {
    const custom = event as CustomEvent<{ value?: string }>;
    const raw =
      custom.detail?.value ?? (event.target as HTMLElement & { value?: string }).value;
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

  private handleSignalChange(event: CustomEvent<{ mode: SignalModeId }>): void {
    this.store.signalMode.set(event.detail.mode);
    this.requestUpdate();
  }

  private handleSlideChange(event: CustomEvent<{ position: number }>): void {
    this.store.slidePosition.set(event.detail.position);
    this.requestUpdate();
  }

  private handleBioViewChange(event: Event): void {
    const custom = event as CustomEvent<{ value?: string }>;
    const raw =
      custom.detail?.value ?? (event.target as HTMLElement & { value?: string }).value;
    if (raw !== 'full' && raw !== 'deconstructed') return;
    this.store.bioView.set(raw as BioViewMode);
    this.requestUpdate();
  }

  private handleCategoryChange(event: Event): void {
    const custom = event as CustomEvent<{ value?: string }>;
    const raw =
      custom.detail?.value ?? (event.target as HTMLElement & { value?: string }).value;
    if (!raw) return;
    this.store.activeCategory.set(raw as WorkCategory);
    this.requestUpdate();
  }

  private handleOpenLinerNotes(event: CustomEvent<{ workId: string }>): void {
    this.store.selectedWorkId.set(event.detail.workId);
    this.requestUpdate();
  }

  private handleLinerDrawerChange(event: Event): void {
    const custom = event as CustomEvent<{ open?: boolean }>;
    if (custom.detail && custom.detail.open === false) {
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
    const custom = event as CustomEvent<{ open?: boolean }>;
    if (custom.detail && custom.detail.open === false) {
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
    const activeSignal = this.store.currentSignal.get();
    const filteredWorks = this.store.filteredWorks.get();
    const selectedWork = this.store.selectedWork.get();
    const bioView = this.store.bioView.get();
    const appearance = this.store.appearance.get();
    const liveClips = MUSICAL_WORKS.find((w) => w.id === 'transparency-kestra')?.audioClips ?? [];

    return html`
      <header class="site-header">
        <a class="skip-link" href="#main-content">Skip to content</a>
        <div class="shell header-inner">
          <a class="brand" href="#top">
            <span class="brand-name">Westbrook Johnson</span>
            <span class="brand-tag">Trombone</span>
          </a>

          <nav class="nav-links" aria-label="Primary">
            <en-link href="#about" size="small">About</en-link>
            <en-link href="#listen" size="small">Listen</en-link>
            <en-link href="#practice" size="small">Scores &amp; Rig</en-link>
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
            <en-segmented-item value="dark" label="Club">Club</en-segmented-item>
          </en-segmented-control>
        </div>
      </header>

      <main id="main-content" class="shell">
        <section id="top" class="hero" aria-labelledby="hero-heading">
          <div class="hero-copy">
            <p class="eyebrow">Trombone · Mutes · Pedals · Brooklyn, NY</p>
            <h1 id="hero-heading">Westbrook Johnson</h1>
            <p class="hero-lead">
              Deconstructing the trombone tone by tone — traditional and improvised mutes,
              guitar effects pedals, written scores, and unrepeatable ensemble improvisation.
            </p>
            <div class="hero-actions">
              <en-button variant="primary" @click=${() => this.scrollToSection('listen')}>
                Listen to Recordings
              </en-button>
              <en-button variant="secondary" @click=${this.openContactDrawer}>
                Booking &amp; Inquiries
              </en-button>
            </div>
          </div>

          <wj-signal-chain
            .mode=${activeSignal.id}
            .slidePosition=${this.store.slidePosition.get()}
            .slideNoteLabel=${this.store.slideNoteLabel.get()}
            @wj-signal-change=${this.handleSignalChange}
            @wj-slide-change=${this.handleSlideChange}
          ></wj-signal-chain>
        </section>

        <section id="about" aria-labelledby="about-heading">
          <div class="section-head">
            <div>
              <p class="section-kicker">Biography</p>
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
        </section>

        <section id="listen" aria-labelledby="listen-heading">
          <div class="section-head">
            <div>
              <p class="section-kicker">Discography &amp; Ensembles</p>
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

          ${liveClips.length > 0
            ? html`
                <div class="live-strip" aria-label="Live audio excerpts">
                  <div class="live-strip-head">
                    <h3>Quick Listen · Live NYC Excerpts (transparency kestra)</h3>
                    <en-badge variant="accent">Direct Audio</en-badge>
                  </div>
                  ${liveClips.map(
                    (clip) => html`
                      <wj-audio-clip
                        title=${clip.title}
                        date=${clip.date}
                        venue=${clip.venue}
                        src=${clip.src}
                      ></wj-audio-clip>
                    `,
                  )}
                </div>
              `
            : ''}
        </section>

        <section id="practice" aria-labelledby="practice-heading">
          <div class="section-head">
            <div>
              <p class="section-kicker">Written &amp; Improvised</p>
              <h2 id="practice-heading">Scores &amp; Sonic Practice</h2>
            </div>
          </div>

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
                  From traditional harmon, cup, and plunger mutes to improvised acoustic
                  attachments and guitar effects pedals, Westbrook strips brass tone down to
                  breath, overtones, and attack — then reassembles it into live, unrepeatable
                  textures.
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
            <div>
              <p class="section-kicker">Brooklyn, NY</p>
              <h2>Booking, Ensembles &amp; Collaborations</h2>
            </div>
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
            Westbrook Johnson · Trombone, Mutes &amp; Pedals · Brooklyn, NY
          </p>
        </div>
      </footer>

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
              <div class="drawer-stack">
                <p class="drawer-meta">${selectedWork.role}</p>
                <p class="drawer-prose">${selectedWork.linerNotes}</p>

                ${selectedWork.personnel
                  ? html`
                      <div>
                        <p class="section-kicker">Personnel</p>
                        <p class="drawer-prose">${selectedWork.personnel}</p>
                      </div>
                    `
                  : ''}
                ${selectedWork.tracks?.length
                  ? html`
                      <div>
                        <p class="section-kicker">Tracklist</p>
                        <ol class="track-list">
                          ${selectedWork.tracks.map((track) => html`<li>${track}</li>`)}
                        </ol>
                      </div>
                    `
                  : ''}
                ${selectedWork.audioClips?.length
                  ? html`
                      <div class="drawer-stack">
                        <p class="section-kicker">Live Audio Excerpts</p>
                        ${selectedWork.audioClips.map(
                          (clip) => html`
                            <wj-audio-clip
                              title=${clip.title}
                              date=${clip.date}
                              venue=${clip.venue}
                              src=${clip.src}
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
