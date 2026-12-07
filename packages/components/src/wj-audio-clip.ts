import { LitElement, css, html } from 'lit';
import type { AudioClipRef } from './data/catalog.js';

export class WjAudioClip extends LitElement {
  static properties = {
    clip: { attribute: false },
    active: { type: Boolean, reflect: true },
    playing: { type: Boolean, reflect: true },
  };

  public clip: AudioClipRef | null = null;
  public active = false;
  public playing = false;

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
      border-radius: var(--en-radius-control, 0.25rem);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      transition: border-color 150ms ease, background-color 150ms ease;
    }

    :host([active]) .clip {
      border-color: var(--en-color-action);
      background: var(--en-color-selected);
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
      font-weight: 700;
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
  `;

  private handleToggle(): void {
    if (!this.clip) return;
    this.dispatchEvent(
      new CustomEvent('wj-play-clip', {
        detail: { clip: this.clip },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const clip = this.clip;
    if (!clip) return html``;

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
          <p class="title">${clip.title}</p>
          <p class="sub">${clip.date} · ${clip.venue}</p>
        </div>
        <div class="ext">
          <en-link href=${clip.src} target="_blank" rel="noopener noreferrer" size="small">
            MP3 ↗
          </en-link>
        </div>
      </div>
    `;
  }
}
