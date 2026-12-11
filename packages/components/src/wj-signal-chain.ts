import { LitElement, css, html, svg } from 'lit';
import {
  MUTE_SPECS,
  PEDAL_SPECS,
  type MuteId,
  type MuteSpec,
  type PedalId,
  type PedalSpec,
} from './data/catalog.js';
import { iconArrowRight } from './icons.js';

export class WjSignalChain extends LitElement {
  static properties = {
    mute: { type: String, reflect: true },
    pedal: { type: String, reflect: true },
    slidePosition: { type: Number, attribute: 'slide-position' },
    slideNoteLabel: { type: String, attribute: 'slide-note-label' },
    synthPlaying: { type: Boolean, attribute: 'synth-playing' },
    synthHeld: { type: Boolean, attribute: 'synth-held' },
    pageTheme: { type: String, attribute: 'page-theme' },
    readWaveform: { attribute: false },
    slideFocused: { type: Boolean, state: true },
  };

  public mute: MuteId = 'open-bell';
  public pedal: PedalId = 'bypass';
  public slidePosition = 1;
  public slideNoteLabel = '1st · B♭3 (233.1 Hz)';
  public synthPlaying = false;
  public synthHeld = false;
  public pageTheme = 'blue-note-sleeve';
  public readWaveform: ((target: Uint8Array<ArrayBuffer>) => boolean) | null = null;
  private slideFocused = false;
  private scopeRafId: number | null = null;
  private readonly scopeBuffer = new Uint8Array(new ArrayBuffer(256));

  static styles = css`
    :host {
      display: block;
    }

    .chassis {
      background: var(--en-color-surface);
      border: 2px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0px);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-4, 1rem);
      transition:
        background-color 180ms var(--wj-ease-out, ease-out),
        border-color 180ms var(--wj-ease-out, ease-out);
    }

    .chassis[data-overdrive='true'] {
      border-color: var(--en-color-action);
    }

    .top-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
    }

    .route-chain {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      color: var(--en-color-text);
    }

    .route-arrow {
      display: inline-flex;
      align-items: center;
      color: var(--en-color-action-text);
    }

    .selectors {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }

    .selectors en-segmented-control::part(options) {
      background: transparent;
      border: none;
      padding: 0.25rem 0;
      gap: 0.45rem;
      overflow: visible;
    }

    .selectors en-segmented-control::part(option) {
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

    .selectors en-segmented-control::part(option):active {
      transform: scale(0.97);
    }

    .selectors en-segmented-control::part(option-selected) {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-bottom-color: var(--en-color-action);
    }

    .scope {
      position: relative;
      border-radius: var(--en-radius-control, 0px);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      overflow: hidden;
    }

    .scope svg {
      display: block;
      width: 100%;
      height: 3.25rem;
    }

    .wave-main {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      transform-box: fill-box;
      transform-origin: center;
    }

    .wave-echo {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 1.5;
      opacity: 0.34;
      stroke-dasharray: 4 4;
    }

    .scope[data-playing='true'] .wave-main {
      @media (prefers-reduced-motion: no-preference) {
        animation: brass-pulse 0.7s var(--wj-ease-in-out, ease-in-out) infinite alternate;
      }
    }

    .scope[data-live='true'] .wave-main {
      animation: none;
    }

    @keyframes brass-pulse {
      from {
        opacity: 0.72;
        transform: scaleY(0.92);
      }
      to {
        opacity: 1;
        transform: scaleY(1.06);
      }
    }

    .readout {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: var(--en-space-2, 0.5rem);
      margin-top: var(--en-space-2, 0.5rem);
    }

    .tagline {
      margin: 0;
      font-size: 0.9375rem;
      color: var(--en-color-text);
    }

    .eq-hint {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    .controls-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 10.5rem;
      gap: var(--en-space-4, 1rem);
      align-items: center;
    }

    .tone-actions {
      display: grid;
      gap: 0.5rem;
      width: 100%;
    }

    .tone-actions en-button {
      width: 100%;
    }

    .tone-actions en-button::part(control) {
      width: 100%;
      justify-content: center;
    }

    @media (max-width: 640px) {
      .controls-row {
        grid-template-columns: 1fr;
        align-items: stretch;
      }

      .tone-actions {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .trombone-control {
      display: grid;
      gap: 0.45rem;
    }

    .slide-header {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .slide-heading {
      font-family: var(--en-font-heading-small-family);
      font-size: 0.875rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .slide-meta {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--en-color-action-text);
      font-variant-numeric: tabular-nums;
    }

    .trombone-stage {
      position: relative;
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      padding: 0.4rem 0.5rem 0.35rem;
      overflow: hidden;
    }

    .trombone-svg {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }

    .tb-tube {
      fill: none;
      stroke: var(--en-color-text);
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .tb-inner-stocking {
      fill: none;
      stroke: var(--en-color-text-muted);
      stroke-width: 2.5;
      stroke-linecap: round;
      opacity: 0.65;
    }

    .tb-bell {
      fill: var(--en-color-text);
      stroke: var(--en-color-text);
      stroke-width: 1.5;
      stroke-linejoin: round;
    }

    .tb-bell-rim {
      stroke: var(--en-color-action);
      stroke-width: 3;
      stroke-linecap: round;
    }

    .tb-counterweight {
      fill: var(--en-color-surface);
      stroke: var(--en-color-text);
      stroke-width: 2;
    }

    .tb-counterweight-dot {
      fill: var(--en-color-action);
    }

    .tb-mute {
      fill: var(--en-color-action);
      stroke: var(--en-color-text);
      stroke-width: 1.5;
      stroke-linejoin: round;
    }

    .tb-mute-accent {
      fill: var(--en-color-surface);
    }

    .tb-sound-arc {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 2;
      stroke-linecap: round;
      opacity: 0.85;
    }

    @media (prefers-reduced-motion: no-preference) {
      .tb-outer-slide {
        transition: transform 150ms var(--wj-ease-out, cubic-bezier(0.23, 1, 0.32, 1));
      }
    }

    .tb-brace-handle {
      fill: var(--en-color-action);
      stroke: var(--en-color-text);
      stroke-width: 1.75;
    }

    .tb-brace-grip {
      stroke: var(--en-color-on-action);
      stroke-width: 1.5;
      stroke-linecap: round;
    }

    .tb-brace-focus {
      fill: none;
      stroke: var(--en-color-action);
      stroke-width: 2.25;
      stroke-dasharray: 4 3;
    }

    .tb-water-key {
      fill: none;
      stroke: var(--en-color-text);
      stroke-width: 1.75;
      stroke-linecap: round;
    }

    .tb-tick {
      stroke: var(--en-color-line);
      stroke-width: 1.5;
    }

    .tb-tick[data-active='true'] {
      stroke: var(--en-color-action);
      stroke-width: 2.5;
    }

    .tb-pos-label {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 10px;
      font-weight: 700;
      fill: var(--en-color-text-muted);
      text-anchor: middle;
    }

    .tb-pos-label[data-active='true'] {
      fill: var(--en-color-action-text);
      font-size: 11px;
    }

    .trombone-slider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 20%;
      width: 45%;
      z-index: 2;
    }

    .trombone-slider::part(field) {
      display: block;
      height: 100%;
      width: 100%;
      gap: 0;
      margin: 0;
      padding: 0;
    }

    .trombone-slider::part(label),
    .trombone-slider .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .trombone-slider::part(row) {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
    }

    .trombone-slider::part(control) {
      display: block;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      opacity: 0;
      cursor: ew-resize;
    }

    .trombone-slider::part(control):active {
      cursor: grabbing;
    }
  `;

  private get activeMute(): MuteSpec {
    return MUTE_SPECS.find((m) => m.id === this.mute) ?? MUTE_SPECS[0];
  }

  private get activePedal(): PedalSpec {
    return PEDAL_SPECS.find((p) => p.id === this.pedal) ?? PEDAL_SPECS[0];
  }

  private handleMuteChange(event: Event): void {
    const custom = event as CustomEvent<{ proposed?: string; value?: string }>;
    const next = (custom.detail?.proposed ??
      custom.detail?.value ??
      (event.target as HTMLElement & { value?: string }).value) as MuteId | undefined;
    if (!next || next === this.mute) return;
    this.mute = next;
    this.dispatchEvent(
      new CustomEvent('wj-mute-change', {
        detail: { mute: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handlePedalChange(event: Event): void {
    const custom = event as CustomEvent<{ proposed?: string; value?: string }>;
    const next = (custom.detail?.proposed ??
      custom.detail?.value ??
      (event.target as HTMLElement & { value?: string }).value) as PedalId | undefined;
    if (!next || next === this.pedal) return;
    this.pedal = next;
    this.dispatchEvent(
      new CustomEvent('wj-pedal-change', {
        detail: { pedal: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleSlideInput(event: Event): void {
    const target = event.target as HTMLElement & { value?: number };
    const custom = event as CustomEvent<{ proposed?: number; value?: number }>;
    const next = Number(
      custom.detail?.proposed ?? custom.detail?.value ?? target.value ?? this.slidePosition,
    );
    if (Number.isNaN(next)) return;
    this.slidePosition = next;
    this.dispatchEvent(
      new CustomEvent('wj-slide-change', {
        detail: { position: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleTestTone(): void {
    this.dispatchEvent(
      new CustomEvent('wj-play-synth', {
        detail: {
          mute: this.mute,
          pedal: this.pedal,
          slidePosition: this.slidePosition,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override updated(): void {
    if (typeof window === 'undefined') return;
    if (this.synthPlaying && this.readWaveform) {
      this.startLiveScope();
    } else {
      this.stopLiveScope();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopLiveScope();
  }

  private startLiveScope(): void {
    if (this.scopeRafId !== null || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const scopeEl = this.renderRoot.querySelector<HTMLElement>('.scope');
    const pathEl = this.renderRoot.querySelector<SVGPathElement>('.wave-main');
    if (!scopeEl || !pathEl) return;

    const tick = () => {
      if (!this.synthPlaying || !this.readWaveform) {
        this.stopLiveScope();
        return;
      }
      if (this.readWaveform(this.scopeBuffer)) {
        scopeEl.setAttribute('data-live', 'true');
        const step = 4;
        let d = '';
        const count = Math.floor(this.scopeBuffer.length / step);
        for (let i = 0; i < count; i += 1) {
          const sample = (this.scopeBuffer[i * step] - 128) / 128;
          const x = 4 + (392 * i) / (count - 1);
          const y = 28 + sample * 22;
          d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
        }
        pathEl.setAttribute('d', d.trim());
      }
      this.scopeRafId = window.requestAnimationFrame(tick);
    };
    this.scopeRafId = window.requestAnimationFrame(tick);
  }

  private stopLiveScope(): void {
    if (this.scopeRafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.scopeRafId);
      this.scopeRafId = null;
    }
    const scopeEl = this.renderRoot?.querySelector<HTMLElement>('.scope');
    if (scopeEl) {
      scopeEl.removeAttribute('data-live');
    }
  }

  private handleChassisKeydown(event: KeyboardEvent): void {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key >= '1' && event.key <= '7') {
      const next = Number(event.key);
      if (next !== this.slidePosition) {
        this.slidePosition = next;
        this.dispatchEvent(
          new CustomEvent('wj-slide-change', {
            detail: { position: next },
            bubbles: true,
            composed: true,
          }),
        );
      }
    }
  }

  private handleHoldTone(): void {
    this.dispatchEvent(
      new CustomEvent('wj-hold-synth', {
        detail: {
          mute: this.mute,
          pedal: this.pedal,
          slidePosition: this.slidePosition,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderWavePath(mute: MuteId, pedal: PedalId): { main: string; echo?: string } {
    if (pedal === 'particle-1') {
      return {
        main: 'M 4 28 L 22 10 L 30 46 L 44 28 L 66 12 L 74 44 L 96 28 L 122 10 L 130 46 L 154 28 L 180 12 L 194 44 L 222 28 L 248 10 L 260 46 L 288 28 L 316 12 L 332 44 L 364 28 L 396 28',
        echo: 'M 16 28 L 34 15 L 42 41 L 56 28 L 78 16 L 86 40 L 108 28 L 134 15 L 142 41 L 166 28 L 192 16 L 206 40 L 234 28 L 260 15 L 272 41 L 300 28 L 328 16 L 344 40 L 376 28 L 396 28',
      };
    }
    if (pedal === 'boss-me-50') {
      return {
        main: 'M 4 28 L 20 10 L 54 10 L 62 46 L 96 46 L 104 10 L 142 10 L 150 46 L 188 46 L 196 10 L 234 10 L 242 46 L 280 46 L 288 10 L 326 10 L 334 46 L 372 46 L 382 28 L 396 28',
        echo: 'M 18 28 L 34 14 L 68 14 L 76 42 L 110 42 L 118 14 L 156 14 L 164 42 L 202 42 L 210 14 L 248 14 L 256 42 L 294 42 L 302 14 L 340 14 L 348 42 L 386 42 L 396 28',
      };
    }
    switch (mute) {
      case 'harmon':
        return {
          main: 'M 4 28 L 28 24 L 44 33 L 64 14 L 82 40 L 102 18 L 122 36 L 144 12 L 166 42 L 188 20 L 210 35 L 232 15 L 254 39 L 276 22 L 298 32 L 320 19 L 344 34 L 368 24 L 396 28',
        };
      case 'plunger':
        return {
          main: 'M 4 28 C 28 6, 48 6, 72 28 C 96 50, 118 48, 144 28 C 170 8, 196 10, 224 28 C 252 46, 278 46, 308 28 C 336 12, 364 14, 396 28',
          echo: 'M 4 28 C 34 14, 54 14, 78 28 C 102 42, 124 42, 150 28 C 176 14, 202 16, 230 28 C 258 40, 284 40, 314 28 C 342 18, 368 20, 396 28',
        };
      case 'cd-r':
        return {
          main: 'M 4 28 Q 20 12, 36 28 T 68 28 Q 84 44, 100 28 T 132 28 Q 148 10, 164 28 T 196 28 Q 212 46, 228 28 T 260 28 Q 276 12, 292 28 T 324 28 Q 340 44, 356 28 T 396 28',
          echo: 'M 10 28 Q 26 18, 42 28 T 74 28 Q 90 38, 106 28 T 138 28 Q 154 18, 170 28 T 202 28 Q 218 38, 234 28 T 266 28 Q 282 18, 298 28 T 330 28 Q 346 38, 362 28 T 396 28',
        };
      case 'chicago-stinger':
        return {
          main: 'M 4 28 L 34 12 L 50 44 L 84 12 L 100 44 L 134 12 L 150 44 L 184 12 L 200 44 L 234 12 L 250 44 L 284 12 L 300 44 L 334 12 L 350 44 L 384 18 L 396 28',
        };
      case 'open-bell':
      default:
        return {
          main: 'M 4 28 Q 36 8, 68 28 T 132 28 T 196 28 T 260 28 T 324 28 T 396 28',
        };
    }
  }

  private renderBellMute(mute: MuteId) {
    switch (mute) {
      case 'harmon':
        return svg`
          <g class="tb-bell-mute" data-mute="harmon">
            <path class="tb-mute" d="M 196 24 C 210 18, 226 20, 232 28 L 232 36 C 226 44, 210 46, 196 40 Z"></path>
            <rect class="tb-mute" x="232" y="29" width="12" height="6"></rect>
          </g>
        `;
      case 'plunger':
        return svg`
          <g class="tb-bell-mute" data-mute="plunger">
            <path class="tb-mute" d="M 213 12 C 228 12, 235 20, 235 32 C 235 44, 228 52, 213 52 Z"></path>
            <line class="tb-tube" x1="213" y1="12" x2="213" y2="52" stroke-width="2.5"></line>
          </g>
        `;
      case 'cd-r':
        return svg`
          <g class="tb-bell-mute" data-mute="cd-r" transform="rotate(-11 218 32)">
            <ellipse class="tb-mute" cx="218" cy="32" rx="6.5" ry="22"></ellipse>
            <ellipse class="tb-mute-accent" cx="218" cy="32" rx="2.2" ry="6"></ellipse>
          </g>
        `;
      case 'chicago-stinger':
        return svg`
          <g class="tb-bell-mute" data-mute="chicago-stinger">
            <path class="tb-mute" d="M 192 21 L 244 27 L 244 37 L 192 43 Z"></path>
            <line class="tb-tube" x1="204" y1="22.5" x2="204" y2="41.5" stroke-width="2"></line>
          </g>
        `;
      case 'open-bell':
      default:
        return this.synthPlaying
          ? svg`
              <g class="tb-bell-mute" data-mute="open-bell">
                <path class="tb-sound-arc" d="M 216 20 A 16 16 0 0 1 216 44"></path>
                <path class="tb-sound-arc" d="M 224 14 A 24 24 0 0 1 224 50"></path>
              </g>
            `
          : svg``;
    }
  }

  override render() {
    const mute = this.activeMute;
    const pedal = this.activePedal;
    const wave = this.renderWavePath(mute.id, pedal.id);
    const clampedPosition = Math.min(7, Math.max(1, Math.round(this.slidePosition)));
    const slideOffset = (clampedPosition - 1) * 45;
    const positions = [1, 2, 3, 4, 5, 6, 7];

    const overdriveTheme =
      this.pageTheme === 'blue-note-cyan' ? 'blue-note-sleeve' : 'blue-note-cyan';
    const chassisTheme = pedal.overdrive ? overdriveTheme : this.pageTheme;

    return html`
      <section
        class="chassis"
        aria-label="Interactive King 2B mute and pedal signal chain"
        data-en-theme=${chassisTheme}
        data-overdrive=${pedal.overdrive ? 'true' : 'false'}
        @keydown=${this.handleChassisKeydown}
      >
        <div class="top-bar">
          <div class="route-chain">
            <strong>King 2B</strong>
            <span class="route-arrow" aria-hidden="true">${iconArrowRight()}</span>
            <span>${mute.label}</span>
            <span class="route-arrow" aria-hidden="true">${iconArrowRight()}</span>
            <span>${pedal.label}</span>
          </div>
          <en-badge variant=${pedal.overdrive ? 'danger' : 'accent'}>
            ${pedal.overdrive ? pedal.badge : mute.badge}
          </en-badge>
        </div>

        <div class="selectors">
          <en-segmented-control
            label="Mute at the bell"
            .value=${this.mute}
            @en-change=${this.handleMuteChange}
          >
            ${MUTE_SPECS.map(
              (m) => html`
                <en-segmented-item value=${m.id} label=${m.shortLabel}>
                  ${m.shortLabel}
                </en-segmented-item>
              `,
            )}
          </en-segmented-control>

          <en-segmented-control
            label="Guitar pedal stage"
            .value=${this.pedal}
            @en-change=${this.handlePedalChange}
          >
            ${PEDAL_SPECS.map(
              (p) => html`
                <en-segmented-item value=${p.id} label=${p.shortLabel}>
                  ${p.shortLabel}
                </en-segmented-item>
              `,
            )}
          </en-segmented-control>
        </div>

        <div class="scope" data-playing=${this.synthPlaying ? 'true' : 'false'}>
          <svg viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true">
            ${wave.echo ? svg`<path class="wave-echo" d=${wave.echo}></path>` : ''}
            <path class="wave-main" d=${wave.main}></path>
          </svg>
          <div class="readout">
            <p class="tagline">${pedal.overdrive ? pedal.tagline : mute.tagline}</p>
            <span class="eq-hint">${mute.eqHint}</span>
          </div>
        </div>

        <div class="controls-row">
          <div class="trombone-control">
            <div class="slide-header" aria-hidden="true">
              <span class="slide-heading">Slide Position</span>
              <span class="slide-meta">${this.slideNoteLabel}</span>
            </div>

            <div class="trombone-stage" data-position=${clampedPosition}>
              <svg class="trombone-svg" viewBox="0 0 600 116" aria-hidden="true">
                <!-- Tuning slide U-bow & King 2B counterweight -->
                <path
                  class="tb-tube"
                  stroke-width="4.5"
                  d="M 136 32 L 32 32 A 11 11 0 0 0 32 54 L 115 54 L 115 68"
                ></path>
                <circle class="tb-counterweight" cx="46" cy="43" r="9.5"></circle>
                <circle class="tb-counterweight-dot" cx="46" cy="43" r="3"></circle>
                <!-- Bell section brace -->
                <line class="tb-tube" stroke-width="3" x1="102" y1="32" x2="102" y2="54"></line>

                <!-- Flared King 2B Bell -->
                <path
                  class="tb-bell"
                  d="M 134 28 C 166 28, 188 18, 205 8 L 208 8 L 208 56 L 205 56 C 188 46, 166 36, 134 36 Z"
                ></path>
                <line class="tb-bell-rim" x1="208" y1="7" x2="208" y2="57"></line>

                <!-- Active Bell Mute -->
                ${this.renderBellMute(mute.id)}

                <!-- Mouthpiece (Giddings Chubasco) -->
                <path
                  class="tb-tube"
                  stroke-width="3.5"
                  d="M 115 84 L 78 84"
                ></path>
                <path
                  class="tb-bell"
                  d="M 78 80 L 68 76 L 68 92 L 78 88 Z"
                ></path>

                <!-- Stationary inner slide stockings -->
                <line class="tb-inner-stocking" x1="115" y1="68" x2="398" y2="68"></line>
                <line class="tb-inner-stocking" x1="115" y1="84" x2="398" y2="84"></line>
                <line class="tb-tube" stroke-width="3.5" x1="115" y1="64" x2="115" y2="88"></line>

                <!-- Telescoping outer handslide -->
                <g
                  class="tb-outer-slide"
                  data-offset=${slideOffset}
                  style=${`transform: translateX(${slideOffset}px);`}
                >
                  <path
                    class="tb-tube"
                    stroke-width="5.5"
                    d="M 120 68 L 306 68 A 8 8 0 0 1 306 84 L 120 84"
                  ></path>
                  <!-- Water key (spit valve) -->
                  <path class="tb-water-key" d="M 302 87 L 316 92"></path>
                  <!-- Interactive outer slide hand-brace -->
                  ${this.slideFocused
                    ? svg`<rect class="tb-brace-focus" x="108" y="55" width="24" height="42"></rect>`
                    : ''}
                  <rect class="tb-brace-handle" x="113" y="60" width="14" height="32"></rect>
                  <line class="tb-brace-grip" x1="117.5" y1="66" x2="117.5" y2="86"></line>
                  <line class="tb-brace-grip" x1="122.5" y1="66" x2="122.5" y2="86"></line>
                </g>

                <!-- 1-7 Slide Position Ticks (3rd position aligns directly with the bell rim) -->
                <g class="tb-ticks">
                  ${positions.map((pos) => {
                    const x = 120 + (pos - 1) * 45;
                    const active = pos === clampedPosition;
                    return svg`
                      <line
                        class="tb-tick"
                        data-active=${active ? 'true' : 'false'}
                        x1=${x}
                        y1="95"
                        x2=${x}
                        y2="100"
                      ></line>
                      <text
                        class="tb-pos-label"
                        data-active=${active ? 'true' : 'false'}
                        x=${x}
                        y="112"
                      >
                        ${pos}
                      </text>
                    `;
                  })}
                </g>
              </svg>

              <en-slider
                class="trombone-slider"
                label="Slide Position"
                min="1"
                max="7"
                step="1"
                .value=${this.slidePosition}
                value-text=${this.slideNoteLabel}
                @en-input=${this.handleSlideInput}
                @en-change=${this.handleSlideInput}
                @focusin=${() => {
                  this.slideFocused = true;
                }}
                @focusout=${() => {
                  this.slideFocused = false;
                }}
              >
                <span slot="label">Slide Position</span>
                <span slot="description" class="sr-only">${this.slideNoteLabel}</span>
              </en-slider>
            </div>
          </div>
          <div class="tone-actions">
            <en-button
              variant=${pedal.overdrive ? 'danger' : 'primary'}
              @click=${this.handleTestTone}
            >
              ${this.synthPlaying && !this.synthHeld ? 'Stop Tone' : 'Play Test Tone'}
            </en-button>
            <en-button
              variant=${this.synthHeld ? 'primary' : 'secondary'}
              aria-pressed=${this.synthHeld ? 'true' : 'false'}
              @click=${this.handleHoldTone}
            >
              ${this.synthHeld ? 'Release Tone' : 'Hold Tone'}
            </en-button>
          </div>
        </div>
      </section>
    `;
  }
}
