import { test } from '@playwright/test';
import { LoginPage } from '../../page-objects/LoginPage.js';
import { HomePage } from '../../page-objects/HomePage.js';

// ✅ No await needed now
const loginPage = new LoginPage(null);
const users = loginPage.readDataFromJSONFile(
  './tests/ZeroBank_Test_PageObject/TestData/login_tcs.json'
);

test.describe('Login / Logout Flow @smoke', () => {

  for (const user of users) {

    test(`Login Test - ${user.TestCaseID}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const homePage = new HomePage(page);

      await homePage.visit();

      await homePage.clickOnSignIn();
      await loginPage.login(user.login, user.password);

      await page.waitForLoadState("networkidle");

      if (user.login === 'username' && user.password === 'password') {

        await page.goto("http://zero.webappsecurity.com");
        await homePage.logout();
        await homePage.VerifyURL('http://zero.webappsecurity.com/index.html');

      } else {

        await loginPage.assertErrorMessage();
        await page.goto("http://zero.webappsecurity.com");

      }
    });

  }

});