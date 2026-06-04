import { test, expect } from '@playwright/test';

let page;

// 🔹 Test Data (same JS file)
const testData = [
  { category: 'Personal', title: 'Personal Note', desc: 'Personal Desc' },
  { category: 'Work', title: 'Work Note', desc: 'Work Desc' },
  { category: 'Home', title: 'Home Note', desc: 'Home Desc' }
];
//Works with single worker
test.beforeAll(async ({ browser }) => {
    //Browser without cache and cookies to avoid any flakiness in test execution
    //const context = await browser.newContext();
    //const page = await context.newPage();
    page = await browser.newPage();
    await page.goto('https://practice.expandtesting.com/notes/app/login');  
    await page.getByTestId('login-email').fill('uday1@abc.com');  
    await page.getByTestId('login-password').fill('testing123');
    await page.getByTestId('login-submit').click();  
    });

// 🔹 Parametrized tests
    for (const data of testData) {   

        //test('tests', async ({ page }) => {   
        test(`Create Note for ${data.category}`, async () => { 
        await page.getByTestId('add-new-note').click();
        await page.getByTestId('note-category').selectOption(data.category);
        await page.getByTestId('note-completed').check();  
        await page.getByTestId('note-title').fill(data.title); 
        await page.getByTestId('note-description').fill(data.desc);
        await page.getByTestId('note-submit').click(); 
        await expect(page.getByTestId('notes-list')).toContainText(data.title);        
        
        });                                  
    }

test.afterAll(async ({  }) => {
            await page.getByTestId('logout').click();
        }); 