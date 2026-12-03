import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Westbrook Johnson Blue Note artist portfolio', () => {
  test('renders hardware rig, interactive soundcheck bench, now-playing bar, and repeatable liner notes drawer', async ({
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

    // Switch mute to CD-R and pedal to Particle 1 -> activates blue-note-overdrive
    await page.locator('label', { has: page.getByRole('radio', { name: 'CD-R' }) }).click();
    await page.locator('label', { has: page.getByRole('radio', { name: 'Particle 1' }) }).click();
    const bench = page.locator('wj-signal-chain section.chassis');
    await expect(bench).toHaveAttribute('data-en-theme', 'blue-note-overdrive');
    await expect(bench.getByText('GRANULAR DELAY')).toBeVisible();

    // Play Test Tone updates the persistent Now Playing turntable bar
    await page.getByRole('button', { name: /Play Test Tone/i }).click();
    const nowPlaying = page.locator('wj-now-playing');
    await expect(nowPlaying.getByText('King 2B Test Tone')).toBeVisible();

    // Open Liner Notes & Tracks drawer, close it, and open the SAME button a second time!
    const linerNotesBtn = page.getByRole('button', { name: /Liner Notes & Tracks/i }).first();
    await linerNotesBtn.click();
    await expect(page.getByText('Wait Till You See')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByText('Wait Till You See')).toBeHidden();

    // Re-open the exact same button a second time (regression check)
    await linerNotesBtn.click();
    await expect(page.getByText('Wait Till You See')).toBeVisible();
    await page.keyboard.press('Escape');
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
