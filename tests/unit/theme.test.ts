import { describe, expect, it } from 'vitest';
import {
  brassStompboxPair,
  emitPortfolioThemesCSS,
  stompboxOverdrivePair,
} from '../../packages/theme/src/brass-stompbox.js';

describe('Brass & Stompbox custom En Reve themes', () => {
  it('resolves light and dark branches with zero contrast diagnostics', () => {
    expect(brassStompboxPair.light.diagnostics).toEqual([]);
    expect(brassStompboxPair.dark.diagnostics).toEqual([]);
    expect(stompboxOverdrivePair.light.diagnostics).toEqual([]);
    expect(stompboxOverdrivePair.dark.diagnostics).toEqual([]);
  });

  it('defines distinct light and dark canvas and action tokens', () => {
    expect(brassStompboxPair.light.tokens['color.canvas'].cssValue).not.toBe(
      brassStompboxPair.dark.tokens['color.canvas'].cssValue,
    );
    expect(brassStompboxPair.light.tokens['color.action'].cssValue).not.toBe(
      stompboxOverdrivePair.light.tokens['color.action'].cssValue,
    );
  });

  it('emits paired CSS for both themes', () => {
    const css = emitPortfolioThemesCSS();
    expect(css.length).toBeGreaterThan(1000);
  });
});
