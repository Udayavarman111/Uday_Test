//Run "npm install csv" to install the full csv module or run npm install csv-parse 
//if you are only interested by the CSV parser.

import { readFileSync } from 'fs';
import { join } from 'path';
import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync';
// parse is used to convert the csv format to json format which is easy for playwright to read
const records = parse(readFileSync(join('./tests/TestData', 'Third_Excercise.csv')), {
  columns: true,
  skip_empty_lines: true
});

//let page;

// 🔹 Parametrized tests
    for (const data of records) {   
        //Works with single worker
        test(`login to app: ${data.test_case} `, async ({ page }) => {       
        await page.goto('https://practice.expandtesting.com/notes/app/login');  
        await page.getByTestId('login-email').fill('uday1@abc.com');  
        await page.getByTestId('login-password').fill('testing123');
        await page.getByTestId('login-submit').click();  
       
        await page.getByTestId('add-new-note').click();
        await page.getByTestId('note-category').selectOption(data.category);
        await page.getByTestId('note-completed').check();  
        await page.getByTestId('note-title').fill(data.title); 
        await page.getByTestId('note-description').fill(data.desc);
        await page.getByTestId('note-submit').click(); 
        await expect(page.getByTestId('notes-list')).toContainText(data.title);        
        await page.getByTestId('logout').click();
        });                                  
    }
