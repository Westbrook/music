import { LitElement, css, html } from 'lit';
import type { AudioSnapshot } from './audio/audio-manager.js';
import type { MusicalWork } from './data/catalog.js';
import { iconArrowUp, iconArrowUpRight } from './icons.js';

export class WjLinerSheet extends LitElement {
  static properties = {
    works: { attribute: false },
    selectedWork: { attribute: false },
    audioSnap: { attribute: false },
    colorScheme: { type: String },
    activeBandcampAlbumId: { type: String, state: true },
  };

  public works: readonly MusicalWork[] = [];
  public selectedWork: MusicalWork | null = null;
  public audioSnap: AudioSnapshot = {
    activeTrack: null,
    isPlaying: false,
    synthSustained: false,
    currentTime: 0,
    duration: 0,
    error: '',
  };
  public colorScheme: 'light' | 'dark' = 'light';

  private activeBandcampAlbumId = '';

  static styles = css`
    :host {
      display: block;
    }

    .sheet {
      display: grid;
      grid-template-columns: minmax(16.5rem, 0.37fr) minmax(0, 0.63fr);
      background: var(--en-color-surface);
      border: 1px solid var(--en-color-line);
    }

    @media (max-width: 860px) {
      .sheet {
        grid-template-columns: 1fr;
      }
    }

    /* Left Column: Ruled Catalog Index */
    .index-col {
      display: flex;
      flex-direction: column;
      border-inline-end: 1px solid var(--en-color-line);
      padding: 1.25rem;
      gap: 1rem;
    }

    @media (max-width: 860px) {
      .index-col {
        border-inline-end: none;
        border-bottom: 2px solid var(--en-color-text);
      }
    }

    .accent-bar {
      height: 0.75rem;
      background: var(--en-color-action);
      width: 100%;
    }

    .index-list {
      margin: 0;
      padding: 0;
      list-style: none;
      border-top: 1px solid var(--en-color-line);
    }

    .index-item {
      border-bottom: 1px solid var(--en-color-line);
    }

    .index-btn {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--en-color-text);
      width: 100%;
      padding: 0;
      text-align: start;
      display: grid;
      grid-template-columns: 2.75rem minmax(0, 1fr);
      align-items: stretch;
      cursor: pointer;
      font: inherit;
      transition:
        background-color 140ms var(--wj-ease-out, ease-out),
        transform 120ms var(--wj-ease-out, ease-out);
    }

    @media (hover: hover) and (pointer: fine) {
      .index-btn:hover {
        background: var(--en-color-surface-subtle);
      }
    }

    .index-btn:active {
      transform: scale(0.985);
    }

    .index-btn:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: -2px;
    }

    .index-num {
      display: grid;
      place-items: center;
      padding: 0.65rem 0.25rem;
      border-inline-end: 1px solid var(--en-color-line);
      font-family: var(--en-font-heading-small-family);
      font-weight: 800;
      font-size: 1.25rem;
      font-variant-numeric: tabular-nums;
      color: var(--en-color-text);
      transition:
        background-color 150ms var(--wj-ease-out, ease-out),
        color 150ms var(--wj-ease-out, ease-out);
    }

    .index-btn[aria-pressed='true'] .index-num {
      background: var(--en-color-action);
      color: var(--en-color-on-action);
      border-inline-end-color: var(--en-color-action);
    }

    .index-text {
      padding: 0.65rem 0.875rem;
      display: grid;
      gap: 0.15rem;
      min-width: 0;
    }

    .index-title {
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.125rem;
      line-height: 1.08;
      text-transform: uppercase;
      letter-spacing: 0.01em;
      color: var(--en-color-text);
    }

    .index-sub {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
      font-variant-numeric: tabular-nums;
    }

    /* Right Column: Live Blue Note Liner Notes Reading Sheet */
    .reading-col {
      padding: clamp(1.25rem, 3vw, 2rem);
      display: grid;
      align-content: start;
      gap: 1.5rem;
      scroll-margin-top: 7.5rem;
    }

    .index-col {
      scroll-margin-top: 7.5rem;
    }

    .back-to-list-row {
      display: none;
    }

    @media (max-width: 860px) {
      .back-to-list-row {
        display: flex;
        align-items: center;
        justify-content: flex-start;
      }
    }

    .reading-title:focus {
      outline: none;
    }

    .reading-title:focus-visible {
      outline: 2px solid var(--en-color-focus);
      outline-offset: 4px;
    }

    .reading-top {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
      padding-top: 0.75rem;
      border-top: 1px solid var(--en-color-line);
    }

    @media (max-width: 600px) {
      .reading-top {
        grid-template-columns: 1fr;
      }
    }

    .art-frame {
      width: 11rem;
      aspect-ratio: 1;
      border: 1px solid var(--en-color-line);
      background: var(--en-color-surface-subtle);
      overflow: hidden;
      position: relative;
      flex: none;
    }

    .art-frame::after {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      outline: 1px solid oklch(0 0 0 / 0.12);
      outline-offset: -1px;
    }

    @media (prefers-color-scheme: dark) {
      .art-frame::after {
        outline-color: oklch(1 0 0 / 0.12);
      }
    }

    @media (max-width: 600px) {
      .art-frame {
        width: min(14rem, 100%);
      }
    }

    .art-frame img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      @media (prefers-reduced-motion: no-preference) {
        transition: transform 220ms var(--wj-ease-out, ease-out);
      }
    }

    .art-frame[data-tone='mono'] img {
      filter: grayscale(100%) contrast(1.12);
    }

    .art-frame[data-tone='cyan'] {
      background: #006b9f;
    }

    .art-frame[data-tone='cyan'] img {
      filter: grayscale(100%) contrast(1.15);
      mix-blend-mode: luminosity;
      opacity: 0.9;
    }

    @media (hover: hover) and (pointer: fine) {
      .art-frame:hover img {
        transform: scale(1.02);
      }
    }

    /* Typographic catalog plate */
    .typo-plate {
      width: 100%;
      height: 100%;
      background: var(--en-color-surface-subtle);
      color: var(--en-color-text);
      border-top: 6px solid var(--en-color-action);
      padding: 0.875rem;
      display: grid;
      align-content: space-between;
      position: relative;
      box-sizing: border-box;
    }

    .typo-plate-num {
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: 4.5rem;
      line-height: 0.82;
      color: var(--en-color-action-text);
    }

    .typo-plate-label {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.6875rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      line-height: 1.35;
    }

    .reading-head {
      display: grid;
      gap: 0.35rem;
      min-width: 0;
    }

    .reading-title {
      margin: 0;
      font-family: var(--en-font-heading-large-family);
      font-weight: 800;
      font-size: clamp(1.85rem, 3.6vw, 2.75rem);
      line-height: 0.94;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--en-color-text);
    }

    .reading-ensemble {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.375rem;
      line-height: 1.05;
      text-transform: uppercase;
      color: var(--en-color-action-text);
    }

    .reading-role {
      margin: 0.15rem 0 0;
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      color: var(--en-color-text-muted);
    }

    .personnel-bar {
      margin-top: 0.5rem;
      padding-block: 0.45rem;
      border-top: 1px solid var(--en-color-line);
      border-bottom: 1px solid var(--en-color-line);
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 0.9375rem;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: var(--en-color-text);
      line-height: 1.35;
    }

    .liner-columns {
      columns: 2;
      column-gap: 1.75rem;
      column-rule: 1px solid color-mix(in srgb, var(--en-color-line) 45%, transparent);
    }

    @media (max-width: 680px) {
      .liner-columns {
        columns: 1;
      }
    }

    .liner-columns p {
      margin: 0 0 0.875rem;
      font-size: 0.9375rem;
      line-height: 1.62;
      color: var(--en-color-text);
      text-wrap: pretty;
      break-inside: avoid;
    }

    .liner-columns p:last-child {
      margin-bottom: 0;
    }

    .tracklist-block,
    .clips-block,
    .bandcamp-block {
      border-top: 1px solid var(--en-color-line);
      padding-top: 1rem;
      display: grid;
      gap: 0.75rem;
    }

    .block-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .sub-heading {
      margin: 0;
      font-family: var(--en-font-heading-small-family);
      font-weight: 700;
      font-size: 1.125rem;
      text-transform: uppercase;
      letter-spacing: 0.02em;
      text-wrap: balance;
      color: var(--en-color-text);
    }

    .bandcamp-toggle-btn {
      min-inline-size: 12rem;
    }

    .bandcamp-toggle-btn::part(control) {
      width: 100%;
      justify-content: center;
    }

    .inline-icon-label {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }

    .sr-only {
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

    .track-grid {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
      gap: 0.35rem 1.25rem;
      font-size: 0.875rem;
      font-variant-numeric: tabular-nums;
    }

    .track-row {
      display: flex;
      gap: 0.5rem;
      align-items: baseline;
    }

    .track-no {
      font-family: var(--en-font-code-family, ui-monospace, monospace);
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--en-color-action-text);
      min-width: 1.35rem;
    }

    .bandcamp-frame {
      border: 1px solid var(--en-color-line);
      width: 100%;
      height: 120px;
      background: var(--en-color-surface-subtle);
    }

    .clips-list {
      display: grid;
      gap: 0.5rem;
    }

    .links-bar {
      border-top: 1px solid var(--en-color-line);
      padding-top: 1rem;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem 1.25rem;
    }
  `;

  private isCompactLayout(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(max-width: 860px)').matches;
  }

  private getScrollBehavior(): ScrollBehavior {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'auto';
    }
    return 'smooth';
  }

  private handleSelect(workId: string): void {
    this.dispatchEvent(
      new CustomEvent('wj-select-work', {
        detail: { workId },
        bubbles: true,
        composed: true,
      }),
    );

    if (this.isCompactLayout()) {
      void this.updateComplete.then(() => {
        requestAnimationFrame(() => {
          const reading = this.renderRoot.querySelector<HTMLElement>('.reading-col');
          const heading = this.renderRoot.querySelector<HTMLElement>('.reading-title');
          reading?.scrollIntoView({ behavior: this.getScrollBehavior(), block: 'start' });
          heading?.focus({ preventScroll: true });
        });
      });
    }
  }

  private handleBackToList(): void {
    const indexCol = this.renderRoot.querySelector<HTMLElement>('.index-col');
    const selectedBtn = this.renderRoot.querySelector<HTMLButtonElement>(
      ".index-btn[aria-pressed='true']",
    );
    indexCol?.scrollIntoView({ behavior: this.getScrollBehavior(), block: 'start' });
    selectedBtn?.focus({ preventScroll: true });
  }

  private handleActivateBandcamp(albumId: string): void {
    const next = this.activeBandcampAlbumId === albumId ? '' : albumId;
    this.activeBandcampAlbumId = next;
    if (next) {
      // Stop any playing MP3 or Web Audio synth in the central manager so audio never overlaps.
      this.dispatchEvent(
        new CustomEvent('wj-bandcamp-activate', {
          detail: { albumId: next },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  override render() {
    const work = this.selectedWork ?? this.works[0] ?? null;
    const bandcampOpen = Boolean(
      work?.bandcamp && this.activeBandcampAlbumId === work.bandcamp.albumId,
    );

    return html`
      <div class="sheet">
        <div class="index-col">
          <div class="accent-bar" aria-hidden="true"></div>
          <ul class="index-list" aria-label="Catalog index">
            ${this.works.map((item) => {
              const isSelected = work?.id === item.id;
              return html`
                <li class="index-item">
                  <button
                    type="button"
                    class="index-btn"
                    aria-pressed=${isSelected ? 'true' : 'false'}
                    @click=${() => this.handleSelect(item.id)}
                  >
                    <span class="index-num">${item.catalogNo}</span>
                    <span class="index-text">
                      <span class="index-title">${item.title}</span>
                      <span class="index-sub">${item.ensemble} — ${item.year}</span>
                    </span>
                  </button>
                </li>
              `;
            })}
          </ul>
        </div>

        ${work
          ? html`
              <article class="reading-col" aria-label="Liner notes for ${work.title}">
                <p class="sr-only" aria-live="polite">Showing liner notes for ${work.title}</p>
                <div class="back-to-list-row">
                  <en-button size="small" variant="secondary" @click=${this.handleBackToList}>
                    <span class="inline-icon-label">${iconArrowUp()} Back to List</span>
                  </en-button>
                </div>

                <div class="reading-top">
                  <div class="art-frame" data-tone=${work.artwork?.tone ?? 'plate'}>
                    ${work.artwork
                      ? html`
                          <img
                            src=${work.artwork.src}
                            alt=${work.artwork.alt}
                            width="400"
                            height="400"
                            loading="lazy"
                            decoding="async"
                          />
                        `
                      : html`
                          <div class="typo-plate" aria-hidden="true">
                            <span class="typo-plate-num">${work.catalogNo}</span>
                            <span class="typo-plate-label">
                              ${work.formatLabel}<br />${work.year}
                            </span>
                          </div>
                        `}
                  </div>

                  <div class="reading-head">
                    <h3 class="reading-title" tabindex="-1">${work.title}</h3>
                    <p class="reading-ensemble">${work.ensemble}</p>
                    <p class="reading-role">
                      ${work.formatLabel} · ${work.year} · ${work.role}
                    </p>
                    ${work.personnel
                      ? html`<div class="personnel-bar">${work.personnel.replaceAll(' · ', ' | ')}</div>`
                      : ''}
                  </div>
                </div>

                <div class="liner-columns">
                  <p>${work.summary}</p>
                  <p>${work.linerNotes}</p>
                </div>

                ${work.bandcamp
                  ? html`
                      <div class="bandcamp-block">
                        <div class="block-head">
                          <h4 class="sub-heading">Bandcamp Player</h4>
                          <en-button
                            class="bandcamp-toggle-btn"
                            size="small"
                            variant=${bandcampOpen ? 'secondary' : 'primary'}
                            @click=${() => this.handleActivateBandcamp(work.bandcamp!.albumId)}
                          >
                            ${bandcampOpen ? 'Hide Player' : 'Load Bandcamp Player'}
                          </en-button>
                        </div>
                        ${bandcampOpen
                          ? html`
                              <iframe
                                class="bandcamp-frame"
                                title=${work.bandcamp.title}
                                src="https://bandcamp.com/EmbeddedPlayer/album=${work.bandcamp.albumId}/size=large/bgcol=${this.colorScheme === 'dark' ? '15171c' : 'fcf9f3'}/linkcol=${this.colorScheme === 'dark' ? 'ff6347' : 'bc2209'}/tracklist=false/artwork=small/transparent=true/"
                                seamless
                                loading="lazy"
                              >
                                <a href=${work.bandcamp.href}>${work.bandcamp.title}</a>
                              </iframe>
                            `
                          : ''}
                      </div>
                    `
                  : ''}
                ${work.audioClips?.length
                  ? html`
                      <div class="clips-block">
                        <h4 class="sub-heading">Playable Tracks (${work.audioClips.length})</h4>
                        <div class="clips-list">
                          ${work.audioClips.map(
                            (clip) => html`
                              <wj-audio-clip
                                .clip=${clip}
                                ?active=${this.audioSnap.activeTrack?.id === clip.id}
                                ?playing=${this.audioSnap.activeTrack?.id === clip.id &&
                                this.audioSnap.isPlaying}
                              ></wj-audio-clip>
                            `,
                          )}
                        </div>
                      </div>
                    `
                  : ''}
                ${work.tracks?.length
                  ? html`
                      <div class="tracklist-block">
                        <h4 class="sub-heading">Tracklist</h4>
                        <ol class="track-grid">
                          ${work.tracks.map(
                            (track, idx) => html`
                              <li class="track-row">
                                <span class="track-no">${String(idx + 1).padStart(2, '0')}</span>
                                <span>${track}</span>
                              </li>
                            `,
                          )}
                        </ol>
                      </div>
                    `
                  : ''}

                <div class="links-bar">
                  ${work.links.map(
                    (link) => html`
                      <en-link href=${link.href} target="_blank" rel="noopener noreferrer">
                        <span class="inline-icon-label">${link.label} ${iconArrowUpRight()}</span>
                      </en-link>
                    `,
                  )}
                </div>
              </article>
            `
          : ''}
      </div>
    `;
  }
}
