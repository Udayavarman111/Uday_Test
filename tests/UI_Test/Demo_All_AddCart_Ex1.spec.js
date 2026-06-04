
import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/TestData/DemoWebshop_All_AddCart.json");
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

    for (const [index, record] of users.entries()) {
    test(`Add to Cart ${index}: ${record.itemName}`, async () => {
        let item = record.itemName;
        await page.getByRole('link', { name: 'Computers' }).nth(1).click();
        await page.getByRole('link', { name: 'Desktops' }).first().click();
        //await page.getByRole('link', { name: 'Simple Computer', exact: true }).click();
        await page.locator("//a[text()='"+ item +"']/parent::h2/following-sibling::div//input[@value='Add to cart']").click();
        
        switch(item){
            case "Simple Computer":
                await page.getByRole('radio', { name: 'Slow' }).check();
                await page.locator('#add-to-cart-button-75').click();
                // await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
                // await page.getByRole('row', { name: 'Total: 800.00', exact: true }).getByRole('strong').click();
                // await page.getByText('Total:').nth(3).click();
            break;
            case "Build your own cheap computer":
                //await page.getByRole('radio', { name: 'Slow' }).check();
                await page.locator('#add-to-cart-button-72').click();                
            break;
            case "Build your own computer":
                await page.getByRole('radio', { name: '320 GB' }).check();
                await page.locator('#add-to-cart-button-16').click();                
            break;
            case "Build your own expensive computer":                
                await page.locator('#add-to-cart-button-74').click();                
            break;
        }
    });
    }

    test.afterAll('Verify shopping cart', async () => {
        await page.getByRole('link', { name: 'Log out' }).click();
    });


});

