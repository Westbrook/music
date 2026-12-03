import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Westbrook Johnson artist portfolio', () => {
  test('renders biography, music catalog, and interactive signal chain', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: 'Westbrook Johnson' })).toBeVisible();
    await expect(page.getByText(/deconstructs the sound of the trombone/i)).toBeVisible();

    // Verify all provided URLs and key discovered works are present
    await expect(page.getByRole('link', { name: /music\.kwjtrio\.com/i }).first()).toHaveAttribute(
      'href',
      'https://music.kwjtrio.com',
    );
    await expect(page.getByRole('link', { name: /kwjtrio\.com/i }).nth(1)).toHaveAttribute(
      'href',
      'https://kwjtrio.com/',
    );
    await expect(page.getByRole('link', { name: /Belly Full of Brains/i })).toHaveAttribute(
      'href',
      'https://thebigfatt.bandcamp.com/album/belly-full-of-brains',
    );
    await expect(
      page.getByRole('heading', { name: 'transparency kestra', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'SOUNDWRDS', exact: true })).toBeVisible();

    // Toggle signal chain to Fuzz + Delay and verify overdrive theme activates
    await page.locator('en-segmented-item', { hasText: 'Fuzz + Delay' }).click();
    const bench = page.locator('wj-signal-chain section.chassis');
    await expect(bench).toHaveAttribute('data-en-theme', 'stompbox-overdrive');
    await expect(bench.getByText('STOMPBOX OVERDRIVE')).toBeVisible();

    // Play Test Tone Easter egg button works without errors
    await page.getByRole('button', { name: /Play Test Tone/i }).click();

    // Deconstruct biography view
    await page.locator('#about').scrollIntoViewIfNeeded();
    await page.locator('en-segmented-item', { hasText: 'Deconstructed' }).click();
    await expect(page.getByText(/San Antonio, TX/)).toBeVisible();
    await page.locator('en-segmented-item', { hasText: 'Full Bio' }).click();
    await expect(page.getByText(/Originally from Texas/)).toBeVisible();

    // Filter works by Albums
    await page.locator('#listen').scrollIntoViewIfNeeded();
    await page.locator('en-segmented-item', { hasText: 'Albums' }).click();
    await expect(
      page.getByRole('heading', { name: 'Can We Go Back Where We Began?' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Belly Full of Brains' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'SOUNDWRDS', exact: true })).toHaveCount(0);

    // Open Liner Notes drawer and verify tracklist
    await page.getByRole('button', { name: /Liner Notes & Tracks/i }).first().click();
    await expect(page.getByText('Wait Till You See')).toBeVisible();
  });

  test('switches light/dark appearance and passes axe accessibility audit', async ({ page }) => {
    await page.goto('/');

    // Daylight (light) appearance
    await page.locator('en-segmented-item', { hasText: 'Daylight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'light');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');

    const lightResults = await new AxeBuilder({ page }).analyze();
    expect(lightResults.violations).toEqual([]);

    // Club (dark) appearance
    await page.locator('en-segmented-item', { hasText: 'Club' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'dark');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'dark');

    const darkResults = await new AxeBuilder({ page }).analyze();
    expect(darkResults.violations).toEqual([]);
  });
});
