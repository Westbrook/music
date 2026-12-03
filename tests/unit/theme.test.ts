import { describe, expect, it } from 'vitest';
import {
  blueNoteCyanPair,
  blueNoteMoodPairs,
  blueNoteSleevePair,
  emitPortfolioThemesCSS,
} from '../../packages/theme/src/blue-note-sleeve.js';

describe('Blue Note Sleeve custom En Reve themes', () => {
  it('resolves light and dark branches for all mood themes with zero contrast diagnostics', () => {
    expect(blueNoteMoodPairs.length).toBeGreaterThanOrEqual(6);
    for (const pair of blueNoteMoodPairs) {
      expect(pair.light.diagnostics).toEqual([]);
      expect(pair.dark.diagnostics).toEqual([]);
    }
  });

  it('defines distinct light and dark canvas and action tokens', () => {
    expect(blueNoteSleevePair.light.tokens['color.canvas'].cssValue).not.toBe(
      blueNoteSleevePair.dark.tokens['color.canvas'].cssValue,
    );
    expect(blueNoteSleevePair.light.tokens['color.action'].cssValue).not.toBe(
      blueNoteCyanPair.light.tokens['color.action'].cssValue,
    );
  });

  it('emits paired CSS for both Blue Note themes', () => {
    const css = emitPortfolioThemesCSS();
    expect(css.length).toBeGreaterThan(1000);
  });
});
