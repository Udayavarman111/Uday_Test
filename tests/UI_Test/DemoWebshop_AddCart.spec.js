
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/DemoWebshop_Login.json");
const users = JSON.parse(objects);

test.describe('DemowebShop Add to cart End to End @smoke', () => {
    //test.setTimeout(120000); // Set timeout for all tests in this block to 2 minutes
    // Global variable to store the browser page instance
    let page;
    let ItemName;
test.beforeAll('Login Demowebshop', async ({ browser }) => {
     page = await browser.newPage();
     await page.goto('https://demowebshop.tricentis.com/');
     await page.getByRole('link', { name: 'Log in' }).click();  
     await page.getByRole('textbox', { name: 'Email:' }).fill('uday123@abc.com');  
     await page.getByRole('textbox', { name: 'Password:' }).fill('demo123');
     await page.getByRole('button', { name: 'Log in' }).click();

});

test('Add to shopping cart', async () => {
    await page.getByRole('link', { name: 'Computers' }).nth(1).click();
    await page.getByRole('link', { name: 'Desktops' }).first().click();
    await page.getByRole('link', { name: 'Simple Computer', exact: true }).click();
    await page.locator("//div[normalize-space()='" + ExpUserName + "']/following-sibling::div//i[@class='oxd-icon bi-pencil-fill']").click();
    await page.getByRole('radio', { name: 'Slow' }).check();
    await page.locator('#add-to-cart-button-75').click();
});

test('Verify shopping cart', async () => {
    await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
    await page.getByRole('row', { name: 'Total: 800.00', exact: true }).getByRole('strong').click();
    await page.getByText('Total:').nth(3).click();
});

});

// for (const record of users) {
//   test(`OrangeHRM: ${record.test_case}`, async ({ page }) => {
//     //console.log(record.name, record.password, record.exp_result);

//     await page.goto(
//       "https://demowebshop.tricentis.com/"
//     );
//     await page.getByRole('link', { name: 'Log in' }).click();
//     await page.getByRole('textbox', { name: 'Email:' }).fill(record.email);
//     await page.getByRole('textbox', { name: 'Password:' }).fill(record.Password);
//     await page.getByRole('button', { name: 'Log in' }).click();

    
//     let msg;
//     if ("uday123@abc.com" == record.exp_result) {
//       //await page.getByRole('link', { name: 'uday123@abc.com' }).click();
//       //msg = page.locator("//h6[text()='Dashboard']");
//       msg = page.getByRole('link', { name: 'uday123@abc.com' });
//       await expect(msg).toHaveText(record.exp_result);
//       //logout
//       await page.getByRole('link', { name: 'Log out' }).click();
//       await page.waitForLoadState();

//     }
//     else if("No customer account found" == record.exp_result)
//       {
//         //msg = page.locator("//span[text()='Required']");
//         //msg = page.getByText('Required')
//         msg =  page.getByText('No customer account found')
//         await expect(msg).toHaveText(record.exp_result);

//       }
//      else
//       {
      
//       //msg = await page.getByText('Invalid credentials')
//       msg = await page.getByText('Please enter a valid email')
//       await expect(msg).toHaveText(record.exp_result);
//     }

//   });
// }



