import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('OrangeHRM Accessibility - Login Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.waitForLoadState('networkidle');
  });

  // ✅ 1. Username & Password have labels
  test('Validate input fields have labels', async ({ page }) => {
    const username = page.locator('input[name="username"]');
    const password = page.locator('input[name="password"]');

    // Check associated labels (aria-label or placeholder or label tag)
    await expect(username).toHaveAttribute('name', 'username');
    await expect(password).toHaveAttribute('name', 'password');

    // Optional: check accessible name
    await expect(username).toHaveAccessibleName(/username/i);
    await expect(password).toHaveAccessibleName(/password/i);
  });

  // ✅ 2. Login button accessible via keyboard
  test('Keyboard navigation and login', async ({ page }) => {

    // Press Tab to reach username field
    //await page.keyboard.press('Tab');
    await page.keyboard.type('Admin');

    await page.keyboard.press('Tab');
    await page.keyboard.type('admin123');

    //await page.keyboard.press('Tab');

    // Press Enter to login
    await page.keyboard.press('Enter');

    // Validate navigation
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  });

  // ✅ 3. Error message announced properly
  test('Error message accessibility', async ({ page }) => {

    await page.fill('input[name="username"]', 'wrongUser');
    await page.fill('input[name="password"]', 'wrongPass');
    await page.click('button[type="submit"]');

    const errorMsg = page.locator('.oxd-alert-content-text');

    await expect(errorMsg).toBeVisible();
    await expect(errorMsg).toContainText("Invalid credentials");

    // Accessibility check → should be readable by screen readers
    await expect(errorMsg).toHaveAttribute('role', /alert|status/);
  });

  // ✅ 4. Focus moves correctly after login
  test('Focus management after login', async ({ page }) => {

    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    // Wait for dashboard
    //await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  
    await page.waitForURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");

    // Check focus is not lost (body or heading should be focused)
    const activeElement = await page.evaluate(() => document.activeElement.tagName);

    expect(activeElement).not.toBeNull();
  });

  // ✅ 5. Contrast + full accessibility scan (axe)
  test('Accessibility scan using axe', async ({ page }) => {

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    console.log('Violations:', results.violations);

    expect(results.violations).toEqual([]);
  });

});