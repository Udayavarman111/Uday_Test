
// Run this test with commnad npm run test-orangehrm-login
import { readFileSync } from 'fs';
import { test, expect } from '@playwright/test';

const loginData = JSON.parse(readFileSync('./tests/TestData/Ex4_OrangeHRM_Login_Validation.json', 'utf8'));

test.describe('OrangeHRM Login validation', () => {
  for (const [index, record] of loginData.entries()) {
    test(`Login scenario #${index + 1}: ${record.username || '<blank>'} / ${record.password ? '***' : '<blank>'}`, async ({ page }) => {
      await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');  
      await page.getByRole('textbox', { name: 'Username' }).fill(record.username);
      await page.getByRole('textbox', { name: 'Password' }).fill(record.password);
      await page.getByRole('button', { name: 'Login' }).click();
      await page.waitForTimeout(2000); // Wait for potential UI updates after login attempt
      const dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
      const errorBanner = page.getByText('Invalid credentials');      
      const fieldErrors = page.getByText('Required');

      let actualResult = '';
      if (await dashboardHeading.isVisible()) {
        actualResult = 'Dashboard';
      } else if (await errorBanner.count() > 0 && await errorBanner.first().isVisible()) {
        actualResult = (await errorBanner.first().textContent())?.trim() ?? '';
      } else if (await fieldErrors.count() > 0 && await fieldErrors.first().isVisible()) {
        actualResult = (await fieldErrors.first().textContent())?.trim() ?? '';
      } else {
        actualResult = 'Unknown';
      }

      switch (record.expectedResult) {
        case 'Dashboard':
          expect(actualResult).toBe('Dashboard');
          break;
        case 'Invalid credentials':
          expect(actualResult).toContain('Invalid credentials');
          break;
        case 'Required':
          expect(actualResult.toLowerCase()).toContain('required');
          break;
        default:
          expect(actualResult).toBe(record.expectedResult);
      }
    });
  }
});
