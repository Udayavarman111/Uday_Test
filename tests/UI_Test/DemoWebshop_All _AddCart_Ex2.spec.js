import { test, expect } from '@playwright/test';
import { DemoWorkShopPage } from './BaseTest';
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
  
  
  // Reads the JSON file and saves it
  let objects = readFileSync("./tests/TestData/DemoWebshop_All_AddCart_Ex2.json");
  const ProductDetails = JSON.parse(objects);


test.describe('Add all products to cart and verify their costs accordingly', async()=>{
//In Playwright, test.describe is used to create a logical group of tests. It allows you to organize related test cases (such as all tests for a specific feature like "Login") under a single named block, which improves both code readability and test reporting. 
// Values required
//let email='suresha@abc.com';
//let password='aaa123'
let page;

  test.beforeAll('Customer Login to DemoWebShop Portal', async ({ browser }) => {
    page = await browser.newPage();
    let demoWebShop = new DemoWorkShopPage(page);
    // await page.goto('https://demowebshop.tricentis.com/');
    // await page.getByRole('link', { name: 'Log in' }).click();
    // await page.getByRole('textbox', { name: 'Email:' }).fill(email);
    // await page.getByRole('textbox', { name: 'Password:' }).fill(password);
    // await page.getByRole('button', { name: 'Log in' }).click();
    await demoWebShop.gotoDemoWebShopAPPURL('https://demowebshop.tricentis.com/');
    await demoWebShop.RegisterDemoWebShop("Uday","New");
    await demoWebShop.LogoutDemoWebShop();
    await demoWebShop.LoginDemoWebShop();  

  });

  test('Add all products to Cart and verify its cost populated correctly', async ()=>{
    await page.getByRole('link', { name: 'Computers' }).nth(1).click();
    await page.getByRole('link', { name: 'Desktops' }).first().click();
    await page.locator('body').click();
 
//    await page.pause();
    for (const product of ProductDetails) {
  
    //await page.getByRole('radio', { name: 'Slow' }).check();
    await page.locator("//a[text()='" + product.ProductName + "']/parent::h2/following-sibling::div//input[@value='Add to cart']").click();
    //await page.pause();
    if (product.param!=="")
      await page.locator("//label[contains(text(),'Processor')]//parent::dt//following-sibling::dd//label[contains(text(), '"+product.param+"')]").check();

    await page.locator("//input[@value='Add to cart' and @type='button']//parent::div[@class='add-to-cart-panel']").click();
    await page.getByRole('link', { name: 'shopping cart', exact: true }).click();
  
    let ItemTotalCost= await page.locator("//a[text()='" + product.ProductName + "']//parent::td//following-sibling::td//span[@class='product-subtotal']").innerText();
    let ItemUnitCost= await page.locator("//a[text()='" + product.ProductName + "']//parent::td//following-sibling::td//span[@class='product-unit-price']").innerText();
  
    //await page.pause();
    if (Number.toString(ItemTotalCost)==Number.toString(ItemUnitCost))
  
        await console.log('"'+product.ProductName +'"'+ 'is Added to cart and its cost'+'"' + ItemTotalCost + '"'+' verified with its Unit Cost'+'"'+ItemUnitCost);
    else         
        await console.log("Product failed to ADD to cart");
          

    //await page.pause();
    await page.locator('//div//input[@value="Continue shopping"]').click();
    }
  });
  
test.afterAll('Customer Logout successfully from DemoWebShop Portal', async ()=>{
  await page.getByRole('link', { name: 'Log out' }).click();
});


});