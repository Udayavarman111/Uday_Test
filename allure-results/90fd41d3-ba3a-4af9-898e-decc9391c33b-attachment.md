# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: PurchaseForeignCurrency_AbstractClass.spec.js >> Transfer Funds and Make Payment >> Purchase Foreign Currency Cash - Data Driven
- Location: tests\ZeroBank_Test_PageObject\PurchaseForeignCurrency_AbstractClass.spec.js:45:7

# Error details

```
TypeError: users is not iterable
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
          - link "Account Summary" [ref=e26] [cursor=pointer]:
            - /url: /bank/redirect.html?url=account-summary.html
        - listitem [ref=e27]:
          - link "Account Activity" [ref=e28] [cursor=pointer]:
            - /url: /bank/redirect.html?url=account-activity.html
        - listitem [ref=e29]:
          - link "Transfer Funds" [ref=e30]:
            - /url: /bank/redirect.html?url=transfer-funds.html
        - listitem [ref=e31]:
          - link "Pay Bills" [ref=e32] [cursor=pointer]:
            - /url: /bank/redirect.html?url=pay-bills.html
        - listitem [ref=e33]:
          - link "My Money Map" [ref=e34] [cursor=pointer]:
            - /url: /bank/redirect.html?url=money-map.html
        - listitem [ref=e35]:
          - link "Online Statements" [ref=e36] [cursor=pointer]:
            - /url: /bank/redirect.html?url=online-statements.html
      - generic [ref=e39]:
        - heading "Transfer Money & Make Payments" [level=2] [ref=e40]
        - article [ref=e43]:
          - group [ref=e44]:
            - generic [ref=e45]:
              - generic [ref=e46] [cursor=pointer]: From Account
              - combobox "From Account" [ref=e48] [cursor=pointer]:
                - option "Savings(Avail. balance = $ 1000)" [selected]
                - option "Checking(Avail. balance = $ -500.2)"
                - option "Savings(Avail. balance = $ 1548)"
                - option "Loan(Avail. balance = $ 780)"
                - option "Credit Card(Avail. balance = $ -265)"
                - option "Brokerage(Avail. balance = $ 197)"
            - separator [ref=e49]
            - generic [ref=e50]:
              - generic [ref=e51] [cursor=pointer]: To Account
              - combobox "To Account" [ref=e53] [cursor=pointer]:
                - option "Savings(Avail. balance = $ 1000)" [selected]
                - option "Checking(Avail. balance = $ -500.2)"
                - option "Savings(Avail. balance = $ 1548)"
                - option "Loan(Avail. balance = $ 780)"
                - option "Credit Card(Avail. balance = $ -265)"
                - option "Brokerage(Avail. balance = $ 197)"
            - separator [ref=e54]
            - generic [ref=e55]:
              - generic [ref=e56] [cursor=pointer]: Amount
              - generic [ref=e57]:
                - text: $
                - textbox "Amount" [ref=e58]
            - generic [ref=e59]:
              - generic [ref=e60] [cursor=pointer]: Description
              - generic [ref=e61]:
                - textbox "Description" [ref=e62]
                - paragraph [ref=e63]: Descriptions appear for checking, savings, money market or market rate accounts only.
        - button "Continue" [ref=e65] [cursor=pointer]
  - generic [ref=e69]:
    - generic [ref=e70]:
      - list [ref=e72]:
        - listitem [ref=e73]: Download WebInspect
      - list [ref=e75]:
        - listitem [ref=e76]: Terms of Use
      - list [ref=e78]:
        - listitem [ref=e79]: Contact Micro Focus
        - listitem [ref=e80]: Privacy Statement
    - generic [ref=e82]:
      - text: The Free Online Bank Web site is published by Micro Focus Fortify for the sole purpose of demonstrating the functionality and effectiveness of Micro Focus Fortify’s WebInspect products in detecting and reporting Web application vulnerabilities. This site is not a real banking site and any similarities to third party products and/or Web sites are purely coincidental. This site is provided "as is" without warranty of any kind, either express or implied. Micro Focus Fortify does not assume any risk in relation to your use of this Web site. Use of this Web site indicates that you have read and agree to Micro Focus Fortify’s Terms of Use found at
      - link "https://www.microfocus.com/about/legal/#privacy" [ref=e83] [cursor=pointer]:
        - /url: https://www.microfocus.com/about/legal/#privacy
      - text: and Micro Focus Fortify’s Online Privacy Statement found at
      - link "https://www.microfocus.com/about/legal/#privacy" [ref=e84] [cursor=pointer]:
        - /url: https://www.microfocus.com/about/legal/#privacy
      - text: .
      - text: Copyright © 2012-2018, Micro Focus Development Company. All rights reserved.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | //import { AbstractPage } from '../../page-objects/AbstractPage';
  3  | import { LoginPage } from '../../page-objects/LoginPage';
  4  | import { HomePage } from '../../page-objects/HomePage';
  5  | import { Navbar } from '../../page-objects/components/Navbar';
  6  | import { PurchaseForeignCurrencyCash } from '../../page-objects/PurchaseForeignCurrency';
  7  | import { PayBillsPage } from '../../page-objects/PayBillsPage';
  8  | 
  9  | let users;
  10 | 
  11 | test.describe('Transfer Funds and Make Payment', () => {
  12 |   let page;
  13 |   let context;
  14 |   let homePage;
  15 |   let loginPage;
  16 |   let navbar;
  17 |   let purchaseCurrency;
  18 |   let PayBills;
  19 |   //let abstractPage;
  20 | 
  21 |   test.beforeAll(async ({ browser }) => {
  22 |     context = await browser.newContext();
  23 |     page = await context.newPage();
  24 | 
  25 |     // Initialize page objects
  26 |    // abstractPage = new AbstractPage(page);
  27 |     homePage = new HomePage(page);
  28 |     loginPage = new LoginPage(page);
  29 |     navbar = new Navbar(page);
  30 |     purchaseCurrency = new PurchaseForeignCurrencyCash(page);
  31 |     PayBills = new PayBillsPage(page);
  32 | 
  33 |     // Load test data
  34 |     //users = await abstractPage.readDataFromJSONFile('./tests/TestData/PurchaseForeignCurrencyCash_Scenarios.json');
  35 | 
  36 |     // Login flow
  37 |     await homePage.visit();
  38 |     await homePage.clickOnSignIn();
  39 |     await loginPage.login('username', 'password');
  40 |     await page.waitForLoadState('networkidle');
  41 |     await page.goto('http://zero.webappsecurity.com/bank/transfer-funds.html');
  42 |     await loginPage.wait();
  43 |   });
  44 | 
  45 |   test('Purchase Foreign Currency Cash - Data Driven', async () => {
> 46 |     for (const record of users) {
     |                          ^ TypeError: users is not iterable
  47 |       await navbar.clickOnTab('Pay Bills');
  48 |       await PayBills.clickOnPayBillsTab("Purchase Foreign Currency");
  49 |       await PayBills.purchaseForeignCurrencyTitle();
  50 |   
  51 |       await purchaseCurrency.selectCurrency(record.selectCurrency);
  52 |       await purchaseCurrency.assertTodaysSellRate();
  53 |       await purchaseCurrency.enterAmount(record.enterAmount);
  54 |       await purchaseCurrency.selectRadioButton(record.selectRadioButton);
  55 |       await purchaseCurrency.clickCalculateCostsButton();
  56 |       await purchaseCurrency.assertConversionAmount();
  57 |       await purchaseCurrency.clickPurchaseButton();
  58 |       await purchaseCurrency.assertSuccessMessage(record.Result);
  59 |     }
  60 |   });
  61 | });
  62 | 
```