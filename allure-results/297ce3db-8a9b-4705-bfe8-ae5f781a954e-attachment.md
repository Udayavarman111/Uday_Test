# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login / Logout Flow @smoke >> Positive Scenario for login + logout-TC_001
- Location: tests\ZeroBank_Test_PageObject\login.spec.js:29:7

# Error details

```
Error: page.goto: Navigation to "http://zero.webappsecurity.com/" is interrupted by another navigation to "chrome-error://chromewebdata/"
Call log:
  - navigating to "http://zero.webappsecurity.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e5]:
      - link "Zero Bank" [ref=e6] [cursor=pointer]:
        - /url: /index.html
      - list [ref=e7]:
        - listitem [ref=e8]:
          - textbox "Search" [ref=e10]
        - listitem [ref=e11]:
          - generic [ref=e12]:
            - generic [ref=e13]: 
            - text: Settings
        - listitem [ref=e15]:
          - generic [ref=e16]:
            - generic [ref=e17]: 
            - text: username
    - generic [ref=e20]:
      - list [ref=e24]:
        - listitem [ref=e25]:
          - strong [ref=e27] [cursor=pointer]: Home
        - listitem [ref=e28]:
          - strong [ref=e30] [cursor=pointer]: Online Banking
        - listitem [ref=e31]:
          - strong [ref=e33] [cursor=pointer]: Feedback
      - generic [ref=e36]:
        - generic [ref=e39]:
          - heading "Online Banking" [level=4] [ref=e40]
          - paragraph [ref=e41]: Welcome to Zero Online Banking. Zero provides a greener and more convenient way to manage your money. Zero enables you to check your account balances, pay your bills, transfer money, and keep detailed records of your transactions, wherever there is an internet connection.
        - link "‹" [ref=e42] [cursor=pointer]:
          - /url: "#carousel"
        - link "›" [ref=e43] [cursor=pointer]:
          - /url: "#carousel"
      - separator [ref=e44]
      - generic [ref=e45]:
        - generic [ref=e46]:
          - heading " Online Banking" [level=4] [ref=e47]:
            - generic [ref=e48]: 
            - text: Online Banking
          - paragraph [ref=e49]: Click the button below to view online banking features.
          - generic [ref=e50] [cursor=pointer]: More Services
        - generic [ref=e52]:
          - heading " Checking Account Activity" [level=4] [ref=e53]:
            - generic [ref=e54] [cursor=pointer]:
              - generic [ref=e55]: 
              - text: Checking Account Activity
          - paragraph [ref=e56]: Use Zero to view the most up-to-date listings of your deposits, withdrawals, interest payments, and a number of other useful transactions.
        - generic [ref=e58]:
          - heading " Transfer Funds" [level=4] [ref=e59]:
            - generic [ref=e60] [cursor=pointer]:
              - generic [ref=e61]: 
              - text: Transfer Funds
          - paragraph [ref=e62]: Use Zero to safely and securely transfer funds between accounts. There is no hold placed on online money transfers, so your funds are available when you need them.
        - generic [ref=e64]:
          - heading " My Money Map" [level=4] [ref=e65]:
            - generic [ref=e66] [cursor=pointer]:
              - generic [ref=e67]: 
              - text: My Money Map
          - paragraph [ref=e68]: Use Zero to set up and monitor your personalized money map. A money map is an easy-to-use online tool that helps you manage your finances efficiently. With Money Map, you can create a budget, sort your finances into spending and savings categories, check the interest your accounts are earning, and gain new understanding of your patterns with the help of Zero’s clear charts and graphs.
  - generic [ref=e72]:
    - generic [ref=e73]:
      - list [ref=e75]:
        - listitem [ref=e76]: Download WebInspect
      - list [ref=e78]:
        - listitem [ref=e79]: Terms of Use
      - list [ref=e81]:
        - listitem [ref=e82]: Contact Micro Focus
        - listitem [ref=e83]: Privacy Statement
    - generic [ref=e85]:
      - text: The Free Online Bank Web site is published by Micro Focus Fortify for the sole purpose of demonstrating the functionality and effectiveness of Micro Focus Fortify’s WebInspect products in detecting and reporting Web application vulnerabilities. This site is not a real banking site and any similarities to third party products and/or Web sites are purely coincidental. This site is provided "as is" without warranty of any kind, either express or implied. Micro Focus Fortify does not assume any risk in relation to your use of this Web site. Use of this Web site indicates that you have read and agree to Micro Focus Fortify’s Terms of Use found at
      - link "https://www.microfocus.com/about/legal/#privacy" [ref=e86] [cursor=pointer]:
        - /url: https://www.microfocus.com/about/legal/#privacy
      - text: and Micro Focus Fortify’s Online Privacy Statement found at
      - link "https://www.microfocus.com/about/legal/#privacy" [ref=e87] [cursor=pointer]:
        - /url: https://www.microfocus.com/about/legal/#privacy
      - text: .
      - text: Copyright © 2012-2018, Micro Focus Development Company. All rights reserved.
```

# Test source

```ts
  1  | //import { test, expect } from '@playwright/test'
  2  | import { test, expect } from '@playwright/test';
  3  | import { LoginPage } from '../../page-objects/LoginPage';
  4  | import { HomePage } from '../../page-objects/HomePage';
  5  | 
  6  | test.describe('Login / Logout Flow @smoke', () => {
  7  |   let loginPage= LoginPage
  8  |   let homePage= HomePage
  9  | 
  10 |   // Before Hook
  11 |   test.beforeEach(async ({ page }) => {
  12 |     loginPage = new LoginPage(page)
  13 |     homePage = new HomePage(page)
  14 | 
  15 |     await homePage.visit()
  16 |   })
  17 | 
  18 |   // Negative Scenario
  19 |   test('Negative Scenario for login', async () => {
  20 |     await homePage.clickOnSignIn()
  21 |     await loginPage.login('invalid username', 'invalid password')
  22 |     // Wait is function of AbstractPage, as AbstractPage is parent class of LoginPage
  23 |     await loginPage.wait()
  24 |     await loginPage.assertErrorMessage()
  25 |   
  26 |   })
  27 | 
  28 |   // Positive Scenario + Logout
  29 |   test('Positive Scenario for login + logout-TC_001', async ({ page }) => {
  30 |     await homePage.clickOnSignIn()
  31 |     await loginPage.login(process.env.zeroBankUserName, process.env.zeroBankPassword)
  32 |     await page.waitForLoadState("networkidle");
  33 |     //This is to bypass SSL error
> 34 |     await page.goto("http://zero.webappsecurity.com");
     |                ^ Error: page.goto: Navigation to "http://zero.webappsecurity.com/" is interrupted by another navigation to "chrome-error://chromewebdata/"
  35 |     await page.waitForLoadState("networkidle");
  36 |     await homePage.logout();
  37 |     await page.waitForLoadState("networkidle");
  38 |     await homePage.VerifyURL('http://zero.webappsecurity.com/index.html');
  39 |   })
  40 | 
  41 |   
  42 | })
  43 | 
```