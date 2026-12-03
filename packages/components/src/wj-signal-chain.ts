import { LitElement, css, html } from 'lit';
import {
  SIGNAL_MODES,
  type SignalMode,
  type SignalModeId,
} from './data/catalog.js';
import { TromboneSynth } from './audio/trombone-synth.js';

export class WjSignalChain extends LitElement {
  static properties = {
    mode: { type: String, reflect: true },
    slidePosition: { type: Number, attribute: 'slide-position' },
    slideNoteLabel: { type: String, attribute: 'slide-note-label' },
    playing: { type: Boolean, state: true },
  };

  public mode: SignalModeId = 'open-bell';
  public slidePosition = 1;
  public slideNoteLabel = '1st · B♭2 (116.5 Hz)';
  private playing = false;
  private synth: TromboneSynth | null = null;

  static styles = css`
    :host {
      display: block;
    }

    .chassis {
      background: var(--en-color-surface);
      border: var(--en-border-width, 1px) solid var(--en-color-line);
      border-radius: var(--en-radius-container, 0.75rem);
      padding: var(--en-space-5, 1.25rem);
      display: grid;
      gap: var(--en-space-4, 1rem);
      transition:
        background-color 180ms ease,
        border-color 180ms ease;
    }

    .top-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-3, 0.75rem);
    }

    .label-group {
      display: flex;
      align-items: center;
      gap: var(--en-space-2, 0.5rem);
      flex-wrap: wrap;
    }

    .led {
      width: 0.625rem;
      height: 0.625rem;
      border-radius: 9999px;
      background: var(--en-color-success-text);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--en-color-success-text) 20%, transparent);
      flex: none;
    }

    .chassis[data-overdrive='true'] .led {
      background: var(--en-color-danger-text);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--en-color-danger-text) 25%, transparent);
    }

    .chassis-title {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.8125rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--en-color-text-muted);
      margin: 0;
    }

    .scope {
      position: relative;
      border-radius: var(--en-radius-control, 0.375rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      overflow: hidden;
    }

    .scope svg {
      display: block;
      width: 100%;
      height: 3.5rem;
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
      opacity: 0.32;
      stroke-dasharray: 4 4;
    }

    .scope[data-playing='true'] .wave-main {
      @media (prefers-reduced-motion: no-preference) {
        animation: brass-pulse 0.75s ease-in-out infinite alternate;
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

    .lore {
      margin: 0;
      font-size: 0.875rem;
      color: var(--en-color-text-muted);
      border-inline-start: 2px solid var(--en-color-action);
      padding-inline-start: var(--en-space-3, 0.75rem);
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

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.synth?.dispose();
    this.synth = null;
  }

  private get activeMode(): SignalMode {
    return SIGNAL_MODES.find((m) => m.id === this.mode) ?? SIGNAL_MODES[0];
  }

  private handleModeChange(event: Event): void {
    const custom = event as CustomEvent<{ value?: string }>;
    const next = (custom.detail?.value ??
      (event.target as HTMLElement & { value?: string }).value) as SignalModeId | undefined;
    if (!next || next === this.mode) return;
    this.mode = next;
    this.dispatchEvent(
      new CustomEvent('wj-signal-change', {
        detail: { mode: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleSlideInput(event: Event): void {
    const target = event.target as HTMLElement & { value?: number };
    const custom = event as CustomEvent<{ value?: number }>;
    const next = Number(custom.detail?.value ?? target.value ?? this.slidePosition);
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
    if (!this.synth) {
      this.synth = new TromboneSynth();
    }
    if (this.playing) {
      this.synth.stop();
      this.playing = false;
      return;
    }
    const started = this.synth.playTestTone(this.mode, this.slidePosition, () => {
      this.playing = false;
    });
    this.playing = started;
  }

  private renderWavePath(mode: SignalModeId): { main: string; echo?: string } {
    switch (mode) {
      case 'harmon':
        return {
          main: 'M 4 28 L 28 24 L 44 33 L 64 14 L 82 40 L 102 18 L 122 36 L 144 12 L 166 42 L 188 20 L 210 35 L 232 15 L 254 39 L 276 22 L 298 32 L 320 19 L 344 34 L 368 24 L 396 28',
        };
      case 'plunger':
        return {
          main: 'M 4 28 C 28 6, 48 6, 72 28 C 96 50, 118 48, 144 28 C 170 8, 196 10, 224 28 C 252 46, 278 46, 308 28 C 336 12, 364 14, 396 28',
          echo: 'M 4 28 C 34 14, 54 14, 78 28 C 102 42, 124 42, 150 28 C 176 14, 202 16, 230 28 C 258 40, 284 40, 314 28 C 342 18, 368 20, 396 28',
        };
      case 'fuzz-delay':
        return {
          main: 'M 4 28 L 20 10 L 54 10 L 62 46 L 96 46 L 104 10 L 142 10 L 150 46 L 188 46 L 196 10 L 234 10 L 242 46 L 280 46 L 288 10 L 326 10 L 334 46 L 372 46 L 382 28 L 396 28',
          echo: 'M 18 28 L 34 14 L 68 14 L 76 42 L 110 42 L 118 14 L 156 14 L 164 42 L 202 42 L 210 14 L 248 14 L 256 42 L 294 42 L 302 14 L 340 14 L 348 42 L 386 42 L 396 28',
        };
      case 'open-bell':
      default:
        return {
          main: 'M 4 28 Q 36 8, 68 28 T 132 28 T 196 28 T 260 28 T 324 28 T 396 28',
        };
    }
  }

  override render() {
    const active = this.activeMode;
    const wave = this.renderWavePath(active.id);

    return html`
      <section
        class="chassis"
        aria-label="Interactive trombone mute and pedal signal chain"
        data-en-theme=${active.overdrive ? 'stompbox-overdrive' : 'brass-stompbox'}
        data-overdrive=${active.overdrive ? 'true' : 'false'}
      >
        <div class="top-bar">
          <div class="label-group">
            <span class="led" aria-hidden="true"></span>
            <h2 class="chassis-title">Signal Chain · Mute &amp; Pedal Bench</h2>
          </div>
          <en-badge variant=${active.overdrive ? 'danger' : 'accent'}>
            ${active.badge}
          </en-badge>
        </div>

        <en-segmented-control
          label="Trombone mute or pedal mode"
          .value=${this.mode}
          @en-change=${this.handleModeChange}
        >
          ${SIGNAL_MODES.map(
            (m) => html`
              <en-segmented-item value=${m.id} label=${m.shortLabel}>
                ${m.shortLabel}
              </en-segmented-item>
            `,
          )}
        </en-segmented-control>

        <div class="scope" data-playing=${this.playing ? 'true' : 'false'}>
          <svg viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true">
            ${wave.echo ? html`<path class="wave-echo" d=${wave.echo}></path>` : ''}
            <path class="wave-main" d=${wave.main}></path>
          </svg>
          <div class="readout">
            <p class="tagline">${active.tagline}</p>
            <span class="eq-hint">${active.eqHint}</span>
          </div>
        </div>

        <p class="lore">${active.lore}</p>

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
            variant=${active.overdrive ? 'danger' : 'primary'}
            @click=${this.handleTestTone}
          >
            ${this.playing ? 'Stop Tone' : 'Play Test Tone'}
          </en-button>
        </div>
      </section>
    `;
  }
}
