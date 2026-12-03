import { describe, expect, it } from 'vitest';
import {
  blueNoteOverdrivePair,
  blueNoteSleevePair,
  emitPortfolioThemesCSS,
} from '../../packages/theme/src/blue-note-sleeve.js';

describe('Blue Note Sleeve custom En Reve themes', () => {
  it('resolves light and dark branches with zero contrast diagnostics', () => {
    expect(blueNoteSleevePair.light.diagnostics).toEqual([]);
    expect(blueNoteSleevePair.dark.diagnostics).toEqual([]);
    expect(blueNoteOverdrivePair.light.diagnostics).toEqual([]);
    expect(blueNoteOverdrivePair.dark.diagnostics).toEqual([]);
  });

  it('defines distinct light and dark canvas and action tokens', () => {
    expect(blueNoteSleevePair.light.tokens['color.canvas'].cssValue).not.toBe(
      blueNoteSleevePair.dark.tokens['color.canvas'].cssValue,
    );
    expect(blueNoteSleevePair.light.tokens['color.action'].cssValue).not.toBe(
      blueNoteOverdrivePair.light.tokens['color.action'].cssValue,
    );
  });

  it('emits paired CSS for both Blue Note themes', () => {
    const css = emitPortfolioThemesCSS();
    expect(css.length).toBeGreaterThan(1000);
  });
});
