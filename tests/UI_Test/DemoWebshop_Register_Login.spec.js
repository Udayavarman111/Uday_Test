import { test, expect } from '@playwright/test';
//import { Login_LogoutPage } from './BaseTest';
import { DemoWorkShopPage } from './BaseTest';

test('test', async ({ page }) => {
  let demoWebShop = new DemoWorkShopPage(page);
    await demoWebShop.gotoDemoWebShopAPPURL('https://demowebshop.tricentis.com/');
    await demoWebShop.RegisterDemoWebShop("Uday","New");
    await demoWebShop.LogoutDemoWebShop();
    await demoWebShop.LoginDemoWebShop();    
  
});