import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Westbrook Johnson Blue Note artist portfolio', () => {
  test('renders hardware rig, soundcheck bench, chronological liner sheet with Three Roads Band, Bandcamp & direct MP3s', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1, name: /Westbrook\s+Johnson/i })).toBeVisible();
    await expect(page.getByText('TONE BY TONE!', { exact: true })).toBeVisible();

    // Verify Unity dots are positioned inside .poster-upper and pause/play toggle works
    const firstDot = page.locator('.unity-dot').first();
    await expect(firstDot).toBeVisible();
    const initialTransform = await firstDot.evaluate((el) => getComputedStyle(el).transform);
    await page.waitForTimeout(180);
    const movedTransform = await firstDot.evaluate((el) => getComputedStyle(el).transform);
    expect(movedTransform).not.toBe(initialTransform);

    const motionBtn = page.getByRole('button', { name: 'Pause Dots' });
    await motionBtn.click();
    await expect(page.getByRole('button', { name: 'Play Dots' })).toBeVisible();
    await page.getByRole('button', { name: 'Play Dots' }).click();
    await expect(page.getByRole('button', { name: 'Pause Dots' })).toBeVisible();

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
    await expect(bench).toHaveAttribute('data-overdrive', 'true');
    await expect(bench.getByText('GRANULAR DELAY')).toBeVisible();
    await expect(bench.locator('.tb-bell-mute')).toHaveAttribute('data-mute', 'cd-r');

    // Verify Play Test Tone / Stop Tone button keeps a stable width (no layout shift)
    const playToneBtn = page.getByRole('button', { name: /Play Test Tone|Stop Tone/i });
    const widthBefore = (await playToneBtn.boundingBox())?.width ?? 0;
    await playToneBtn.click();
    const widthAfter = (await playToneBtn.boundingBox())?.width ?? 0;
    expect(Math.abs(widthAfter - widthBefore)).toBeLessThanOrEqual(1);

    const nowPlaying = page.locator('wj-now-playing');
    await expect(nowPlaying.getByText('King 2B Test Tone')).toBeVisible();

    // Verify Stop sits to the left of Play on the same single row on desktop
    const npPlayBox = await nowPlaying.getByRole('button', { name: /Play|Pause/i }).boundingBox();
    const npStopBox = await nowPlaying.getByRole('button', { name: 'Stop' }).boundingBox();
    expect(Math.abs((npPlayBox?.y ?? 0) - (npStopBox?.y ?? 0))).toBeLessThanOrEqual(4);
    expect(npStopBox?.x ?? 0).toBeLessThan(npPlayBox?.x ?? 0);

    // Hold Tone plays until toggled off and updates pitch in realtime via the trombone slide
    const holdToneBtn = page.getByRole('button', { name: /Hold Tone|Release Tone/i });
    await holdToneBtn.click();
    await expect(holdToneBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(nowPlaying.getByText('King 2B Held Tone')).toBeVisible();

    const slideInput = bench.getByRole('slider', { name: 'Slide Position' });
    await slideInput.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(bench.locator('.trombone-stage')).toHaveAttribute('data-position', '3');
    await expect(bench.locator('.tb-outer-slide')).toHaveAttribute('data-offset', '90');
    await expect(nowPlaying.getByText(/3rd · A♭3/)).toBeVisible();

    // Release Tone stops held playback; clicking Play in Now Playing replays it
    await holdToneBtn.click();
    await expect(holdToneBtn).toHaveAttribute('aria-pressed', 'false');
    await nowPlaying.getByRole('button', { name: 'Play' }).click();
    await expect(nowPlaying.getByRole('button', { name: 'Pause' })).toBeVisible();
    const playXWhilePlaying =
      (await nowPlaying.getByRole('button', { name: 'Pause' }).boundingBox())?.x ?? 0;
    await nowPlaying.getByRole('button', { name: 'Stop' }).click();
    await expect(nowPlaying.getByRole('button', { name: 'Stop' })).toHaveCount(0);
    const playXAfterStop =
      (await nowPlaying.getByRole('button', { name: 'Play' }).boundingBox())?.x ?? 0;
    expect(Math.abs(playXAfterStop - playXWhilePlaying)).toBeLessThanOrEqual(1);

    // Chronological LP Back-Cover Split Sheet: starts on 12 SOUNDWRDS (2026) and counts down to 01 oldest
    const linerSheet = page.locator('wj-liner-sheet');
    await expect(
      linerSheet.getByRole('heading', { level: 3, name: 'SOUNDWRDS' }),
    ).toBeVisible();
    await expect(linerSheet.locator('.index-num').first()).toHaveText('12');
    await expect(linerSheet.locator('.index-num').last()).toHaveText('01');

    // 09 NYSWU Ibeam Trombone Festival 2010 — The Three Roads Band with full personnel
    await linerSheet.getByRole('button', { name: /NYSWU Ibeam Trombone Festival 2010/i }).click();
    await expect(page).toHaveURL(/\?.*work=three-roads-nyswu-ibeam-2010/);
    await expect(linerSheet.getByText('The Three Roads Band').first()).toBeVisible();
    const personnel = linerSheet.locator('.personnel-bar');
    await expect(personnel).toContainText('Alex Vallejo');
    await expect(personnel).toContainText('Jesse Bartlett-Webber');
    await expect(personnel).toContainText('John Welsh');

    // 08 Can We Go Back Where We Began? -> origin album art & Bandcamp embed trigger
    await linerSheet.getByRole('button', { name: /Can We Go Back Where We Began/i }).click();
    await expect(linerSheet.locator('img').first()).toHaveAttribute(
      'src',
      'https://kwjtrio.com/canwegobackwherewebegan.jpg',
    );
    await linerSheet.getByRole('button', { name: /Load Bandcamp Player/i }).click();
    await expect(linerSheet.locator('iframe.bandcamp-frame')).toBeVisible();

    // 02 Super Happy Fun Land -> typographic plate + 11 direct playable kwjtrio.com MP3s
    await linerSheet.getByRole('button', { name: /Live at Super Happy Fun Land/i }).click();
    await expect(linerSheet.locator('.typo-plate')).toBeVisible();
    await expect(linerSheet.locator('wj-audio-clip')).toHaveCount(11);

    // Three Roads Diverged: music-staff from Westbrook/music-notes engraves live SVG
    const musicStaff = page.locator('music-staff[notation="three-roads"]');
    await expect(musicStaff).toBeVisible();
    await expect(musicStaff.locator('svg.notation-svg').first()).toBeVisible();

    // Booking & Inquiries drawer: footer Send Inquiry builds a mailto:kwjtrio@gmail.com draft
    await page.getByRole('button', { name: 'Send an Inquiry' }).click();
    const drawer = page.locator('en-drawer');
    await drawer.getByLabel('Your name').fill('Alex Rivera');
    await drawer.getByLabel('Subject').fill('Brooklyn Trio Set');
    await drawer.getByLabel('Message').fill('Interested in booking a Brooklyn trio set.');
    await drawer.getByRole('button', { name: 'Send Inquiry' }).click();
    await expect(drawer.getByText('Email Ready')).toBeVisible();
    await expect(drawer.getByRole('link', { name: /Open Draft in Mail App/i })).toHaveAttribute(
      'href',
      /mailto:kwjtrio@gmail\.com\?subject=Brooklyn%20Trio%20Set&body=Interested%20in%20booking%20a%20Brooklyn%20trio%20set/,
    );
    await drawer.locator('en-button[slot="footer"]', { hasText: 'Close' }).click();
  });

  test('toggles appearance & mood picker behind native popover with light-dismiss, full-width mobile nav-links, 70px mobile player, and passes axe audit', async ({
    page,
  }) => {
    await page.goto('/');

    // Native [popover="auto"] is closed by default
    const panel = page.locator('#appearance-panel');
    await expect(panel).toBeHidden();
    await page.getByRole('button', { name: 'Appearance' }).click();
    await expect(panel).toBeVisible();

    await panel.locator('en-segmented-item', { hasText: 'Daylight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'light');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'light');

    // Pick Emerald mood (color-only swatch with accessible label) and verify theme updates
    await panel.getByRole('button', { name: 'Emerald' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-theme', 'blue-note-emerald');

    const lightResults = await new AxeBuilder({ page }).analyze();
    expect(lightResults.violations).toEqual([]);

    // Switch to Midnight (dark) + Indigo mood while popover is open
    await panel.locator('en-segmented-item', { hasText: 'Midnight' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-appearance', 'dark');
    await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute('content', 'dark');
    await panel.getByRole('button', { name: 'Indigo' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-en-theme', 'blue-note-indigo');

    // Verify native light-dismiss closes #appearance-panel when clicking outside
    await page.getByRole('heading', { level: 1 }).click();
    await expect(panel).toBeHidden();

    const darkResults = await new AxeBuilder({ page }).analyze();
    expect(darkResults.violations).toEqual([]);

    // Mobile viewport check: no horizontal overflow, .site-header <= 120px, .nav-links full 375px width, wj-now-playing === 70px
    await page.setViewportSize({ width: 375, height: 812 });
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(375);
    const headerBox = await page.locator('header.site-header').boundingBox();
    expect(headerBox?.height).toBeLessThanOrEqual(120);
    const navBox = await page.locator('header nav.nav-links').boundingBox();
    expect(navBox?.width).toBeCloseTo(375, 0);
    const barBox = await page.locator('wj-now-playing aside.bar').boundingBox();
    expect(barBox?.height).toBeCloseTo(70, 0);

    // Mobile recorded works: selecting a work focuses its heading & shows Back to List
    const linerSheet = page.locator('wj-liner-sheet');
    const targetWorkBtn = linerSheet.getByRole('button', { name: /Belly Full of Brains/i });
    await targetWorkBtn.click();
    const readingTitle = linerSheet.locator('h3.reading-title');
    await expect(readingTitle).toHaveText('Belly Full of Brains');
    await expect(readingTitle).toBeFocused();

    const backToListBtn = linerSheet.getByRole('button', { name: /Back to List/i });
    await expect(backToListBtn).toBeVisible();
    await backToListBtn.click();
    await expect(targetWorkBtn).toBeFocused();
  });
});
