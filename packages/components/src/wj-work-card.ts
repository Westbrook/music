import { LitElement, css, html } from 'lit';
import type { MusicalWork } from './data/catalog.js';

export class WjWorkCard extends LitElement {
  static properties = {
    work: { attribute: false },
  };

  public work: MusicalWork | null = null;

  static styles = css`
    :host {
      display: block;
      height: 100%;
    }

    en-card {
      height: 100%;
      display: block;
    }

    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--en-space-2, 0.5rem);
      flex-wrap: wrap;
    }

    .cat-no {
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.375rem;
      line-height: 1;
      color: var(--en-color-action-text);
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.03em;
    }

    .meta-right {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .year {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    .title {
      margin: var(--en-space-2, 0.5rem) 0 0;
      font-family: var(--en-font-heading-small-family);
      font-size: 1.25rem;
      line-height: 1.22;
      letter-spacing: -0.02em;
      color: var(--en-color-text);
    }

    .ensemble {
      margin: 0.25rem 0 0;
      font-size: 0.9375rem;
      font-weight: 600;
      color: var(--en-color-action-text);
    }

    .role {
      margin: 0.25rem 0 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
    }

    .summary {
      margin: var(--en-space-3, 0.75rem) 0 0;
      font-size: 0.9375rem;
      line-height: 1.55;
      color: var(--en-color-text);
    }

    .footer-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--en-space-2, 0.5rem);
      width: 100%;
    }
  `;

  private handleOpenNotes(): void {
    if (!this.work) return;
    this.dispatchEvent(
      new CustomEvent('wj-open-liner-notes', {
        detail: { workId: this.work.id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const work = this.work;
    if (!work) return html``;

    const primaryLink = work.links[0];
    const extraCount =
      (work.tracks?.length ? 1 : 0) + (work.audioClips?.length ? 1 : 0);

    return html`
      <en-card>
        <div slot="header">
          <div class="card-head">
            <span class="cat-no">${work.catalogNo}</span>
            <div class="meta-right">
              <en-badge variant="neutral">${work.formatLabel}</en-badge>
              <span class="year">${work.year}</span>
            </div>
          </div>
          <h3 class="title">${work.title}</h3>
          <p class="ensemble">${work.ensemble}</p>
          <p class="role">${work.role}</p>
        </div>

        <p class="summary">${work.summary}</p>

        <div slot="footer" class="footer-actions">
          <en-button size="small" variant="secondary" @click=${this.handleOpenNotes}>
            ${extraCount > 0 ? 'Liner Notes & Tracks' : 'Liner Notes'}
          </en-button>
          ${primaryLink
            ? html`
                <en-link
                  href=${primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                >
                  Listen ↗
                </en-link>
              `
            : ''}
        </div>
      </en-card>
    `;
  }
}
