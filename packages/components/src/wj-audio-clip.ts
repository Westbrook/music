import { LitElement, css, html } from 'lit';

export class WjAudioClip extends LitElement {
  static properties = {
    title: { type: String },
    date: { type: String },
    venue: { type: String },
    src: { type: String },
    playing: { type: Boolean, state: true },
    errorText: { type: String, state: true },
  };

  public title = '';
  public date = '';
  public venue = '';
  public src = '';
  private playing = false;
  private errorText = '';

  static styles = css`
    :host {
      display: block;
    }

    .clip {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--en-space-3, 0.75rem);
      padding: var(--en-space-3, 0.75rem) var(--en-space-4, 1rem);
      border-radius: var(--en-radius-control, 0.375rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
    }

    @media (max-width: 560px) {
      .clip {
        grid-template-columns: auto minmax(0, 1fr);
      }
      .ext {
        grid-column: 1 / -1;
      }
    }

    .meta {
      min-width: 0;
    }

    .title {
      margin: 0;
      font-weight: 600;
      font-size: 0.9375rem;
      color: var(--en-color-text);
    }

    .sub {
      margin: 0.125rem 0 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    .error {
      margin: 0.25rem 0 0;
      font-size: 0.75rem;
      color: var(--en-color-danger-text);
    }

    audio {
      display: none;
    }
  `;

  private get audioEl(): HTMLAudioElement | null {
    return this.renderRoot.querySelector('audio');
  }

  private async handleToggle(): Promise<void> {
    const audio = this.audioEl;
    if (!audio) return;
    this.errorText = '';
    if (this.playing) {
      audio.pause();
      this.playing = false;
      return;
    }
    try {
      await audio.play();
      this.playing = true;
    } catch {
      this.playing = false;
      this.errorText = 'Playback blocked or unavailable — use the direct link.';
    }
  }

  private handleEnded(): void {
    this.playing = false;
  }

  override render() {
    return html`
      <div class="clip">
        <en-button
          size="small"
          variant=${this.playing ? 'primary' : 'secondary'}
          @click=${this.handleToggle}
        >
          ${this.playing ? 'Pause' : 'Play'}
        </en-button>
        <div class="meta">
          <p class="title">${this.title}</p>
          <p class="sub">${this.date} · ${this.venue}</p>
          ${this.errorText ? html`<p class="error">${this.errorText}</p>` : ''}
        </div>
        <div class="ext">
          <en-link href=${this.src} target="_blank" rel="noopener noreferrer" size="small">
            MP3 ↗
          </en-link>
        </div>
        <audio preload="none" src=${this.src} @ended=${this.handleEnded}></audio>
      </div>
    `;
  }
}
