import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHtmlReport } from 'axe-html-reporter';
import { join } from 'path';

test.describe('WebOrder Accessibility Testing', () => {

  test('Login Page Accessibility Scan', async ({ page }) => {

    // Navigate to OrangeHRM login page
    await page.goto('https://demowebshop.tricentis.com/');
    await page.waitForLoadState('networkidle');

    // Run accessibility scan using axe
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    // Generate HTML Report
    createHtmlReport({
      results: results,
      options: {
        outputDir: join('test-results', 'accessibility-report'),
        reportFileName: 'DemoWebShop-accessibility-report.html'
      }
    });

    // Assertion (Fail if violations found)
    expect(results.violations).toEqual([]);
  });

});