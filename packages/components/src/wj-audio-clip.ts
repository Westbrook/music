import { LitElement, css, html } from 'lit';
import type { AudioClipRef } from './data/catalog.js';
import { iconArrowUpRight, iconPause, iconPlay } from './icons.js';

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
      border-radius: var(--en-radius-control, 0px);
      background: var(--en-color-surface-subtle);
      border: 1px solid var(--en-color-line);
      transition:
        border-color 150ms var(--wj-ease-out, ease-out),
        background-color 150ms var(--wj-ease-out, ease-out);
    }

    :host([active]) .clip {
      border-color: var(--en-color-action);
      background: var(--en-color-selected);
    }

    .clip-btn {
      min-inline-size: 5.5rem;
    }

    .clip-btn::part(control) {
      width: 100%;
      justify-content: center;
      transition: transform 120ms var(--wj-ease-out, ease-out);
    }

    .clip-btn::part(control):active {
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
          class="clip-btn"
          size="small"
          variant=${this.playing ? 'primary' : 'secondary'}
          @click=${this.handleToggle}
        >
          <span class="btn-inner">
            <span class="icon-swap" aria-hidden="true">
              <span class="icon-layer" data-shown=${this.playing ? 'false' : 'true'}>${iconPlay()}</span>
              <span class="icon-layer" data-shown=${this.playing ? 'true' : 'false'}>${iconPause()}</span>
            </span>
            <span>${this.playing ? 'Pause' : 'Play'}</span>
          </span>
        </en-button>
        <div class="meta">
          <p class="title">${clip.title}</p>
          <p class="sub">${clip.date} · ${clip.venue}</p>
        </div>
        <div class="ext">
          <en-link href=${clip.src} target="_blank" rel="noopener noreferrer" size="small">
            <span class="ext-link-content">MP3 ${iconArrowUpRight()}</span>
          </en-link>
        </div>
      </div>
    `;
  }
}
