import { test, expect } from '@playwright/test';

test.describe('Dashboard UI Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4350');
    await page.waitForLoadState('networkidle');
  });

  test('should display the dashboard with all main sections', async ({ page }) => {
    // Check sidebar
    await expect(page.locator('.sidebar')).toBeVisible();
    await expect(page.locator('.logo-text')).toHaveText('Zarss');
    await expect(page.locator('.user-name')).toHaveText('Mark Johnson');

    // Check navigation items
    const navItems = page.locator('.nav-item');
    await expect(navItems).toHaveCount(9); // 8 menu items + logout

    // Check main content
    await expect(page.locator('.page-title')).toHaveText('Dashboard');
    await expect(page.locator('.stat-card')).toHaveCount(3);

    // Check right panel
    await expect(page.locator('.profits-card')).toBeVisible();
    await expect(page.locator('.recent-sales')).toBeVisible();
  });

  test('should have interactive navigation hover states', async ({ page }) => {
    const statsNav = page.locator('.nav-item').filter({ hasText: 'Statistics' });

    // Hover over Statistics nav item
    await statsNav.hover();

    // Should have hovered class
    await expect(statsNav).toHaveClass(/hovered/);
  });

  test('should highlight active navigation item', async ({ page }) => {
    const dashboardNav = page.locator('.nav-item').filter({ hasText: 'Dashboard' });
    await expect(dashboardNav).toHaveClass(/active/);

    // Click on Statistics
    const statsNav = page.locator('.nav-item').filter({ hasText: 'Statistics' });
    await statsNav.click();

    // Statistics should now be active
    await expect(statsNav).toHaveClass(/active/);
  });

  test('should display bar chart with tooltips on hover', async ({ page }) => {
    // Find the bar chart
    const barChart = page.locator('.bar-chart');
    await expect(barChart).toBeVisible();

    // Check that bars exist
    const bars = page.locator('.bar');
    await expect(bars).toHaveCount(7);

    // Wednesday bar should have tooltip visible by default (highlighted)
    const wednesdayTooltip = page.locator('.bar.highlighted .bar-tooltip');
    await expect(wednesdayTooltip).toBeVisible();

    // Hover over Monday bar
    const mondayBar = page.locator('.bar-wrapper').first().locator('.bar');
    await mondayBar.hover();

    // Monday tooltip should appear
    await expect(page.locator('.bar-wrapper').first().locator('.bar-tooltip')).toBeVisible();
  });

  test('should display orders table with status indicators', async ({ page }) => {
    const ordersTable = page.locator('.orders-table');
    await expect(ordersTable).toBeVisible();

    // Check order rows
    const orderRows = page.locator('.order-row');
    await expect(orderRows).toHaveCount(3);

    // Check status indicators
    await expect(page.locator('.order-status.chargeback')).toBeVisible();
    await expect(page.locator('.order-status.completed')).toHaveCount(2);
  });

  test('should display donut chart with legend', async ({ page }) => {
    const donutChart = page.locator('.donut-chart');
    await expect(donutChart).toBeVisible();

    // Check center text
    await expect(page.locator('.donut-value')).toHaveText('$76,356');

    // Check legend items
    const legendItems = page.locator('.legend-item');
    await expect(legendItems).toHaveCount(3);
  });

  test('should display recent sales list', async ({ page }) => {
    const salesList = page.locator('.sales-list');
    await expect(salesList).toBeVisible();

    // Check sale items
    const saleItems = page.locator('.sale-item');
    await expect(saleItems).toHaveCount(6);
  });

  test('should have responsive search box', async ({ page }) => {
    const searchBox = page.locator('.search-box');
    await expect(searchBox).toBeVisible();

    const searchInput = page.locator('.search-box input');
    await searchInput.fill('test search');

    await expect(searchInput).toHaveValue('test search');
  });

  test('visual regression - full page screenshot', async ({ page }) => {
    await page.screenshot({ path: 'e2e/screenshots/dashboard-full.png', fullPage: true });
  });
});
