import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'Desktop Large', width: 1920, height: 1080 },
  { name: 'Desktop', width: 1440, height: 900 },
  { name: 'Laptop', width: 1280, height: 800 },
  { name: 'Tablet Landscape', width: 1024, height: 768 },
  { name: 'Tablet Portrait', width: 768, height: 1024 },
  { name: 'Mobile Large', width: 425, height: 896 },
  { name: 'Mobile Medium', width: 375, height: 667 },
  { name: 'Mobile Small', width: 320, height: 568 },
];

test.describe('Responsive Design Tests', () => {
  for (const viewport of viewports) {
    test(`should display correctly at ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('http://localhost:4350');
      await page.waitForLoadState('networkidle');

      // Take screenshot for this viewport
      await page.screenshot({
        path: `e2e/screenshots/responsive-${viewport.name.toLowerCase().replace(/\s+/g, '-')}.png`,
        fullPage: true
      });

      // Basic visibility checks
      if (viewport.width >= 1024) {
        // Desktop/Laptop: sidebar should be visible
        await expect(page.locator('.sidebar')).toBeVisible();
        await expect(page.locator('.right-panel')).toBeVisible();
      }

      // Main content should always be visible
      await expect(page.locator('.main-content')).toBeVisible();

      // Dashboard title should be visible
      await expect(page.locator('.page-title')).toBeVisible();
    });
  }
});

test.describe('Interactive Responsiveness Check', () => {
  test('live viewport resize demonstration', async ({ page }) => {
    await page.goto('http://localhost:4350');
    await page.waitForLoadState('networkidle');

    // Start with desktop size
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(1500);

    // Resize to laptop
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(1500);

    // Resize to tablet landscape
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(1500);

    // Resize to tablet portrait
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1500);

    // Resize to mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1500);

    // Back to desktop
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(1000);
  });
});
