# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Visual_Test.spec.js >> Visual Regression Testing Example >> Application Logo Snapshot
- Location: tests\UI_Test\Visual_Test.spec.js:20:9

# Error details

```
Error: A snapshot doesn't exist at C:\PlayWright_Training\tests\UI_Test\Visual_Test.spec.js-snapshots\ApplicationLogo-chrome-win32.png, writing actual.
```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [active] [ref=e23]
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40] [cursor=pointer]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43] [cursor=pointer]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46] [cursor=pointer]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.8
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52] [cursor=pointer]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Visual Regression Testing Example', () => {
  4  |  
  5  |   test('Full Page Snapshot', async ({ page }) => {
  6  |     //await page.setViewportSize({ width: 1435, height: 764 });
  7  |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  8  |     await page.waitForTimeout(5000)
  9  |     expect(await page.screenshot()).toMatchSnapshot('OrangeHRM_Login_Page.png')
  10 |   })
  11 | 
  12 |   test('Single Element Snapshot', async ({ page }) => {
  13 |     //await page.setViewportSize({ width: 1236, height: 664 });
  14 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  15 |     await page.waitForTimeout(5000) 
  16 |     const pageElement = page.locator("//button[@type='submit']")
  17 |     expect(await pageElement.screenshot()).toMatchSnapshot('LoginButton.png')
  18 |   })
  19 | 
  20 |     test('Application Logo Snapshot', async ({ page }) => {
  21 |     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  22 |     await page.waitForTimeout(5000) 
  23 |     const LogoElement = page.locator("//img[@alt='company-branding']")
> 24 |     expect(await LogoElement.screenshot()).toMatchSnapshot('ApplicationLogo.png')
     |                                            ^ Error: A snapshot doesn't exist at C:\PlayWright_Training\tests\UI_Test\Visual_Test.spec.js-snapshots\ApplicationLogo-chrome-win32.png, writing actual.
  25 |   })
  26 | })
  27 | 
```