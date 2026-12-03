import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Westbrook Johnson Blue Note artist portfolio', () => {
  test('renders hardware rig, interactive soundcheck bench, now-playing bar, and live LP back-cover liner notes sheet', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: /Westbrook\s+Johnson/i })).toBeVisible();
    const rig = page.locator('#rig');
    await expect(rig.getByText('King 2B', { exact: true })).toBeVisible();
    await expect(rig.getByText('Giddings Chubasco Small Bore with Dragon’s Breath')).toBeVisible();
    await expect(rig.getByText('Red Panda Particle 1', { exact: true })).toBeVisible();
    await expect(rig.getByText('Boss ME-50', { exact: true })).toBeVisible();
    await expect(rig.getByText('Chicago Stinger', { exact: true })).toBeVisible();
    await expect(rig.getByText('CD-R', { exact: true })).toBeVisible();

    // Switch mute to CD-R and pedal to Particle 1 -> activates Out to Lunch! cyan theme
    await page.locator('label', { has: page.getByRole('radio', { name: 'CD-R' }) }).click();
    await page.locator('label', { has: page.getByRole('radio', { name: 'Particle 1' }) }).click();
    const bench = page.locator('wj-signal-chain section.chassis');
    await expect(bench).toHaveAttribute('data-en-theme', 'blue-note-cyan');
    await expect(bench.getByText('GRANULAR DELAY')).toBeVisible();

    // Play Test Tone updates the persistent Now Playing turntable bar
    await page.getByRole('button', { name: /Play Test Tone/i }).click();
    const nowPlaying = page.locator('wj-now-playing');
    await expect(nowPlaying.getByText('King 2B Test Tone')).toBeVisible();

    // LP Back-Cover Split Sheet: starts on 01 KWJ Trio with origin album art & tracklist
    const linerSheet = page.locator('wj-liner-sheet');
    await expect(
      linerSheet.getByRole('heading', { level: 3, name: 'Can We Go Back Where We Began?' }),
    ).toBeVisible();
    await expect(linerSheet.getByText('Wait Till You See')).toBeVisible();
    await expect(linerSheet.locator('img').first()).toHaveAttribute(
      'src',
      'https://kwjtrio.com/canwegobackwherewebegan.jpg',
    );

    // Switch to 02 Belly Full of Brains -> updates live reading sheet & Bandcamp artwork
    await linerSheet.getByRole('button', { name: /Belly Full of Brains/i }).click();
    await expect(
      linerSheet.getByRole('heading', { level: 3, name: 'Belly Full of Brains' }),
    ).toBeVisible();
    await expect(linerSheet.locator('img').first()).toHaveAttribute(
      'src',
      'https://f4.bcbits.com/img/a3860718405_10.jpg',
    );

    // Switch to 04 transparency kestra -> displays live ensemble photo & inline audio excerpts
    await linerSheet.getByRole('button', { name: /transparency kestra/i }).click();
    await expect(
      linerSheet.getByRole('heading', { level: 3, name: 'transparency kestra' }),
    ).toBeVisible();
    await expect(linerSheet.locator('img').first()).toHaveAttribute(
      'src',
      'https://www.transparencykestra.org/wp-content/uploads/2025/08/ketsrawebhome3on8-7-25.jpg',
    );

    // Switch back to 01 KWJ Trio a second time to verify reliable re-selection
    await linerSheet.getByRole('button', { name: /Can We Go Back Where We Began/i }).click();
    await expect(linerSheet.getByText('Wait Till You See')).toBeVisible();
  });

  test('switches Daylight/Midnight appearance and passes axe accessibility audit', async ({
    page,
  }) => {
    await page.goto('/');

    // Daylight (light) appearance
    await page.locator('header en-segmented-item', { hasText: 'Daylight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'light');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');

    const lightResults = await new AxeBuilder({ page }).analyze();
    expect(lightResults.violations).toEqual([]);

    // Midnight (dark) appearance
    await page.locator('header en-segmented-item', { hasText: 'Midnight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'dark');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'dark');

    const darkResults = await new AxeBuilder({ page }).analyze();
    expect(darkResults.violations).toEqual([]);
  });
});
