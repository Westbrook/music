import { LitElement, css, html } from 'lit';
import type { AudioSnapshot } from './audio/audio-manager.js';
import { iconArrowUpRight, iconPause, iconPlay } from './icons.js';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export class WjNowPlaying extends LitElement {
  static properties = {
    snapshot: { attribute: false },
    expanded: { type: Boolean, state: true },
  };

  public snapshot: AudioSnapshot = {
    activeTrack: null,
    isPlaying: false,
    synthSustained: false,
    currentTime: 0,
    duration: 0,
    error: '',
  };

  private expanded = false;

  static styles = css`
    :host {
      display: block;
      position: sticky;
      bottom: 0;
      z-index: 30;
    }

    .bar {
      box-sizing: border-box;
      background: var(--en-color-surface);
      border-top: 2px solid var(--en-color-action);
      padding-bottom: env(safe-area-inset-bottom, 0px);
    }

    .inner {
      max-width: 74rem;
      margin-inline: auto;
      padding: 0.65rem clamp(1rem, 3vw, 2.25rem);
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto auto;
      align-items: center;
      gap: 0.75rem;
    }

    .disc {
      width: 2.25rem;
      height: 2.25rem;
      border-radius: 9999px;
      background: radial-gradient(
        circle at center,
        var(--en-color-action) 0 26%,
        var(--en-color-canvas) 26% 32%,
        #111318 32% 100%
      );
      border: 2px solid var(--en-color-line);
      flex: none;
      position: relative;
    }

    .disc::after {
      content: '';
      position: absolute;
      inset: 42%;
      border-radius: 9999px;
      background: var(--en-color-canvas);
    }

    .disc[data-spinning='true'] {
      @media (prefers-reduced-motion: no-preference) {
        animation: spin-wax 3.2s linear infinite;
      }
    }

    @keyframes spin-wax {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .info {
      min-width: 0;
      display: grid;
      gap: 0.125rem;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 0;
    }

    .title {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1rem;
      line-height: 1.15;
      color: var(--en-color-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sub {
      margin: 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .error {
      margin: 0;
      font-size: 0.75rem;
      color: var(--en-color-danger-text);
    }

    .primary-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex: none;
    }

    .primary-play-btn {
      min-inline-size: 5.5rem;
    }

    .primary-play-btn::part(control) {
      width: 100%;
      justify-content: center;
      transition: transform 120ms var(--wj-ease-out, ease-out);
    }

    .primary-play-btn::part(control):active {
      transform: scale(0.97);
    }

    .btn-inner {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .icon-swap {
      position: relative;
      display: inline-grid;
      place-items: center;
      width: 14px;
      height: 14px;
    }

    .icon-layer {
      grid-area: 1 / 1;
      display: inline-flex;
      transition:
        opacity 180ms var(--wj-ease-out, ease-out),
        transform 180ms var(--wj-ease-out, ease-out),
        filter 180ms var(--wj-ease-out, ease-out);
    }

    .icon-layer[data-shown='false'] {
      opacity: 0;
      transform: scale(0.35);
      filter: blur(3px);
    }

    .ext-link-content {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
    }

    .secondary-controls {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      flex-wrap: nowrap;
    }

    .expand-toggle {
      display: none;
    }

    .scrub {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 11rem;
    }

    .scrub en-slider {
      flex: 1;
      min-width: 6.5rem;
    }

    .time {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* Compact 70px mobile bar with expandable drawer controls */
    @media (max-width: 720px) {
      .bar[data-expanded='false'] {
        height: calc(70px + env(safe-area-inset-bottom, 0px));
        overflow: hidden;
      }

      .bar[data-expanded='false'] .inner {
        height: 70px;
        padding-block: 0;
        padding-inline: 0.875rem;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 0.625rem;
      }

      .bar[data-expanded='false'] .sub,
      .bar[data-expanded='false'] .status-badge,
      .bar[data-expanded='false'] .secondary-controls {
        display: none;
      }

      .bar[data-expanded='true'] .inner {
        padding: 0.75rem 0.875rem;
        grid-template-columns: auto minmax(0, 1fr) auto;
      }

      .bar[data-expanded='true'] .secondary-controls {
        order: 4;
        grid-column: 1 / -1;
        padding-top: 0.5rem;
        border-top: 1px solid var(--en-color-line);
        @media (prefers-reduced-motion: no-preference) {
          animation: drawer-reveal 200ms var(--wj-ease-drawer, cubic-bezier(0.32, 0.72, 0, 1));
        }
      }

      .expand-toggle {
        display: inline-flex;
      }
    }

    @keyframes drawer-reveal {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;

  private emit(name: string, detail?: unknown): void {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private handleSeek(event: Event): void {
    const custom = event as CustomEvent<{ proposed?: number; value?: number }>;
    const target = event.target as HTMLElement & { value?: number };
    const next = Number(custom.detail?.proposed ?? custom.detail?.value ?? target.value ?? 0);
    if (!Number.isNaN(next)) {
      this.emit('wj-audio-seek', { seconds: next });
    }
  }

  private toggleExpanded(): void {
    this.expanded = !this.expanded;
  }

  override render() {
    const { activeTrack, isPlaying, currentTime, duration, error } = this.snapshot;

    if (!activeTrack) {
      return html`
        <aside class="bar" data-expanded=${this.expanded ? 'true' : 'false'} aria-label="Now playing audio deck">
          <div class="inner">
            <div class="disc" data-spinning="false" aria-hidden="true"></div>
            <div class="info">
              <p class="title">Turntable Ready · King 2B &amp; Live Recordings</p>
              <p class="sub">
                Pick any live recording or test a mute &amp; pedal — one stream plays at a time.
              </p>
            </div>
            <div class="primary-actions">
              <en-button
                size="small"
                variant="primary"
                @click=${() => this.emit('wj-audio-spin-default')}
              >
                Spin Track
              </en-button>
            </div>
          </div>
        </aside>
      `;
    }

    const canStop = isPlaying || currentTime > 0;

    return html`
      <aside class="bar" data-expanded=${this.expanded ? 'true' : 'false'} aria-label="Now playing audio deck">
        <div class="inner">
          <div class="disc" data-spinning=${isPlaying ? 'true' : 'false'} aria-hidden="true"></div>
          <div class="info">
            <div class="title-row">
              <en-badge class="status-badge" variant=${isPlaying ? 'accent' : 'neutral'}>
                ${isPlaying ? 'Now Playing' : 'Paused'}
              </en-badge>
              <p class="title">${activeTrack.title}</p>
            </div>
            <p class="sub">${activeTrack.subtitle}</p>
            ${error ? html`<p class="error" role="alert">${error}</p>` : ''}
          </div>

          <div class="secondary-controls">
            ${activeTrack.kind === 'clip' && duration > 0
              ? html`
                  <div class="scrub">
                    <en-slider
                      size="small"
                      label="Playback position"
                      min="0"
                      max=${Math.floor(duration)}
                      step="1"
                      .value=${Math.floor(currentTime)}
                      value-text="${formatTime(currentTime)} of ${formatTime(duration)}"
                      @en-change=${this.handleSeek}
                    >
                      <span slot="label" class="sr-only">Playback position</span>
                    </en-slider>
                    <span class="time">${formatTime(currentTime)} / ${formatTime(duration)}</span>
                  </div>
                `
              : ''}

            ${activeTrack.src
              ? html`
                  <en-link
                    href=${activeTrack.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                  >
                    <span class="ext-link-content">MP3 ${iconArrowUpRight()}</span>
                  </en-link>
                `
              : ''}

            ${canStop
              ? html`
                  <en-button
                    size="small"
                    variant="secondary"
                    @click=${() => this.emit('wj-audio-stop')}
                  >
                    Stop
                  </en-button>
                `
              : ''}
          </div>

          <div class="primary-actions">
            <en-button
              class="primary-play-btn"
              size="small"
              variant="primary"
              @click=${() => this.emit('wj-audio-toggle')}
            >
              <span class="btn-inner">
                <span class="icon-swap" aria-hidden="true">
                  <span class="icon-layer" data-shown=${isPlaying ? 'false' : 'true'}>${iconPlay()}</span>
                  <span class="icon-layer" data-shown=${isPlaying ? 'true' : 'false'}>${iconPause()}</span>
                </span>
                <span>${isPlaying ? 'Pause' : 'Play'}</span>
              </span>
            </en-button>
            <en-button
              class="expand-toggle"
              size="small"
              variant="secondary"
              aria-expanded=${this.expanded ? 'true' : 'false'}
              @click=${this.toggleExpanded}
            >
              ${this.expanded ? 'Less' : 'More'}
            </en-button>
          </div>
        </div>
      </aside>
    `;
  }
}
