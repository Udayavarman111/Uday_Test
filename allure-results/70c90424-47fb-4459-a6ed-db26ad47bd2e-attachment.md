# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Excercise2.spec.js >> Login / Logout Flow @smoke >> test
- Location: tests\Assignment\Excercise2.spec.js:15:9

# Error details

```
ReferenceError: page is not defined
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.beforeAll(async ({ browser }) => {
  4  |   //Browser without cache and cookies to avoid any flakiness in test execution
  5  |   //const context = await browser.newContext();
  6  |   //const page = await context.newPage();
> 7  |   page = await browser.newPage();
     |       ^ ReferenceError: page is not defined
  8  |   await page.goto('https://practice.expandtesting.com/notes/app/login');  
  9  |   await page.getByTestId('login-email').fill('uday1@abc.com');  
  10 |   await page.getByTestId('login-password').fill('testing123');
  11 |   await page.getByTestId('login-submit').click();  
  12 | });
  13 | 
  14 | test.describe('Login / Logout Flow @smoke', () => {
  15 |     test('test', async ({ page }) => {    
  16 |     await page.getByTestId('add-new-note').click();
  17 |     await page.getByTestId('note-category').selectOption('Work');
  18 |     await page.getByTestId('note-completed').check();  
  19 |     await page.getByTestId('note-title').fill('Check'); 
  20 |     await page.getByTestId('note-description').fill('Description');
  21 |     await page.getByTestId('note-submit').click(); 
  22 |     await expect(page.getByTestId('notes-list')).toContainText('Playwright_Notes_API'); 
  23 |     await expect(page.getByTestId('notes-list')).toContainText('Done via API');
  24 |     
  25 |     });
  26 | 
  27 |     test.afterEach(async ({ page }) => {
  28 |         await page.getByTestId('logout').click();
  29 |       });
  30 | });
  31 | 
  32 | 
```