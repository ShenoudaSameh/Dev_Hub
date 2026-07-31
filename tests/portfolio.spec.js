import { test, expect } from '@playwright/test';

test.describe('DevHub Platform Integration Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('should render hero title and navigate through pages', async ({ page }) => {
    // Verify Home Page Hero text
    await expect(page.locator('h1')).toContainText('Shenouda Sameh');

    // Navigate to Projects page
    await page.click('text=Projects');
    await expect(page).toHaveURL(/.*projects/);
    await expect(page.locator('h1')).toContainText('Projects & Showcase');

    // Navigate to About page
    await page.click('text=About & Skills');
    await expect(page).toHaveURL(/.*about/);
    await expect(page.locator('h1')).toContainText('About Me');
  });

  test('should toggle dark mode and persist selection', async ({ page }) => {
    const htmlElement = page.locator('html');

    // Default theme check
    await expect(htmlElement).toHaveAttribute('data-theme', 'light');

    // Toggle to Dark Mode
    await page.click('button:has-text("🌙 Dark")');
    await expect(htmlElement).toHaveAttribute('data-theme', 'dark');

    // Reload page to confirm LocalStorage persistence
    await page.reload();
    await expect(htmlElement).toHaveAttribute('data-theme', 'dark');
  });
});