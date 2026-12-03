import { describe, expect, it } from 'vitest';
import { MUSICAL_WORKS } from '../../packages/components/src/data/catalog.js';
import { createPortfolioStore } from '../../packages/components/src/state/portfolio-state.js';

describe('Portfolio signal state', () => {
  it('derives overdrive theme name when fuzz-delay is active', () => {
    const store = createPortfolioStore();
    expect(store.themeName.get()).toBe('brass-stompbox');

    store.signalMode.set('fuzz-delay');
    expect(store.currentSignal.get().overdrive).toBe(true);
    expect(store.themeName.get()).toBe('stompbox-overdrive');

    store.signalMode.set('harmon');
    expect(store.themeName.get()).toBe('brass-stompbox');
  });

  it('filters musical works by category', () => {
    const store = createPortfolioStore();
    expect(store.filteredWorks.get().length).toBe(MUSICAL_WORKS.length);

    store.activeCategory.set('albums');
    const albums = store.filteredWorks.get();
    expect(albums.length).toBeGreaterThan(0);
    expect(albums.every((w) => w.categories.includes('albums'))).toBe(true);
  });

  it('resolves selected work and slide position note labels', () => {
    const store = createPortfolioStore();
    expect(store.selectedWork.get()).toBeNull();

    store.selectedWorkId.set('kwj-can-we-go-back');
    expect(store.selectedWork.get()?.title).toBe('Can We Go Back Where We Began?');

    store.slidePosition.set(7);
    expect(store.slideNoteLabel.get()).toContain('7th');
  });

  it('isolates state across store instances for SSR safety', () => {
    const a = createPortfolioStore();
    const b = createPortfolioStore();
    a.signalMode.set('plunger');
    expect(b.signalMode.get()).toBe('open-bell');
  });
});
