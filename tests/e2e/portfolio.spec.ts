import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Westbrook Johnson Blue Note artist portfolio', () => {
  test('renders hardware rig, soundcheck bench, liner sheet with Bandcamp & direct MP3s, and anchor navigation', async ({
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

    // Verify nav-link anchor scrolling works inside Shadow DOM
    await page.getByRole('link', { name: 'Hardware' }).click();
    await expect(page).toHaveURL(/#rig$/);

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

    // LP Back-Cover Split Sheet: starts on 01 KWJ Trio with origin album art & Bandcamp embed trigger
    const linerSheet = page.locator('wj-liner-sheet');
    await expect(
      linerSheet.getByRole('heading', { level: 3, name: 'Can We Go Back Where We Began?' }),
    ).toBeVisible();
    await expect(linerSheet.locator('img').first()).toHaveAttribute(
      'src',
      'https://kwjtrio.com/canwegobackwherewebegan.jpg',
    );
    await linerSheet.getByRole('button', { name: /Load Bandcamp Player/i }).click();
    await expect(linerSheet.locator('iframe.bandcamp-frame')).toBeVisible();

    // Switch to 07 Super Happy Fun Land -> typographic plate (no img) + 11 direct playable kwjtrio.com MP3s
    await linerSheet.getByRole('button', { name: /Live at Super Happy Fun Land/i }).click();
    await expect(linerSheet.locator('.typo-plate')).toBeVisible();
    await expect(linerSheet.locator('wj-audio-clip')).toHaveCount(11);

    // Switch to 08 Live at Freddy's Backroom (from music.kwjtrio.com)
    await linerSheet.getByRole('button', { name: /Live at Freddy’s Backroom/i }).click();
    await expect(
      linerSheet.getByRole('heading', { level: 3, name: 'Live at Freddy’s Backroom' }),
    ).toBeVisible();
  });

  test('toggles appearance behind header button, stays 70px on mobile now-playing, and passes axe audit', async ({
    page,
  }) => {
    await page.goto('/');

    // Appearance controls are hidden behind the Appearance toggle button by default
    await expect(page.locator('#appearance-panel')).toHaveCount(0);
    await page.getByRole('button', { name: 'Appearance' }).click();
    await page.locator('#appearance-panel en-segmented-item', { hasText: 'Daylight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'light');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');

    const lightResults = await new AxeBuilder({ page }).analyze();
    expect(lightResults.violations).toEqual([]);

    // Switch to Midnight (dark) via the toggle
    await page.getByRole('button', { name: 'Appearance' }).click();
    await page.locator('#appearance-panel en-segmented-item', { hasText: 'Midnight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'dark');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'dark');

    const darkResults = await new AxeBuilder({ page }).analyze();
    expect(darkResults.violations).toEqual([]);

    // Mobile viewport check: .site-header <= 120px and wj-now-playing === 70px
    await page.setViewportSize({ width: 375, height: 812 });
    const headerBox = await page.locator('header.site-header').boundingBox();
    expect(headerBox?.height).toBeLessThanOrEqual(120);
    const barBox = await page.locator('wj-now-playing aside.bar').boundingBox();
    expect(barBox?.height).toBeCloseTo(70, 0);
  });
});
