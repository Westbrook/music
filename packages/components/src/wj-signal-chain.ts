import { LitElement, css, html } from 'lit';
import {
  MUTE_SPECS,
  PEDAL_SPECS,
  type MuteId,
  type MuteSpec,
  type PedalId,
  type PedalSpec,
} from './data/catalog.js';

export class WjSignalChain extends LitElement {
  static properties = {
    mute: { type: String, reflect: true },
    pedal: { type: String, reflect: true },
    slidePosition: { type: Number, attribute: 'slide-position' },
    slideNoteLabel: { type: String, attribute: 'slide-note-label' },
    synthPlaying: { type: Boolean, attribute: 'synth-playing' },
  };

  public mute: MuteId = 'open-bell';
  public pedal: PedalId = 'bypass';
  public slidePosition = 1;
  public slideNoteLabel = '1st · B♭2 (116.5 Hz)';
  public synthPlaying = false;

  static styles = css`
    :host {
      display: block;
    }

    .chassis {
      background: var(--en-color-surface);
      border: 2px solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.375rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-4, 1rem);
      transition:
        background-color 180ms ease,
        border-color 180ms ease;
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
      gap: 0.5rem;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      color: var(--en-color-text);
    }

    .route-arrow {
      color: var(--en-color-action-text);
      font-weight: 700;
    }

    .selectors {
      display: grid;
      gap: var(--en-space-4, 1rem);
    }

    .selectors en-segmented-control::part(options) {
      background: transparent;
      border: none;
      padding: 0.35rem 0.15rem;
      gap: 0.5rem;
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
        background-color 150ms ease,
        color 150ms ease,
        border-color 150ms ease;
    }

    @media (prefers-reduced-motion: no-preference) {
      .selectors en-segmented-control::part(option) {
        transition:
          background-color 150ms ease,
          color 150ms ease,
          border-color 150ms ease,
          rotate 180ms cubic-bezier(0.2, 0.8, 0.2, 1),
          scale 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
    }

    .selectors en-segmented-control::part(option-selected) {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-bottom-color: var(--en-color-action);
      rotate: -3deg;
      scale: 1.05;
      z-index: 1;
      box-shadow: 3px 3px 0 var(--en-color-text);
    }

    .scope {
      position: relative;
      border-radius: var(--en-radius-control, 0.25rem);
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
        animation: brass-pulse 0.7s ease-in-out infinite alternate;
      }
    }

    @keyframes brass-pulse {
      from {
        opacity: 0.72;
        transform: scaleY(0.92);
        transform-origin: center;
      }
      to {
        opacity: 1;
        transform: scaleY(1.06);
        transform-origin: center;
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
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--en-space-4, 1rem);
      align-items: end;
    }

    @media (max-width: 640px) {
      .controls-row {
        grid-template-columns: 1fr;
        align-items: stretch;
      }
    }

    .slide-meta {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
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

  override render() {
    const mute = this.activeMute;
    const pedal = this.activePedal;
    const wave = this.renderWavePath(mute.id, pedal.id);

    return html`
      <section
        class="chassis"
        aria-label="Interactive King 2B mute and pedal signal chain"
        data-en-theme=${pedal.overdrive ? 'blue-note-cyan' : 'blue-note-sleeve'}
        data-overdrive=${pedal.overdrive ? 'true' : 'false'}
      >
        <div class="top-bar">
          <div class="route-chain">
            <strong>King 2B</strong>
            <span class="route-arrow" aria-hidden="true">→</span>
            <span>${mute.label}</span>
            <span class="route-arrow" aria-hidden="true">→</span>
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
            ${wave.echo ? html`<path class="wave-echo" d=${wave.echo}></path>` : ''}
            <path class="wave-main" d=${wave.main}></path>
          </svg>
          <div class="readout">
            <p class="tagline">${pedal.overdrive ? pedal.tagline : mute.tagline}</p>
            <span class="eq-hint">${mute.eqHint}</span>
          </div>
        </div>

        <div class="controls-row">
          <div>
            <en-slider
              label="Slide Position"
              min="1"
              max="7"
              step="1"
              .value=${this.slidePosition}
              value-text=${this.slideNoteLabel}
              @en-input=${this.handleSlideInput}
              @en-change=${this.handleSlideInput}
            >
              <span slot="label">Slide Position</span>
              <span slot="description" class="slide-meta">${this.slideNoteLabel}</span>
            </en-slider>
          </div>
          <en-button
            variant=${pedal.overdrive ? 'danger' : 'primary'}
            @click=${this.handleTestTone}
          >
            ${this.synthPlaying ? 'Stop Tone' : 'Play Test Tone'}
          </en-button>
        </div>
      </section>
    `;
  }
}
