# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Fourth_Excercise_OrangeHRM_Login_Validation.spec.js >> OrangeHRM Login validation >> Login scenario #3: wrongUser / ***
- Location: tests\Assignment\Fourth_Excercise_OrangeHRM_Login_Validation.spec.js:8:9

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Invalid credentials"
Received string:    "Unknown"
```

# Test source

```ts
  1  | import { readFileSync } from 'fs';
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | const loginData = JSON.parse(readFileSync('./tests/TestData/Ex4_OrangeHRM_Login_Validation.json', 'utf8'));
  5  | 
  6  | test.describe('OrangeHRM Login validation', () => {
  7  |   for (const [index, record] of loginData.entries()) {
  8  |     test(`Login scenario #${index + 1}: ${record.username || '<blank>'} / ${record.password ? '***' : '<blank>'}`, async ({ page }) => {
  9  |       await page.goto('/web/index.php/auth/login');
  10 | 
  11 |       await page.getByPlaceholder('Username').fill(record.username);
  12 |       await page.getByPlaceholder('Password').fill(record.password);
  13 |       await page.getByRole('button', { name: 'Login' }).click();
  14 | 
  15 |       const dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
  16 |       const errorBanner = page.getByText('Invalid credentials');      
  17 |       const fieldErrors = page.getByText('Required');
  18 | 
  19 |       let actualResult = '';
  20 |       if (await dashboardHeading.isVisible()) {
  21 |         actualResult = 'Dashboard';
  22 |       } else if (await errorBanner.count() > 0 && await errorBanner.first().isVisible()) {
  23 |         actualResult = (await errorBanner.first().textContent())?.trim() ?? '';
  24 |       } else if (await fieldErrors.count() > 0 && await fieldErrors.first().isVisible()) {
  25 |         actualResult = (await fieldErrors.first().textContent())?.trim() ?? '';
  26 |       } else {
  27 |         actualResult = 'Unknown';
  28 |       }
  29 | 
  30 |       switch (record.expectedResult) {
  31 |         case 'Dashboard':
  32 |           expect(actualResult).toBe('Dashboard');
  33 |           break;
  34 |         case 'Invalid credentials':
> 35 |           expect(actualResult).toContain('Invalid credentials');
     |                                ^ Error: expect(received).toContain(expected) // indexOf
  36 |           break;
  37 |         case 'Required':
  38 |           expect(actualResult.toLowerCase()).toContain('required');
  39 |           break;
  40 |         default:
  41 |           expect(actualResult).toBe(record.expectedResult);
  42 |       }
  43 |     });
  44 |   }
  45 | });
  46 | 
```